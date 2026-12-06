/**
 * EvnQ orders -> Google Sheets.  Deploy as Web App (see README.txt).
 */
const SPREADSHEET_ID = 'PASTE_YOUR_SPREADSHEET_ID_HERE'; // the long id in the Sheet's URL
const SHEET_NAME = 'Orders';
const HEADERS = ['Timestamp','Order ID','Customer Name','Selected Language','Model ID','Model Name','Price','Contact Method','Contact Information','Additional Notes','Order Status'];
const METHODS = ['whatsapp','instagram','telegram','messenger'];

function json_(o){ return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function clean_(v,max){ v=String(v==null?'':v).trim().slice(0,max); return /^[=+\-@]/.test(v)? "'"+v : v; } // blocks spreadsheet formula injection

function doGet(){ return json_({ok:true,service:'EvnQ orders'}); }

function doPost(e){
  let d;
  try { d = JSON.parse(e.postData.contents); } catch(err){ return json_({ok:false,error:'invalid_json'}); }
  if(!d || typeof d!=='object') return json_({ok:false,error:'invalid_request'});

  const name=clean_(d.name,80), contact=clean_(d.contact,120), modelId=clean_(d.modelId,40), method=String(d.method||'').toLowerCase();
  if(!name || !contact || !modelId || METHODS.indexOf(method)<0) return json_({ok:false,error:'validation'});
  const rid = String(d.requestId||'').slice(0,40);

  const lock = LockService.getScriptLock();
  try { lock.waitLock(20000); } catch(err){ return json_({ok:false,error:'busy'}); }
  try {
    const cache = CacheService.getScriptCache();
    if(rid){ const prev = cache.get('rid_'+rid); if(prev) return json_({ok:true,orderId:prev,duplicate:true}); } // retry-safe

    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    let sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if(sh.getLastRow()===0){ sh.appendRow(HEADERS); sh.setFrozenRows(1); }

    const orderId = 'EVQ-' + Utilities.formatDate(new Date(),'UTC','yyMMdd') + '-' + Utilities.getUuid().slice(0,6).toUpperCase();
    sh.appendRow([ new Date(), orderId, name, d.lang==='ar'?'Arabic':'English', modelId, clean_(d.modelName,120), clean_(d.price,30),
                   method, contact, clean_(d.notes,600), 'New' ]);   // appendRow always adds a NEW row
    SpreadsheetApp.flush();
    if(rid) cache.put('rid_'+rid, orderId, 21600);
    return json_({ok:true,orderId:orderId});
  } catch(err){
    return json_({ok:false,error:'server'});
  } finally { lock.releaseLock(); }
}
