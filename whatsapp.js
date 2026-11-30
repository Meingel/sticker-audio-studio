// Adapter based on the WhatsApp Web runtime reports supplied by the user.
function getDestinationInPage() {
  if (location.origin !== "https://web.whatsapp.com") throw Error("Abre WhatsApp Web");
  const m = window.require("WAWebGetActiveStickerChat");
  const chat = (m.default ?? m)();
  if (!chat?.id) throw Error("Abre una conversación");
  const id = chat.id.toString();
  return {id, name: String(chat.formattedTitle || chat.name || chat.contact?.formattedName || id)};
}
async function sendInPage(webp, ogg, duration, animated, expectedId) {
  let stage = 'comprobación';
  try {
    if (location.origin !== 'https://web.whatsapp.com') throw Error('Abre WhatsApp Web');
    const load = name => window.require(name);
    const single = name => { const m = load(name); return m.default ?? m; };
    const active = single('WAWebGetActiveStickerChat');
    const chat = active();
    if (!chat) throw Error('Abre una conversación');
    if (!expectedId || chat.id.toString() !== expectedId) throw Error('La conversación cambió desde la confirmación');
    const gating = load('WAWebSoundStickerGating');
    if (!gating.isSoundStickerConsumptionEnabled()) throw Error('El consumo de stickers sonoros no está habilitado');
    const utils = load('WAWebSoundStickerUtils');
    const storage = load('WAWebMediaStorage');
    const Opaque = single('WAWebMediaOpaqueData');
    const {StickerModel} = load('WAWebStickerModel');
    const uploader = load('WAWebMediaMmsV4Upload');
    const types = load('WAWebMediaTypes');
    const origin = load('WAWebWamEnumUploadOriginType').UPLOAD_ORIGIN_TYPE.STICKER_WEB;
    const encode = value => typeof value === 'string' ? value : btoa(Array.from(new Uint8Array(value instanceof ArrayBuffer ? value : value.buffer, value.byteOffset || 0, value.byteLength), x => String.fromCharCode(x)).join(''));
    async function upload(bytes, mimetype, mediaType) {
      const blob = new Blob([Uint8Array.from(bytes)], {type:mimetype});
      const filehash = encode(await crypto.subtle.digest('SHA-256', await blob.arrayBuffer()));
      const object = storage.getOrCreateMediaObject(filehash);
      const opaque = await Opaque.createFromData(blob, mimetype);
      object.consolidate({filehash, type:mediaType, mediaBlob:opaque, size:blob.size, mimetype});
      const result = await uploader.uploadMedia({mediaObject:object, mimetype, mediaType, uploadOrigin:origin, fileOrigin:null, forwardedFromWeb:false, isViewOnce:false});
      if (result.kind !== uploader.UploadMediaResultKind.SUCCESS || !result.mediaEntry) throw Error('Carga multimedia rechazada: '+result.kind);
      const entry = result.mediaEntry;
      return {filehash, size:blob.size, mimetype, directPath:entry.directPath, deprecatedMms3Url:entry.deprecatedMms3Url, mediaKey:encode(entry.mediaKey), mediaKeyTimestamp:entry.mediaKeyTimestamp, encFilehash:encode(entry.encFilehash)};
    }
    stage = 'carga de audio';
    const audio = await upload(ogg, 'audio/ogg; codecs=opus', 'audio');
    audio.duration = duration;
    if (!utils.canSendStickerAudio(audio, chat.id)) throw Error('Audio o conversación no compatible');
    stage = 'carga de imagen';
    const image = await upload(webp, 'image/webp', 'sticker');
    stage = 'construcción';
    const sticker = new StickerModel({...image, id:image.filehash, width:512, height:512, type:'sticker', stickerAudio:audio});
    sticker.mediaData.set({type:'sticker', mimetype:'image/webp', fullWidth:512, fullHeight:512, isAnimated:!!animated, size:image.size});
    if (!sticker.mediaObject) throw Error('Modelo multimedia no inicializado');
    if (active()?.id?.toString() !== chat.id.toString()) throw Error('Cambiaste de conversación');
    stage = 'envío';
    const result = await load('WAWebSendStickerAction').sendStickerToChat(chat, sticker, {});
    const status = result?.messageSendResult;
    const success = load('WAWebSendMsgResultAction').SendMsgResult;
    if (status == null || !Object.entries(success).some(([key,value]) => /^(OK|SUCCESS)$/.test(key) && value === status)) return {ok:false,note:'Respuesta de envío no confirmada ('+String(status)+'). Revisa el chat antes de repetir.'};
    return {ok:true,note:'WhatsApp aceptó la solicitud. Comprueba la reproducción en el chat.'};
  } catch(error) { return {ok:false,note:stage+': '+String(error?.message || error)+' . Revisa el chat antes de repetir.'}; }
}
