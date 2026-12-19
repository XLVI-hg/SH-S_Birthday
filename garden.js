// Botanical ornaments. All shapes are drawn with cubic curves in the browser.
const Garden = (() => {
  const svg=(view,inner,extra='')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}" aria-hidden="true" focusable="false" ${extra}>${inner}</svg>`;
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const use=(id,x=0,y=0,size=1,rotation=0,aspect=1)=>`<use href="#${id}" transform="translate(${x} ${y}) rotate(${rotation}) scale(${size} ${size*aspect})"/>`;
  const palettes=[
    ['#fff1df','#ffc3c9','#e47192','#a8285c'],
    ['#ffced1','#f298ac','#c23d69','#841c49'],
    ['#fffff4','#ffeadc','#f1abac','#bf6274'],
    ['#fee8fb','#e3abd3','#b25a96','#7c325c'],
    ['#ffedd2','#ffbb96','#ea725a','#b33a5b']
  ];
  const defs=palettes.map(([rim,body,shade,deep],i)=>`
    <linearGradient id="wash${i}" x1="22%" y1="0%" x2="50%" y2="100%">
      <stop stop-color="${rim}"/><stop offset=".34" stop-color="${body}"/><stop offset=".78" stop-color="${shade}"/><stop offset="1" stop-color="${deep}"/>
    </linearGradient>
    <g id="petal${i}">
      <path d="M0 1C-6-4-28-11-31-29C-34-42-28-54-17-55Q-10-56-5-49Q-1-47 4-54C9-61 25-56 29-45C38-20 14-8 0 1" fill="url(#wash${i})" stroke="${rim}" stroke-opacity=".44" stroke-width=".65"/>
      <path d="M-5-49Q-28-61-30-36Q-27-44-23-44Q-10-50-5-49M4-53Q32-58 29-30Q26-49 4-53" fill="${rim}" opacity=".48"/>
      <path d="M0 0Q-31-21-27-41Q-29-18 0 0M0 0Q-10-22 5-48Q-6-30 0 0M0 0Q13-23 15-51Q19-36 0 0M0 0Q28-24 28-40Q33-25 0 0" fill="${rim}" opacity=".36"/>
      <g fill="none" stroke="${deep}" stroke-width=".65" opacity=".28">
        <path d="M0 0Q-23-24-20-44M0 0Q-13-15-10-33M0 0Q5-23 10-28M0 0Q19-20 23-37M0 0Q-5-25-2-40"/>
      </g>
      <path d="M-19-14Q-10-5-12-23Q-6-5-3-18L0-9L7-23Q4-4 20-17L2 1Z" fill="${deep}" opacity=".21"/>
    </g>
    <g id="flower${i}">
      ${[.98,1,.93,1.03,.97].map((s,n)=>use('petal'+i,0,0,s,72*n+[2,-4,2,0,3][n],1-[.05,0,.07,.03,0][n])).join('')}
      <circle r="11" fill="${deep}" opacity=".55"/>${use('pollen')}
    </g>
    <g id="double${i}">
      ${repeat(9,n=>use('petal'+i,0,0,.71,n*40,1.35+Math.sin(n*9)*.09))}
      ${repeat(7,n=>use('petal'+i,0,0,.57,n*51.43+16,1.21+Math.sin(n)*.08))}
      ${use('pollen',0,0,.85)}
    </g>`).join('');
  const shared=`<defs>
    <linearGradient id="leaf" gradientTransform="rotate(70 .5 .5)"><stop stop-color="#f2c89b"/><stop offset=".5" stop-color="#b57862"/><stop offset="1" stop-color="#78414b"/></linearGradient>
    <linearGradient id="green" x1="20%" y1="0%" x2="80%" y2="100%"><stop stop-color="#d7d29e"/><stop offset=".58" stop-color="#88977c"/><stop offset="1" stop-color="#4d5c56"/></linearGradient>
    <linearGradient id="budPaint"><stop stop-color="#ffe0d2"/><stop offset=".48" stop-color="#ff92a8"/><stop offset="1" stop-color="#a43057"/></linearGradient>
    <g id="pollen">
      ${repeat(23,n=>`<g transform="rotate(${n*137.51}) translate(0 -${n%8})">
        <path d="M0 2Q-2-5 1 -${11+n%6}" fill="none" stroke="#ffe3aa" stroke-width=".82"/>
        <ellipse cx="1" cy="-${11+n%6}" rx="${1.1+n%3*.23}" ry="1.65" fill="${n%2?'#ffe8a8':'#ffc776'}"/>
      </g>`)}
      <circle r="5" fill="#e9a053"/><circle r="3" cx="-1" cy="-1" fill="#ffdd85"/>
    </g>${defs}
    ${['leaf','green'].map((v,i)=>`<g id="foliage${i}">
      <path d="M0 0 Q-20-24 3-57 C5-43 28-17 0 0Z" fill="url(#${v})"/>
      <path d="M0 0Q8-20 3-57Q6-30 0 0M2-12L-6-29L3-15M4-22L10-35L4-26M2-6L12-22L1-11" fill="#ffe6ba" opacity=".57"/>
    </g>`).join('')}
    <g id="bud">
      <path d="M0 0C-20-15-7-31 1-32C13-28 16-8 0 0" fill="url(#budPaint)"/>
      <path d="M0 0Q-8-3-11-17L0-6L6-14L5-9L11-14Q9-4 0 0" fill="#ad7360"/>
    </g>
    <g id="sprig">
      <path d="M0 0Q39-11 75-54M28-14L40-44M43-27L72-28M57-40L60-65" fill="none" stroke="#e8b18a" stroke-width="1.1"/>
      ${[[75,-54,41],[40,-44,19],[72,-28,75],[60,-65,4]].map(([x,y,r],i)=>use('bud',x,y,i===0?.52:.31,r)).join('')}
      ${use('foliage0',20,-9,.49,-7)}${use('foliage0',34,-19,.52,91)}
    </g>
    <g id="singlePetal">
      <path d="M-3 0C-35-25-24-61-2-51Q1-50 4-54C32-61 24-14-3 0" fill="url(#wash0)"/>
      <path d="M-3 0Q10-18 5-54Q19-32-3 0" fill="#fff5e3" opacity=".45"/>
    </g>
  </defs>`;
  document.body.insertAdjacentHTML('afterbegin', svg('0 0 1 1',shared,'style="position:absolute;width:0;height:0;overflow:hidden"'));
  const branch=svg('0 0 510 426',`
    <g fill="none" stroke-linecap="round">
      <path d="M-22-2C55 92 126 41 203 119S337 136 423 182M74 60Q31 158 114 232T135 367M81 189Q150 192 184 266M188 105Q223 34 320 61T450 31" stroke="#6b383e" stroke-width="6"/>
      <path d="M-22-4C55 90 126 38 203 117S337 134 423 180M74 58Q31 156 114 230T135 365M81 187Q150 190 184 264M188 103Q223 32 320 59T450 29" stroke="#cb8e70" stroke-width="1.7"/>
      <path d="M66 74Q172 119 156 184M252 148Q297 134 337 85M129 250Q88 297 53 299M242 65Q270 8 320 0M306 149Q340 197 385 212M103 50Q164 36 191 0M80 182Q71 263 1 333" stroke="#bb7b62" stroke-width="1.8"/>
    </g>
    ${[[62,121,1.6,205],[113,84,1,151],[155,79,1.3,-22],[216,111,.99,12],[247,146,1.17,169],[311,151,.96,125],[375,157,.72,64],[408,49,.86,106],[334,119,.7,12],[364,66,.73,146],[274,53,.97,48],[114,229,.74,14],[123,251,1,109],[72,207,.83,-71],[138,321,.73,137],[124,288,.78,232],[142,204,.67,39],[27,24,1.6,157]].map(([x,y,s,r])=>use('foliage0',x,y,s,r)).join('')}
    ${use('sprig',345,154,.8,47)}${use('sprig',141,321,.82,118)}${use('sprig',174,239,.72,97)}${use('sprig',373,63,.77,18)}${use('sprig',163,83,.79,110)}${use('sprig',255,151,.76,89)}
    ${use('bud',333,94,.78,27)}${use('bud',54,298,.65,-125)}${use('bud',156,180,.9,176)}${use('bud',183,262,.84,150)}
    ${use('flower1',21,130,.88,16)}${use('flower1',149,27,.8,41,.83)}${use('flower2',253,57,.51,23,.8)}
    ${use('flower0',102,66,1.06,-7)}${use('flower0',327,62,.68,-31,.92)}
    ${use('flower2',68,177,.73,-19)}${use('flower1',184,96,.55,22)}${use('flower1',310,151,.51,17)}
    ${use('flower0',234,143,.86,-28,.92)}${use('flower0',103,238,.95,-21,.94)}${use('flower1',128,323,.47,-15)}
    ${use('flower0',30,299,.52,33,.83)}${use('flower2',386,167,.41,16,.82)}${use('flower2',51,34,.74,-25)}
  `);
  const crest=svg('-132 -61 264 122',`
    <g opacity=".98">${use('sprig',14,9,1.1,19)}<g transform="scale(-1 1)">${use('sprig',14,9,1.1,14)}</g>
    ${use('foliage0',22,7,1,106)}${use('foliage0',-16,7,1,-107)}
    ${use('bud',47,1,.83,42)}${use('bud',-44,2,.84,-54)}</g>
    ${use('flower0',0,-1,.97,1)}`);
  function seed(id){
    return ()=>{id=(Math.imul(id,1664525)+1013904223)>>>0;return id/4294967296};
  }
  const rand=seed(231203);
  function decorate(){
    document.querySelectorAll('.bough').forEach(el=>el.innerHTML=branch);
    document.querySelectorAll('.crest').forEach(el=>el.innerHTML=crest);
    const stars=repeat(86,i=>{
      const big=i%7===0,diam=big?6+rand()*8:1+rand()*2.4;
      return `<i class="${big?'sparkle':'speck'}" style="left:${rand()*100}%;top:${rand()*100}%;width:${diam}px;--t:${2+rand()*5}s;animation-delay:-${rand()*6}s"></i>`;
    });
    document.querySelector('#dust').innerHTML=stars+repeat(28,()=>`<b style="left:${rand()*100}%;top:${rand()*100}%;width:${rand()*14+4}px;opacity:${.07+rand()*.3}"></b>`);
  }
  // Each flower unfolds from the center, one curved petal at a time.
  function bloom(){
    const tall=innerHeight>=innerWidth, rows=tall?6:4, cols=tall?4:7;
    const center=document.querySelector('.note .crest').getBoundingClientRect();
    const layer=document.querySelector('#bloom'),bounds=layer.getBoundingClientRect();
    const cx=(center.left+center.width/2-bounds.left)/bounds.width;
    const cy=(center.top+center.height/2-bounds.top)/bounds.height;
    // Let the first blossom open on the note and spread out in an uneven wave.
    layer.innerHTML=repeat(cols*rows+1,i=>{
      const x=i?((i-1)%cols+.29+rand()*.42)/cols:cx;
      const y=i?(Math.floor((i-1)/cols)+.31+rand()*.38)/rows:cy;
      const kind=[0,1,2,4,0,3][i%6];
      const t=i ? .13+Math.hypot((x-cx)*cols,(y-cy)*rows)*.147+rand()*.085:0;
      return `<div style="left:${x*100}%;top:${y*100}%;--d:${t}s;transform:translate(-50%,-50%) rotate(${i*47}deg)">${svg('-64 -64 128 128',repeat(5,n=>`<g transform="rotate(${n*72})"><g class="unfold" style="--p:${.048*n}s">${use('petal'+kind)}</g></g>`)+`<g class="unfold" style="--p:.24s">${use('pollen')}</g>`)}</div>`
    });
  }

  // A single clock drives the drifting petals. Their layer sits outside the fixed
  // background so it stays visible over the envelope and around the reading area.
  function startBreeze(preference){
    const layer=document.getElementById('drift'),light=document.getElementById('aura');
    const upper=document.querySelector('.bough-top'),lower=document.querySelector('.bough-bottom');
    const rng=seed(1223);
    const petals=Array.from({length:25},(_,i)=>{
      const node=document.createElement('div');
      const size=14+rng()*17;
      node.style.width=size+'px';
      if(i%6===4)node.className='soft';
      node.innerHTML=svg('-34 -63 68 70',use('singlePetal',0,-3,1,0));
      layer.append(node);
      // Keep most of the petals at the margins, clear of the text.
      const x=i%5===4?.24+rng()*.52:i%2===0?.018+rng()*.19:.79+rng()*.192;
      return {node,size,x,y:(i*.61803+.13)%1,phase:rng()*6.28,speed:9.5+rng()*8.5,
              arc:12+rng()*31,depth:.5+rng()*.4,spin:(i%2?-1:1)*(.35+rng()*.82)};
    });
    let w=0,h=0,active=0,last=0,time=0,frame=0;
    function fit(){
      w=layer.clientWidth||innerWidth;h=layer.clientHeight||innerHeight;
      active=w<620?17:25;
      petals.forEach(({node},i)=>{node.hidden=i>=active});
    }
    function drift(now){
      frame=0;
      if(document.hidden)return;
      const quiet=preference.matches;
      const elapsed=now-last;
      if(elapsed>=(quiet?85:22)||!last){
        time+=Math.min(250,Math.max(0,elapsed))*.001;
        last=now;
        const page=Math.max(0,window.scrollY||0)/Math.max(h,1);
        const wind=quiet?0:time;
        const swing=quiet?0:Math.sin(time*.72)*1.65;
        upper.style.transform='translate3d(0,'+(-Math.min(1,page)*13)+'px,0) rotate('+(-6+swing)+'deg)';
        lower.style.transform='translate3d(0,'+(Math.min(1,page)*9)+'px,0) rotate('+(173-swing)+'deg) scale(.95)';
        light.style.opacity=(.38+.22*Math.sin(time*.66)+.23*Math.sin(page*3.6)).toFixed(3);
        for(let i=0;i<active;i++){
          const p=petals[i],a=wind*.78+p.phase;
          const u=(p.y+wind/p.speed+page*(quiet?0:.065))%1;
          const y=u*(h+90)-45;
          const x=p.x*w+Math.sin(a)*p.arc+Math.cos(a*.45)*11-p.size/2;
          const side=Math.min(x+p.size/2,w-x-p.size/2);
          const edge=Math.min(1,Math.max(0,1-side/Math.min(160,w*.25)));
          const soft=quiet ? .55+.22*Math.sin(time*.8+p.phase):1;
          const fade=(.14+.85*edge)*p.depth*soft;
          p.node.style.opacity=fade.toFixed(2);
          p.node.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0) rotate('+
            (p.phase+wind*p.spin+Math.sin(a)*.54).toFixed(3)+'rad) scaleX('+(.68+Math.sin(a*1.95)*.31).toFixed(2)+')';
        }
      }
      frame=requestAnimationFrame(drift);
    }
    function resume(){
      if(frame)cancelAnimationFrame(frame);
      last=0;fit();drift(performance.now());
    }
    addEventListener('resize',fit,{passive:true});
    addEventListener('pageshow',resume);
    document.addEventListener('visibilitychange',resume);
    resume();
  }
  return {svg,use,repeat,crest,decorate,bloom,seed,startBreeze};
})();
