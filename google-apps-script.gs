/**
 * Saves contact-form enquiries into a Google Sheet.
 * Paste this whole file into Extensions > Apps Script of your Google Sheet.
 */
var SHEET_NAME   = 'Enquiries';
var NOTIFY_EMAIL = '';   // optional: put an email here to get a mail for every new enquiry

var HEADERS = ['Date & time', 'Name', 'Email', 'Contact number', 'Project type', 'Needed by', 'Project details', 'Page'];

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    var p = (e && e.parameter) || {};
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }
    var row = [
      new Date(), clean(p.name), clean(p.email), clean(p.phone),
      clean(p.projectType), clean(p.deadline), clean(p.message), clean(p.page)
    ];
    sheet.appendRow(row);
    if (NOTIFY_EMAIL) {
      MailApp.sendEmail(NOTIFY_EMAIL, 'New portfolio enquiry: ' + clean(p.projectType),
        'Name: ' + clean(p.name) + '\nEmail: ' + clean(p.email) + '\nPhone: ' + clean(p.phone) +
        '\nProject: ' + clean(p.projectType) + '\nNeeded by: ' + clean(p.deadline) + '\n\n' + clean(p.message));
    }
    return out({ result: 'ok' });
  } catch (err) {
    return out({ result: 'error', message: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() { return out({ result: 'ready' }); }

// stops values like "+91..." or "=..." from being turned into formulas
function clean(v) {
  v = (v == null ? '' : String(v)).substring(0, 2000);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}
function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
