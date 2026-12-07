/**
 * Ganak waitlist → Google Sheet
 * Paste this into Extensions → Apps Script of your Google Sheet.
 * The secret is NOT in this file: set it under Project Settings → Script properties
 * as WAITLIST_SECRET (same value as the Vercel env var).
 */

var SHEET_NAME = 'Waitlist';
var HEADERS = ['Timestamp', 'Name', 'Email', 'Phone', 'Model', 'Source'];

function doPost(e) {
  try {
    var secret = PropertiesService.getScriptProperties().getProperty('WAITLIST_SECRET');
    var data = JSON.parse(e.postData.contents);
    if (!secret || data.secret !== secret) return json_({ ok: false, error: 'unauthorised' });

    var lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      var sheet = getSheet_();
      var email = String(data.email || '').toLowerCase();
      var row = findRowByEmail_(sheet, email);

      // Phone is stored as text (leading ') so Sheets doesn't mangle it.
      var values = [
        new Date(),
        String(data.name || ''),
        email,
        data.phone ? "'" + data.phone : '',
        String(data.model || ''),
        String(data.source || ''),
      ];

      if (row > 0) {
        // Already signed up. A footer email-only sign-up never overwrites a full entry.
        if (data.source === 'footer') return json_({ ok: true, duplicate: true });
        sheet.getRange(row, 1, 1, values.length).setValues([values]);
      } else {
        sheet.appendRow(values);
      }
    } finally {
      lock.releaseLock();
    }
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

function getSheet_() {
  // Uses the 'Waitlist' tab if it exists, otherwise the first tab. Adds headers if row 1 is empty.
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];
  if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
  sheet.setFrozenRows(1);
  sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  return sheet;
}

function findRowByEmail_(sheet, email) {
  var last = sheet.getLastRow();
  if (!email || last < 2) return -1;
  var hit = sheet.getRange(2, 3, last - 1, 1).createTextFinder(email).matchEntireCell(true).findNext();
  return hit ? hit.getRow() : -1;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
