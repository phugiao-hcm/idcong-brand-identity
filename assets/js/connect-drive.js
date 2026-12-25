const SHEET_NAME = 'LienHe';

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const p = e.parameter;
    if (p.website) return reply({ ok: true }); // spam bot

    const fields = ['fullname', 'phone', 'email', 'content'];
    if (fields.slice(0, 3).some(k => !(p[k] || '').trim())) {
      return reply({ ok: false, error: 'Thiếu thông tin' });
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Thời gian', 'Họ tên', 'Số điện thoại', 'Email', 'Nội dung']);
    }

    // Dấu ' giữ số 0 đầu và chặn công thức độc hại
    sheet.appendRow([new Date(), ...fields.map(k => "'" + (p[k] || '').trim())]);
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}