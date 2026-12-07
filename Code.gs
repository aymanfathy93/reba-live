// REBA Live - استقبال البيانات من صفحة الكاميرا وكتابتها في الشيت
const SHEET_ID = '1B0gyFEC2dYq1DMU5wo0WmoWu1HabXIkmJuPhodSTWAQ';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.openById(SHEET_ID);
    if (data.reba && data.reba.length) {
      const sh = ss.getSheetByName('REBA');
      sh.getRange(sh.getLastRow() + 1, 1, data.reba.length, data.reba[0].length).setValues(data.reba);
    }
    if (data.events && data.events.length) {
      const sh2 = ss.getSheetByName('الخروج والرجوع');
      sh2.getRange(sh2.getLastRow() + 1, 1, data.events.length, data.events[0].length).setValues(data.events);
    }
    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput('REBA Live API is running');
}
