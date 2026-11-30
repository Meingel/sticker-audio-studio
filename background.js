chrome.action.onClicked.addListener(async tab => {
 if (!tab.id || !tab.url?.startsWith('https://web.whatsapp.com/')) return;
 try {
 await chrome.scripting.executeScript({target:{tabId:tab.id},func:mountPanel,args:[chrome.runtime.getURL('editor.html?target='+tab.id)]});
 } catch(e){console.warn('Sticker Audio Studio:',e.message);}
});
function mountPanel(url){
 const id='sas-editor-panel-v31';
 if(document.getElementById(id)) return;
 const host=document.createElement('div');host.id=id;
 host.style.cssText='position:fixed!important;top:0!important;right:0!important;bottom:0!important;width:min(440px,100vw)!important;z-index:2147483647!important;display:block!important;';
 const root=host.attachShadow({mode:'closed'});
 const frame=document.createElement('iframe');frame.src=url;frame.title='Sticker Audio Studio';
 frame.style.cssText='display:block;width:100%;height:100%;border:0;box-shadow:-8px 0 28px #0004;background:#f3f6f5;';
 const origin=new URL(url).origin;
 function close(e){if(e.source!==frame.contentWindow||e.origin!==origin||e.data?.type!=='sas-close')return;window.removeEventListener('message',close);host.remove();}
 window.addEventListener('message',close);root.append(frame);document.documentElement.append(host);
}
