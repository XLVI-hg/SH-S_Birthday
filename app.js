'use strict';
const $=s=>document.querySelector(s);
const $$=s=>Array.from(document.querySelectorAll(s));
const config=window.HADIAH;
// Use full motion from the first frame, including on phones requesting less motion.
const reduced={matches:false};
document.documentElement.classList.remove('soft-motion');
const icon=(name)=>Garden.svg('0 0 24 24',`<g fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">${({
  heart:'<path fill="currentColor" stroke="none" d="M12 21.4C9 19 1.3 14.2 1.3 8.4C1.3 2.2 8.7.8 12 6C15.3.8 22.7 2.2 22.7 8.4C22.7 14.2 15 19 12 21.4Z"/>',
  erase:'<path d="M9 4.5H20A2 2 0 0 1 22 6.5V17.5A2 2 0 0 1 20 19.5H9Q8 19.5 7 18.5L1.5 12L7 5.5Q8 4.5 9 4.5Z"/><path d="M11 9L17 15M17 9L11 15"/>',
  play:'<path fill="currentColor" d="M7 4L20 12L7 20Z"/>',
  pause:'<path d="M8 5V19M16 5V19" stroke-width="3.5"/>',
  note:'<path d="M9 17V5L20 2.5V15M9 8L20 5.5"/><ellipse cx="6" cy="18" rx="3.1" ry="2.5" fill="currentColor"/><ellipse cx="17" cy="15.7" rx="3.1" ry="2.5" fill="currentColor"/>',
  cross:'<path d="M5 5L19 19M5 19L19 5"/>',
})[name]}</g>`);
Garden.decorate();
Garden.startBreeze();
$('#sound').innerHTML=icon('note');
$('#dismiss').innerHTML=icon('cross');
$('#erase').innerHTML=icon('erase');
$('#submit').innerHTML=icon('heart');
$$('.heart,.ornament').forEach(x=>x.innerHTML=x.classList.contains('heart')?icon('heart'):`<span class="heart">${icon('heart')}</span>`);
const head=$('#gateHeading'), parts=config.judulKunci.split(', ');
head.textContent=parts.shift();
if(parts.length){head.append(', ');const em=document.createElement('em');em.textContent=parts.join(', ');head.append(em)}
document.title=config.judulKunci+' · '+config.tanggal;
let pin='',busy=false;
const showPin=()=>{
  $$('#pin i').forEach((dot,i)=>dot.classList.toggle('filled',i<pin.length));
  $('#pin').setAttribute('aria-label',pin.length+' of 6 digits');
};
function promptCode(msg,error=false){
  $('#prompt').textContent=msg;$('#prompt').classList.toggle('error',error);
}
function check(){
  if(busy)return;
  if(pin.length<6){promptCode('Enter all six digits',true);return}
  busy=true;
  if(pin!==config.kode){
    promptCode('That’s not quite it. Try again.',true);
    if(!reduced.matches && $('#pin').animate)$('#pin').animate([0,-9,8,-5,4,0].map(v=>({transform:'translateX('+v+'px)'})),{duration:360});
    setTimeout(()=>{pin='';showPin();busy=false},430);return;
  }
  promptCode('Just for you ♡');
  setTimeout(()=>{
    const lock=$('#lock'), mail=$('#mail');
    lock.inert=true;
    lock.classList.add('leaving');
    mail.hidden=false;
    document.body.classList.add('mailing');
    window.scrollTo(0,0);
    $('#open').focus({preventScroll:true});
    setTimeout(()=>{lock.hidden=true},900);
  },reduced.matches?90:250);
}
function hit(btn){
  if(busy||!btn)return;
  if(btn.id==='submit')return check();
  if(btn.id==='erase')pin=pin.slice(0,-1);
  else if(pin.length<6)pin+=btn.textContent;
  promptCode('Enter our secret code');showPin();
  if(pin.length===6)check();
}
$('#keys').onclick=e=>hit(e.target.closest('button'));
document.addEventListener('keydown',e=>{
  if($('#lock').hidden||$('#modal').open||e.metaKey||e.ctrlKey||e.altKey||e.repeat)return;
  let btn;
  if(/^\d$/.test(e.key))btn=$$('#keys button').find(b=>b.textContent===e.key);
  if(e.key==='Backspace'||e.key==='Delete')btn=$('#erase');
  if(e.key==='Enter'&&!e.target.closest('button'))btn=$('#submit');
  if(btn){e.preventDefault();btn.classList.add('pressed');setTimeout(()=>btn.classList.remove('pressed'),145);hit(btn)}
});
async function openEnvelope(){
  const wait=ms=>new Promise(ok=>setTimeout(ok,reduced.matches?ms*.78:ms));
  if($('#open').disabled)return;
  $('#open').disabled=true;$('#open').classList.add('opening');
  prepareBackground();
  await wait(1680);
  Garden.bloom();
  await wait(1350);
  $('#loading').hidden=false;
  await wait(1970);
  $('#story').hidden=false;document.body.className='reading';
  startBackground();
  window.scrollTo(0,0);$('#birthday h1').focus({preventScroll:true});
  reveals.start();
  // Carry the flower from the loading screen to the top of the greeting.
  const from=$('#loading .crest'),to=$('#birthday .crest');
  if(!reduced.matches && to.animate){
    const a=from.getBoundingClientRect(),b=to.getBoundingClientRect();
    const offset=a.top+a.height/2-b.top-b.height/2;
    const path=[{transform:'translateY('+offset+'px) scale('+(a.width/b.width)+')'},{transform:'none'}];
    const options={duration:1080,easing:'cubic-bezier(.6,0,.16,1)'};
    to.animate(path,options);
    from.animate([{transform:'none'},{transform:'translateY('+(-offset)+'px) scale('+(b.width/a.width)+')'}],{...options,fill:'forwards'});
  }
  $('#mail').classList.add('fading');
  await wait(1110);
  $('#mail').hidden=true;$('#bloom').replaceChildren();
  progress();
}
$('#open').onclick=openEnvelope;


// Keep custom text separate from markup.
function element(tag,text,cls){
  const node=document.createElement(tag);
  if(text!=null)node.textContent=text;
  if(cls)node.className=cls;
  return node;
}
function jump(id){
  $(id).scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'});
}
const modal=$('#modal'), content=$('#content');
function popup(kind,title,body,stamp=Garden.crest){
  content.replaceChildren();modal.className=kind;
  if(stamp){
    const top=element('div',null,'stamp');top.innerHTML=stamp;content.append(top);
  }
  const heading=element('h3',title);heading.id='modalTitle';content.append(heading);
  if(body)content.append(element('p',body));
  if(!modal.open)modal.showModal();
  $('#dismiss').focus({preventScroll:true});
}
function modalButton(caption,action){
  const b=element('button',caption,'pill');b.onclick=action;content.append(b);
}
$('#dismiss').onclick=()=>modal.close();
modal.onclick=e=>{
  if(e.target!==modal)return;
  const r=modal.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();
};
$('#recipient').textContent=config.nama==='You'?'to You':config.nama;
if(config.nama.length>=8)$('#recipient').style.fontSize='min(14vw, 4.8rem)';
$('#date').textContent=$('#letterDate').textContent=config.tanggal;
$('#scroll').onclick=()=>jump('#flowers');
$('.flap').innerHTML=Garden.crest;
const opened=new Set();
const garden=$('#bouquet');
garden.innerHTML=Art.bouquet();
const updatePetals=()=>$('#petalCount').textContent=opened.size===5?'You’ve opened every flower ♡':opened.size+' of 5 flowers opened';
updatePetals();
Art.blooms.forEach(([x,y,w,type,rot],i)=>{
  const flower=element('button',null,'flower');
  const note=config.buket[i];
  if(!note)return;
  const stamp=Garden.svg('-64 -64 128 128',Garden.use(type));
  flower.innerHTML=stamp;
  flower.style.cssText=`left:${x/390*100}%;top:${y/468*100}%;width:${w/390*100}%;--r:${rot}deg`;
  flower.setAttribute('aria-label','Flower '+(i+1)+', '+note.judul);
  flower.onclick=()=>{
    opened.add(i);flower.classList.add('seen');updatePetals();
    popup('wish',note.judul,note.pesan,stamp);
  };
  garden.append(flower);
});
const letter=config.surat;
$('#greeting').textContent=letter.salam;
letter.paragraf.forEach(p=>$('#paragraphs').append(element('p',p)));
$('#closing').textContent=letter.penutup;
$('#sign').textContent=letter.tandaTangan;
$('#sign').append(element('span',config.pengirim));

// The extra letter is never opened by scrolling, finishing the gift or replaying it.
const secretButton=$('#secretButton');
const secretText=letter.secretMessage?.trim();
$('#secretInvitation').hidden=!secretText;
secretButton.onclick=()=>{
  if(!secretText||modal.open)return;
  popup('secret','A Secret Message',null,null);
  const sheet=element('article',null,'secretBody');
  sheet.setAttribute('aria-label','A personal message from '+config.pengirim);
  sheet.tabIndex=0;
  const parts=secretText.split(/\r?\n\s*\r?\n/);
  parts.forEach((part,i)=>{
    const cls=i===0?'dear':i===parts.length-1?'signature':i===1?'preface':'';
    sheet.append(element('p',part,cls));
  });
  const mark=element('div',null,'secretMark');
  mark.innerHTML=icon('heart');
  sheet.append(mark);
  content.append(sheet);
  modal.scrollTop=0;sheet.scrollTop=0;
};
modal.addEventListener('close',()=>{
  if(modal.classList.contains('secret')&&!modal.open){
    secretButton.focus({preventScroll:true});
    // Clear the private text from the displayed document after the closing fade.
    setTimeout(()=>{
      if(!modal.open&&modal.classList.contains('secret'))content.replaceChildren();
    },260);
  }
});

config.foto.forEach((photo,i)=>{
  const print=element('button',null,'print');
  const image=element('img');image.alt=photo.alt||photo.keterangan;
  image.onerror=()=>{image.onerror=null;image.src='assets/senja.svg'};
  image.loading='lazy';image.decoding='async';
  image.src=photo.gambar;
  print.append(image,element('span',photo.keterangan));
  print.setAttribute('aria-label','Enlarge photo '+(i+1));
  print.onclick=()=>{
    popup('photo',photo.keterangan,null,null);
    const large=element('img');large.src=image.src;large.alt=image.alt;
    content.prepend(large);
  };
  $('#prints').append(print);
});
(config.video || []).forEach((vid, i) => {
  const print = element('button', null, 'print');
  const video = element('video');
  video.src = vid.file || vid.video;
  video.muted = true;
  video.playsInline = true;
  video.preload = 'none';
  if (vid.poster) video.poster = vid.poster;
  print.append(video, element('span', vid.keterangan || ''));
  print.setAttribute('aria-label', 'Play video ' + (i + 1));
  print.onclick = () => {
    if (!audio.paused) audio.pause();
    popup('photo', vid.keterangan || '', null, null);
    const large = element('video');
    large.src = video.src;
    large.controls = true;
    large.autoplay = true;
    if (vid.poster) large.poster = vid.poster;
    large.playsInline = true;
    content.prepend(large);
  };
  $('#prints').append(print);
});
$('#cakeArt').innerHTML=Art.cake();
$('#jar').innerHTML=Art.jar();
$('#record div').innerHTML=Garden.crest;

// One shared player for the files packaged in media/. No recipient uploads.
const audio=$('#audio'),sound=$('#sound');
const songs=config.playlist.map(s=>({...s,available:false}));
const bg={judul:'Background music',file:config.musikLatar,available:false};
let current=null,checking=true;
let musicReady=false;
let session=null; // active microphone session

function localPath(file){
  if(!file)return '';
  try{
    const url=new URL(file,document.baseURI);
    if(!url.href.startsWith(new URL('./',document.baseURI).href))return '';
    return url.href;
  }catch{return ''}
}
async function packaged(song){
  const path=localPath(song.file);
  if(!path)return false;
  if(location.protocol!=='file:'){
    // Resolve relative to the site directory, including GitHub Pages project paths.
    try{
      const res=await fetch(path,{method:'HEAD',cache:'no-cache'});
      if(res.ok)return !/text\/html/i.test(res.headers.get('content-type')||'')&&res.headers.get('content-length')!=='0';
      if(res.status===404||res.status===410)return false;
    }catch{}
  }
  // Local previews and servers without HEAD support.
  return new Promise(resolve=>{
    const probe=new Audio();
    const finish=ok=>{
      clearTimeout(timer);
      probe.onloadedmetadata=probe.onerror=null;
      probe.removeAttribute('src');
      probe.load();
      resolve(ok);
    };
    const timer=setTimeout(()=>finish(false),8000);
    probe.preload='metadata';
    probe.onloadedmetadata=()=>finish(true);
    probe.onerror=()=>finish(false);
    probe.src=path;
  });
}
function updatePlayer(){
  const playing=!audio.paused&&!audio.ended;
  const hasSongs=songs.some(s=>s.available);
  const ready=hasSongs||bg.available;
  sound.hidden=!musicReady||!ready;
  $('#backToBG').hidden=!musicReady||!bg.available||current===bg;
  const label=playing?'Pause music':current&&!waitingForStart?'Resume music':bg.available?'Play background music':'Play music';
  sound.classList.toggle('on',playing);
  sound.innerHTML=icon(playing?'pause':'note');
  sound.title=label;sound.setAttribute('aria-label',label);
  $('#record').classList.toggle('playing',playing);
  for(const song of songs){
    const active=playing&&song===current;
    song.row.hidden=hasSongs&&!song.available;
    song.row.disabled=!musicReady||!song.available;
    song.row.classList.toggle('active',active);
    song.row.setAttribute('aria-label',(song.available?(active?'Pause ':'Play '):'')+song.judul);
    song.row.querySelector('.round').innerHTML=icon(!song.available?'heart':active?'pause':'play');
  }
  $('#musicStatus').textContent=current&&(!waitingForStart||playing)? (playing?'Now playing · ':'Paused · ')+current.judul :
    hasSongs?'Tap a song to play it.':bg.available?'Tap the music note to listen.':checking?'':'Music isn’t available yet.';
}
// The envelope tap only prepares the track. No playback during the PIN or loading screen.
function prepareBackground(){
  const path=localPath(bg.file);
  if(!path)return;
  current=bg;
  bg.available=true;
  audio.preload='auto';
  audio.loop=true;
  audio.src=path;
  audio.load();
}
// Only listen for a fallback gesture once the birthday greeting has been revealed.
let waitingForStart=false;
function stopStartup(){
  if(!waitingForStart)return;
  waitingForStart=false;
  document.removeEventListener('click',retryBackground,true);
  document.removeEventListener('keydown',retryBackground,true);
}
function retryBackground(event){
  if(!waitingForStart||session||modal.open)return;
  if(event.target.closest?.('#sound,#songs,#backToBG,#mic,#manual,video'))return;
  if(event.type==='keydown'&&(event.repeat||event.altKey||event.ctrlKey||event.metaKey||
     (event.key!=='Enter'&&event.key!==' '&&!/^\d$/.test(event.key))))return;
  playSong(bg,true);
}
function startBackground(){
  if(musicReady)return;
  musicReady=true;
  if(bg.available){
    waitingForStart=true;
    document.addEventListener('click',retryBackground,true);
    document.addEventListener('keydown',retryBackground,true);
    playSong(bg,true);
  }
  updatePlayer();
}
function backgroundUnavailable(){
  if(current!==bg||(musicReady&&!waitingForStart))return;
  stopStartup();
  bg.available=false;
  current=null;
  updatePlayer();
}
function playSong(song,automatic=false){
  if(!musicReady||!song?.available)return;
  if(!automatic)stopStartup();
  if(automatic&&session)return;
  if(session){session.resume=null;closeMic();micHint.textContent='The microphone is off while music plays.'}
  if(current===song&&!audio.paused&&!audio.ended){if(!automatic)audio.pause();return}
  if(current!==song||audio.error){
    current=song;audio.loop=song===bg;
    audio.src=localPath(song.file);
  }else if(audio.ended){audio.currentTime=0}
  audio.play().catch(error=>{
    if(error.name==='AbortError'||song!==current)return;
    if(automatic){
      if(error.name==='NotSupportedError')backgroundUnavailable();
      else updatePlayer();
      // If delayed playback was blocked, the next tap or the music button can start it.
      return;
    }
    if(error.name==='NotSupportedError'){song.available=false;current=null}
    updatePlayer();
    if(!modal.open)popup('musicError','Music paused','This track couldn’t play. You can continue reading.');
  });
}
for(const song of songs){
  const row=element('button',null,'track');
  const copy=element('span');
  copy.append(element('span',song.judul,'name'));
  if(song.artis)copy.append(element('small',song.artis));
  row.append(copy,element('span',null,'round'));
  song.row=row;
  row.onclick=()=>playSong(song);
  $('#songs').append(row);
}
$('#backToBG').onclick=()=>playSong(bg);
sound.onclick=()=>playSong(current||(bg.available?bg:songs.find(s=>s.available)));
audio.onplaying=()=>{stopStartup();updatePlayer()};
audio.onpause=updatePlayer;
audio.addEventListener('error',backgroundUnavailable);
audio.onended=()=>{
  const ready=songs.filter(s=>s.available);
  if(ready.includes(current))playSong(ready[(ready.indexOf(current)+1)%ready.length]);
};
updatePlayer();
Promise.all(songs.map(async song=>{
  song.available=await packaged(song);
  if(song.available)updatePlayer();
})).then(()=>{checking=false;updatePlayer()});


// Candle. Estimate sustained broadband breath locally. No MediaRecorder or network requests.
const mic=$('#mic'),micHint=$('#micStatus'),manual=$('#manual');
let candleOut=false;
function closeMic(){
  const s=session;session=null;
  if(s){
    clearTimeout(s.expiry);cancelAnimationFrame(s.frame);
    s.stream?.getTracks().forEach(t=>t.stop());
    if(s.ctx&&s.ctx.state!=='closed')s.ctx.close().catch(()=>{});
    if(s.resume&&current===s.resume)audio.play().catch(()=>{});
  }
  $('#meter').hidden=true;
  mic.disabled=false;mic.textContent='Turn on the microphone';
}
function micFallback(msg){
  if(candleOut)return;
  closeMic();micHint.textContent=msg;manual.hidden=false;
}
function blowOut(){
  if(candleOut)return;
  candleOut=true;closeMic();
  $('#cakeArt').classList.add('out');manual.hidden=mic.hidden=true;
  micHint.textContent='The candle is out. May your wish come true ♡';
  $('#reasons').hidden=false;
  reveals.refresh();
  $('#motion').hidden=typeof window.DeviceMotionEvent==='undefined';
  progress();
  setTimeout(()=>{if(near('#cake'))jump('#reasons')},2050);
}
function near(selector){
  const rect=$(selector).getBoundingClientRect();
  return rect.top<innerHeight*.75&&rect.bottom>innerHeight*.25;
}
function listen(s){
  const ctx=s.ctx;
  const analyser=ctx.createAnalyser();
  analyser.fftSize=2048;analyser.smoothingTimeConstant=.2;
  s.source=ctx.createMediaStreamSource(s.stream);s.source.connect(analyser);
  const waveform=new Float32Array(analyser.fftSize);
  const spectrum=new Uint8Array(analyser.frequencyBinCount);
  let start=performance.now(),last=start,hold=0,base=.004,frames=0;
  mic.disabled=false;mic.textContent='Turn off the microphone';
  $('#meter').hidden=false;micHint.textContent='One moment while the microphone adjusts…';
  function measure(now){
    if(session!==s||candleOut)return;
    if(!near('#cake')||document.hidden){closeMic();micHint.textContent='The microphone is off. Tap to start again.';return}
    const dt=Math.min(80,now-last);last=now;
    analyser.getFloatTimeDomainData(waveform);
    let sum=0;for(const v of waveform)sum+=v*v;
    const rms=Math.sqrt(sum/waveform.length);
    if(now-start<950){
      base+=(Math.min(rms,.04)-base)/++frames;
    }else{
      if(!s.ready){micHint.textContent='Now blow gently into the microphone for one second.';s.ready=true}
      analyser.getByteFrequencyData(spectrum);
      let bass=0,air=0;
      const bin=ctx.sampleRate/analyser.fftSize;
      for(let i=1;i<Math.min(spectrum.length,6000/bin);i++){
        if(i*bin<350)bass+=spectrum[i];
        else if(i*bin>1400)air+=spectrum[i];
      }
      const threshold=Math.max(.015,Math.min(.09,base*2.7));
      const breath=rms>threshold&&(bass*bin/350>94||air*bin/4600>40);
      hold=breath?hold+dt:Math.max(0,hold-dt*1.65);
      $('#meter i').style.transform='scaleX('+Math.min(1,Math.max(.03,rms/threshold*.48,hold/480))+')';
      if(hold>=480)return blowOut();
      if(now-start>14500)manual.hidden=false;
    }
    s.frame=requestAnimationFrame(measure);
  }
  s.frame=requestAnimationFrame(measure);
  s.expiry=setTimeout(()=>{if(session===s)micFallback('The microphone is off. Try again or tap the button below.')},30000);
}
mic.onclick=async()=>{
  if(session){
    closeMic();micHint.textContent='The microphone is off. Tap to start again.';return;
  }
  const AC=window.AudioContext||window.webkitAudioContext;
  if(!isSecureContext||!navigator.mediaDevices?.getUserMedia||!AC){
    micFallback('The microphone is unavailable. Open the site over HTTPS or use the button below.');return;
  }
  const s=session={resume:audio.paused?null:current};
  if(s.resume)audio.pause();
  mic.textContent='Cancel';manual.hidden=true;
  micHint.textContent='Allow microphone access to blow out the candle.';
  try {
    s.ctx=new AC();
    const ready=s.ctx.resume();
    ready.catch(()=>{});
    const stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false},video:false});
    if(session!==s){stream.getTracks().forEach(t=>t.stop());return}
    s.stream=stream;
    s.expiry=setTimeout(()=>{if(session===s)micFallback('The microphone isn’t ready. Try again or use the button below.')},5000);
    await ready;clearTimeout(s.expiry);
    if(session!==s)return;
    stream.getAudioTracks()[0].onended=()=>{if(session===s)micFallback('The microphone disconnected. Try again or use the button below.')};
    listen(s);
  }catch(error){
    if(session===s)micFallback(error.name==='NotAllowedError'?'Allow microphone access in your browser or use the button below.':'The microphone is unavailable. Try again or use the button below.');
  }
};
manual.onclick=blowOut;
function pauseForPrivacy(){
  if(session){closeMic();micHint.textContent='The microphone is off. Tap to start again.'}
  if(moving)stopMotion();
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseForPrivacy()});
window.addEventListener('pagehide',pauseForPrivacy);

// Jar. One complete shuffled bag before any reason repeats.
let pool=[],previous='',seen=0,moving=false,lastAcceleration=null,lastShake=0,shaking=false,finished=false;
const end=$('#end'),motion=$('#motion');
function nextReason(){
  if(!pool.length){
    pool=[...config.alasan];
    for(let i=pool.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];
    }
    if(pool.length>1&&pool[pool.length-1]===previous)pool.unshift(pool.pop());
  }
  return previous=pool.pop();
}
function takeNote(){
  if(shaking||modal.open||!candleOut)return;
  shaking=true;$('#jar').classList.add('wiggle');
  setTimeout(()=>{
    shaking=false;$('#jar').classList.remove('wiggle');
    if(modal.open)return;
    const reason=nextReason();seen=Math.min(config.alasan.length,seen+1);
    popup('reason','Thank you…',reason);
    modalButton('Draw another note',()=>{modal.close();takeNote()});
    $('#reasonCount').textContent=seen+' of '+config.alasan.length+' notes read';
    $('#jarHelp').textContent='Draw another note or scroll down for one last wish.';
    end.hidden=false;
    reveals.refresh();
  },reduced.matches?50:650);
}
$('#jar').onclick=takeNote;
function onMotion(e){
  const a=e.accelerationIncludingGravity||e.acceleration;
  if(!a||a.x==null||!near('#reasons')||modal.open)return;
  if(lastAcceleration){
    const jerk=Math.hypot(a.x-lastAcceleration.x,a.y-lastAcceleration.y,a.z-lastAcceleration.z);
    const time=performance.now();
    if(jerk>13&&time-lastShake>1500){lastShake=time;takeNote()}
  }
  lastAcceleration={x:a.x,y:a.y,z:a.z};
}
function stopMotion(){
  window.removeEventListener('devicemotion',onMotion);
  moving=false;lastAcceleration=null;motion.textContent='Enable shake detection';
}
motion.onclick=async()=>{
  if(moving){stopMotion();$('#jarHelp').textContent='Tap the jar to draw a note.';return}
  try{
    if(typeof DeviceMotionEvent.requestPermission==='function'&&await DeviceMotionEvent.requestPermission()!=='granted')throw Error();
    moving=true;motion.textContent='Disable shake detection';
    $('#jarHelp').textContent='Gently shake your phone or tap the jar.';
    window.addEventListener('devicemotion',onMotion);
  }catch{$('#jarHelp').textContent='Motion detection is unavailable. Tap the jar to draw a note.'}
};
function finalWish(){
  finished=true;stopMotion();
  popup('final','Happy Birthday!',config.akhir);
  content.append(element('p',config.pengirim,'salutation'));
  modalButton('Read from the beginning',()=>{modal.close();jump('#birthday')});
}
$('#again').onclick=finalWish;
function progress(){
  if($('#story').hidden)return;
  const total=Math.max(1,document.documentElement.scrollHeight-innerHeight);
  reveals.queue();
  document.body.classList.toggle('down',scrollY>innerHeight*.42);
  if(session&&!near('#cake')){closeMic();micHint.textContent='The microphone is off. Tap to start again.'}
  $('.progress').style.transform='scaleX('+Math.min(1,Math.max(0,scrollY/total))+')';
  const atEnd=!end.hidden&&!finished&&!modal.open&&scrollY>=total-12;
  if(!atEnd){clearTimeout(finalTimer);finalTimer=0}
  else if(!finalTimer){
    finalTimer=setTimeout(()=>{
      finalTimer=0;
      if(!finished&&!modal.open&&innerHeight+scrollY>=document.documentElement.scrollHeight-12)finalWish();
    },reduced.matches?450:1050);
  }
}
let drawing=false,finalTimer=0;
addEventListener('scroll',()=>{if(!drawing){drawing=true;requestAnimationFrame(()=>{drawing=false;progress()})}},{passive:true});
addEventListener('resize',progress);
modal.addEventListener('close',()=>{if(!shaking)requestAnimationFrame(progress)});


// Scroll controls how far a reveal can advance. The clock softens quick swipes.
// Layout offsets exclude the decorative photo tilts and the animated translation.
function makeReveals(){
  const story=$('#story');
  const parts=$$(`
    #birthday > :not(.crest),#story section > h2,#story section > .hint,
    #bouquet,#petalCount,.paper,#letterDate,#greeting,#paragraphs p,#closing,#sign,#secretInvitation,
    .print,#record,.track,#backToBG,#cakeArt,#mic,#manual,
    #jar,#motion,#reasonCount,#end > *
  `).map(node=>{
    const art=node.matches('#bouquet,.print,#record,#cakeArt,#jar');
    const heading=node.matches('h1,h2');
    node.classList.add('reveal');
    return {node,art,heading,hero:node.parentElement.id==='birthday',
      travel:art?52:heading?38:24,duration:art?1350:heading?1230:1070,
      start:null,top:0,height:0,amount:0,limit:1,dir:1};
  });
  let started=false,dirty=true,frame=0,first=true,previousY=0;
  const clamp=n=>Math.max(0,Math.min(1,n));
  const smooth=n=>n*n*(3-2*n);
  function measure(){
    for(const p of parts){
      if(p.amount===1)continue; // already shown, never measured or animated again
      let y=0;
      for(let el=p.node;el;el=el.offsetParent)y+=el.offsetTop;
      p.top=y;p.height=p.node.offsetHeight;
    }
  }
  function render(p,value){
    const n=clamp(value);
    if(n===p.amount)return;
    p.amount=n;
    const el=p.node;
    el.classList.toggle('shown',n>0);
    if(n===0||n===1){
      el.style.removeProperty('opacity');
      el.style.removeProperty('translate');
    }else{
      el.style.opacity=n.toFixed(3);
      if(!reduced.matches)el.style.translate='0 '+(p.dir*p.travel*(1-n)).toFixed(2)+'px';
    }
  }
  function update(now){
    frame=0;
    if(!started||document.hidden)return;
    if(dirty){measure();dirty=false}
    const y=Math.max(0,scrollY),height=innerHeight;
    const up=y<previousY;
    const skipped=Math.abs(y-previousY)>height*.65;
    const entering=[];
    previousY=y;
    for(const p of parts){
      if(p.amount===1)continue; // stays visible once it has appeared
      const top=p.top-y,bottom=top+p.height;
      if(!p.height||bottom<=0||top>=height){
        // Off screen: finish a half-shown piece silently instead of hiding it again.
        if(p.amount>0)render(p,1);
        else p.start=null;
        continue;
      }
      // The effect is still visible when the user scrolls very slowly:
      // a sliver at the bottom doesn't use up the whole fade.
      const enteringFromTop=up&&bottom<height*.6;
      const distance=enteringFromTop?bottom:height-top;
      const threshold=Math.min(height*.126,40+p.height*.24);
      const intro=first&&p.hero;
      if(p.start===null&&(intro||distance>=threshold||p.node.contains(document.activeElement))){
        p.dir=enteringFromTop?-1:1;
        entering.push(p);
      }
      const range=Math.min(height*.31,110+p.height*.43);
      const exposed=p.dir>0?height-top:bottom;
      // Once a piece is readable, keep it steady until it leaves the viewport.
      p.limit=intro||p.amount===1?1:smooth(clamp((exposed-threshold*.65)/(range-threshold*.65)));
    }
    entering.sort((a,b)=>up?b.top-a.top:a.top-b.top);
    entering.forEach((p,i)=>{
      const intro=first&&p.hero;
      const delay=intro?430+i*145:Math.min(i,4)*120;
      p.start=now+(reduced.matches?delay*.58:delay)-(skipped&&!intro?180:0);
      if(intro)p.limit=1;
    });
    first=false;
    let animating=false;
    for(const p of parts){
      if(p.start===null||p.amount===1)continue;
      const age=now-p.start;
      const duration=reduced.matches?690:p.duration;
      const clock=smooth(clamp(age/duration));
      // Let the text finish becoming legible if the reader stops partway.
      const settle=smooth(clamp((age-duration*.45)/(duration*.76)));
      const opacity=Math.min(clock,p.limit+(1-p.limit)*settle);
      render(p,Math.max(p.amount,opacity));
      if(p.amount<1)animating=true;
    }
    if(animating)queue();
  }
  function queue(){
    if(started&&!frame&&!document.hidden)frame=requestAnimationFrame(update);
  }
  function refresh(){dirty=true;queue()}
  function start(){
    started=true;refresh();
    if('ResizeObserver' in window){
      const observer=new ResizeObserver(refresh);
      observer.observe(story);
      story.querySelectorAll('.page,.paper,.print,#songs,#end').forEach(el=>observer.observe(el));
    }
    document.fonts?.ready.then(refresh);
  }
  story.addEventListener('focusin',queue);
  story.addEventListener('load',refresh,true);
  addEventListener('resize',refresh,{passive:true});
  addEventListener('pageshow',refresh);
  document.addEventListener('visibilitychange',refresh);
  if('MutationObserver' in window){
    new MutationObserver(refresh).observe(story,{attributes:true,attributeFilter:['hidden'],subtree:true,childList:true});
  }
  return {start,refresh,queue};
}
const reveals=makeReveals();
