// Match the case-sensitive file name in the uploaded archive before app.js builds the gallery.
window.HADIAH?.video?.forEach(clip => {
  if (clip.file === 'assets/Unbox.mov') clip.file = 'assets/Unbox.MOV';
});

// Optional receipts for one gift link. No analytics cookies, fingerprint or browser storage.
// A regular URL makes no requests to Apps Script. The gift does not depend on this script.
document.addEventListener('DOMContentLoaded', () => {
  'use strict';
  const invite = /^#gift=([A-Za-z0-9_-]{24,220})\.([a-f0-9]{64})$/.exec(location.hash);
  if (!invite || !window.HADIAH || typeof fetch !== 'function') return;
  const $ = selector => document.querySelector(selector);
  const choice = $('#receiptChoice'), stop = $('#receiptStop'), modal = $('#modal');
  if (!choice || !stop || !modal || !choice.showModal) return;
  const conf = window.HADIAH;
  const endpoint = 'https://script.google.com/macros/s/' + invite[1] + '/exec';
  const events = new Set();
  const pending = new Set();
  const cleanups = [];
  let active = false, started = false, scheduled = 0, retry = 0, retryCount = 0;
  let sheetTimer = 0, sheet = null, clearSheet = null;

  function on(target, name, fn, capture=false) {
    if (!target) return;
    target.addEventListener(name, fn, capture);
    cleanups.push(() => target.removeEventListener(name, fn, capture));
  }
  function send() {
    clearTimeout(scheduled); scheduled = 0;
    if (!active || !pending.size || navigator.onLine === false) return;
    // Cumulative snapshots let the receiver recover earlier milestones after a lost request.
    // No raw strings from the personal letter, DOM, media files or URL are included.
    const ids = Array.from(events);
    pending.clear();
    const packet = JSON.stringify({v:1, key:invite[2], ids});
    const fail = () => {
      if (!active) return;
      ids.forEach(id => pending.add(id));
      if (retryCount < 3) {
        clearTimeout(retry);
        retry = setTimeout(send, [2500,8000,20000][retryCount++]);
      }
    };
    try {
      fetch(endpoint, {
        method:'POST', mode:'no-cors', credentials:'omit', referrerPolicy:'no-referrer',
        headers:{'Content-Type':'text/plain;charset=UTF-8'}, body:packet, keepalive:true
      }).catch(fail);
    } catch { fail(); }
  }
  function mark(id,urgent=false) {
    if (!active || events.has(id)) return;
    events.add(id); pending.add(id);
    if (urgent) send();
    else if (!scheduled) scheduled = setTimeout(send,5500);
  }
  function stopSharing(){
    active=false;
    [scheduled,retry,sheetTimer].forEach(clearTimeout);
    if (clearSheet) clearSheet();
    cleanups.splice(0).forEach(fn=>fn());
    pending.clear(); events.clear();
    stop.hidden=true;
    $('#receiptRead')?.remove();
    const msg=$('#receiptStatus');
    msg.textContent='Sharing stopped. No more updates will be sent.';
    msg.hidden=false;
    setTimeout(()=>{msg.hidden=true},3800);
  }

  function observeLine(selector, id) {
    const line=$(selector);
    if (!line) return;
    let timer=0;
    const visible=()=>{
      if (!active || document.hidden || modal.open || $('#story').hidden) return false;
      const r=line.getBoundingClientRect();
      return r.height>0 && r.top>=-2 && r.bottom<=innerHeight+2;
    };
    const check=()=>{
      if (events.has(id)) return;
      if (!visible()) {clearTimeout(timer);timer=0;return}
      if (timer) return;
      timer=setTimeout(()=>{
        timer=0;
        if (!visible()) return;
        if (Number(getComputedStyle(line).opacity)>.65) mark(id);
        else check();
      },1250);
    };
    cleanups.push(()=>clearTimeout(timer));
    if ('IntersectionObserver' in window) {
      const watcher=new IntersectionObserver(check,{threshold:[0,.8,1]});
      watcher.observe(line);
      cleanups.push(()=>watcher.disconnect());
    }
    on(window,'scroll',check);
    on(window,'resize',check);
    on(modal,'close',check);
    on(document,'visibilitychange',check);
  }
  function watchSecret(next){
    if (next===sheet) return;
    if (clearSheet) clearSheet();
    clearTimeout(sheetTimer);
    sheet=next;
    if (!next) return;
    mark('secret_open',true);
    let complete=false;
    const nearEnd=()=>active && !document.hidden && modal.open && next.isConnected &&
      next.clientHeight>0 && next.scrollHeight-next.scrollTop-next.clientHeight<=12;
    const check=()=>{
      clearTimeout(sheetTimer);
      if (complete || !nearEnd()) return;
      sheetTimer=setTimeout(()=>{
        if (!nearEnd())return;
        complete=true;
        mark('secret_end',true);
        if (events.has('secret_confirm'))return;
        // A scroll is not proof of reading. Only this optional action confirms it.
        const reply=document.createElement('button');
        reply.type='button';reply.id='receiptRead';
        reply.textContent='Tell Ivan I’ve read this';
        reply.onclick=()=>{
          if(!active || !modal.open)return;
          mark('secret_confirm',true);
          reply.disabled=true;reply.textContent='Marked as read';
        };
        next.append(reply);
        next.scrollTop=next.scrollHeight;
      },950);
    };
    next.addEventListener('scroll',check,{passive:true});
    document.addEventListener('visibilitychange',check);
    window.addEventListener('resize',check);
    clearSheet=()=>{
      next.removeEventListener('scroll',check);
      document.removeEventListener('visibilitychange',check);
      window.removeEventListener('resize',check);
      clearSheet=null;
    };
    check();
  }

  function watchMessages(){
    const inspect=()=>{
      if (!active)return;
      watchSecret(modal.open && modal.classList.contains('secret') ? modal.querySelector('.secretBody') : null);
      if (!modal.open)return;
      if (modal.classList.contains('wish')) {
        // Each clickable flower has its own index and gets .seen from the original site.
        document.querySelectorAll('#bouquet button.flower').forEach((node,i)=>{
          if (node.classList.contains('seen') && i<5)mark('flower_'+(i+1));
        });
      } else if (modal.classList.contains('reason')) {
        const shown = modal.querySelector('#content > p')?.textContent;
        const i=conf.alasan.indexOf(shown);
        if(i>=0 && i<7)mark('note_'+(i+1));
      } else if (modal.classList.contains('final')) {
        mark('final',true);
      }
    };
    const observer=new MutationObserver(inspect);
    observer.observe(modal,{attributes:true,attributeFilter:['open','class'],childList:true,subtree:true});
    cleanups.push(()=>observer.disconnect());
  }
  function watchPlayer(){
    const audio=$('#audio');
    if(!audio)return;
    const paths=[conf.musikLatar,...conf.playlist.map(t=>t.file)].map(file=>{
      try{return file?new URL(file,document.baseURI).href:''}catch{return ''}
    });
    let selected=-1;
    document.querySelectorAll('#songs button.track').forEach((row,i)=>{
      on(row,'click',()=>{selected=index()===i+1 && !audio.paused && !audio.ended ? -1 : i+1},true);
    });
    on($('#backToBG'),'click',()=>{selected=0},true);
    const index=()=>paths.indexOf(audio.currentSrc||audio.src);
    on(audio,'playing',()=>{
      const i=index();
      if(i<0 || i>4 || !paths[i])return;
      mark('play_'+i);
      if(i>0 && selected===i)mark('chosen_'+i);
      selected=-1;
    });
    // The capture listener runs before the original onended selects the next track.
    on(audio,'ended',()=>{
      const i=index();
      if(i>0 && i<=4 && events.has('play_'+i))mark('end_'+i);
      selected=-1;
    },true);
    on(audio,'error',()=>{selected=-1});
  }
  function start(){
    if (started)return;
    started=true;active=true;stop.hidden=false;
    stop.onclick=stopSharing;
    on($('#open'),'click',()=>mark('envelope'));
    observeLine('#greeting','letter_open');observeLine('#sign','letter_end');
    watchMessages();watchPlayer();
    on(window,'online',send);
    on(window,'pagehide',send);
    on(document,'visibilitychange',()=>{if(document.hidden)send()});
    mark('visit',true);
  }
  const guard=e=>{
    if(!choice.open)return;
    e.stopImmediatePropagation();
  };
  document.addEventListener('keydown',guard,true);
  choice.addEventListener('close',()=>document.removeEventListener('keydown',guard,true),{once:true});
  const no=$('#receiptNo'), yes=$('#receiptYes');
  if(no)no.onclick=()=>choice.close();
  if(yes)yes.onclick=()=>{choice.close();start()};
  const blossom=document.querySelector('#lock .crest svg');
  if(blossom)choice.querySelector('.receiptBloom').append(blossom.cloneNode(true));
  choice.showModal();
}, {once:true});
