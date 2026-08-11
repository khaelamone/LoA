const DATA_SHEET = 'LOA_DATA';

function doGet(e) {
  const id = e && e.parameter && e.parameter.id ? String(e.parameter.id).trim() : '';
  const t = HtmlService.createTemplateFromFile('Index');
  t.recordId = id;
  return t.evaluate()
    .setTitle('JUTEKNIN - Verification')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function getRecord(id) {
  if (!id) return {found:false, message:'ID belum diberikan.'};

  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(DATA_SHEET);
  if (!sh) return {found:false, message:'Sheet LOA_DATA tidak ditemukan.'};

  const values = sh.getDataRange().getDisplayValues();
  if (values.length < 2) return {found:false, message:'Database kosong.'};

  const headers = values[0].map(x => String(x).trim());
  const idx = {};
  headers.forEach((h,i) => idx[h] = i);

  const lookupCols = ['No. LoA','Manuscript ID','Article ID OJS'];
  for (let r=1; r<values.length; r++) {
    for (const col of lookupCols) {
      if (idx[col] !== undefined &&
          String(values[r][idx[col]]).trim().toLowerCase() === id.toLowerCase()) {
        const d = {};
        headers.forEach((h,i) => d[h] = values[r][i]);
        return {found:true, data:d};
      }
    }
  }
  return {found:false, message:'Data tidak ditemukan dalam database JUTEKNIN.'};
}

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('JUTEKNIN')
    .addItem('Isi URL & QR', 'fillVerificationUrls')
    .addToUi();
}

function fillVerificationUrls() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(DATA_SHEET);
  const cfg = ss.getSheetByName('Config');
  const base = String(cfg.getRange('B2').getDisplayValue()).trim();

  if (!base || base === 'PASTE_WEB_APP_URL_HERE') {
    throw new Error('Masukkan URL Web App pada Config!B2.');
  }

  const n = sh.getLastRow() - 1;
  if (n < 1) return;

  const ids = sh.getRange(2,2,n,1).getDisplayValues(); // Manuscript ID
  const urls = [];
  const qrs = [];

  ids.forEach(row => {
    const id = String(row[0]).trim();
    const url = id ? base + '?id=' + encodeURIComponent(id) : '';
    urls.push([url]);
    qrs.push([url
      ? '=IMAGE("https://quickchart.io/qr?size=300&margin=2&text=' + encodeURIComponent(url) + '")'
      : ''
    ]);
  });

  sh.getRange(2,12,n,1).setValues(urls);
  sh.getRange(2,13,n,1).setFormulas(qrs);
}
