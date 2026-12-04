/**
 * RSVP + QR check-in backend for the wedding site (Google Apps Script Web App).
 * Paste this whole file into Extensions > Apps Script of your Google Sheet, then Deploy > New deployment > Web app
 * (Execute as: Me, Who has access: Anyone). Paste the Web App URL into CONFIG.rsvp.endpoint in script.js.
 * After ANY change here: Deploy > Manage deployments > Edit > New version.
 */
var SHEET_NAME = 'RSVPs';
// CHANGE THIS to a private PIN. Ushers type it once on verify.html. Never put it on the public site.
var ADMIN_KEY = 'CHANGE-ME-1234';
var HEADERS = ['Timestamp', 'Code', 'Name', 'Phone', 'Attending', 'Guests', 'Message', 'Checked in', 'Checked in at'];

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) { sh.appendRow(HEADERS); sh.setFrozenRows(1); }
  sh.getRange('D:D').setNumberFormat('@');   // phone numbers stay text, so leading zeros are kept
  return sh;
}
function clean_(v, max) {
  v = String(v == null ? '' : v).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max || 300);
  return /^[=+\-@\t\r]/.test(v) ? "'" + v : v;     // stops spreadsheet formula injection
}
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

/** Receives the RSVP from the website (sent as text/plain JSON). */
function doPost(e) {
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var d = JSON.parse(e.postData.contents || '{}');
    var code = clean_(d.code, 30).toUpperCase();
    if (!/^[A-Z0-9]{2,6}-[A-Z0-9]{8}$/.test(code) || !d.name) return json_({ ok: false, error: 'bad request' });
    var sh = getSheet_(), codes = sh.getLastRow() > 1 ? sh.getRange(2, 2, sh.getLastRow() - 1, 1).getValues() : [];
    for (var i = 0; i < codes.length; i++) if (codes[i][0] === code) return json_({ ok: true, duplicate: true });
    sh.appendRow([new Date(), code, clean_(d.name, 120), clean_(d.phone, 30), clean_(d.attending, 40), Number(d.guests) || 0, clean_(d.message, 600), '', '']);
    return json_({ ok: true });
  } catch (err) { return json_({ ok: false, error: String(err) }); }
  finally { lock.releaseLock(); }
}

/** Used by verify.html on the day: ?action=lookup|checkin&code=...&key=ADMIN_KEY */
function doGet(e) {
  var p = e.parameter || {};
  if (p.key !== ADMIN_KEY) return json_({ ok: false, error: 'wrong key' });
  var code = String(p.code || '').trim().toUpperCase();
  var sh = getSheet_(), n = sh.getLastRow();
  if (n < 2) return json_({ ok: false, error: 'not found' });
  var rows = sh.getRange(2, 1, n - 1, HEADERS.length).getValues();
  for (var i = 0; i < rows.length; i++) {
    if (String(rows[i][1]).toUpperCase() !== code) continue;
    var r = rows[i], rowNum = i + 2, already = r[7] === 'YES';
    var out = { ok: true, name: r[2], guests: r[5], attending: r[4], message: r[6], alreadyCheckedIn: already, checkedInAt: r[8] ? new Date(r[8]).toISOString() : '' };
    if (p.action === 'checkin' && !already) {
      sh.getRange(rowNum, 8, 1, 2).setValues([['YES', new Date()]]);
      out.alreadyCheckedIn = false; out.justCheckedIn = true;
    }
    return json_(out);
  }
  return json_({ ok: false, error: 'not found' });
}
