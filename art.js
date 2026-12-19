const Art=(()=>{
  const {svg,use,repeat,seed}=Garden;
  const blooms=[
    [193,80,127,'double1',-9],[95,161,126,'flower2',19],[294,149,124,'double4',-21],
    [169,218,125,'double0',14],[259,246,106,'flower3',-6]
  ];
  const bow=`<g stroke="#a44060" stroke-width="1.4" fill="#ed8da4">
    <path d="M0 0Q-47 38-80 69L-50 66L-47 84Q-36 52 6 5Z"/>
    <path d="M-3 0Q17 50 58 71L49 49L79 44Q30 33 9-4Z"/>
    <path d="M1-5Q-68-69-86-23Q-97 21 0 6Q75 32 79-5Q84-54 1-5Z"/>
    <path fill="#b8496d" d="M-5 3Q-95-26-74-4Q-63 8-5 3M6 4Q69-13 69 2Q63 18 6 4"/>
    <rect x="-12" y="-12" rx="7" width="24" height="24" fill="#ffb2bb"/>
  </g>`;
  function bouquet(){
    const fronds=[[211,190,1.62,-43],[168,187,1.34,-68],[188,199,1.45,14],[212,220,1.15,38],[196,233,1.40,-8],[120,208,1.31,71],[239,224,1.22,75],[92,165,1.35,-51],[320,190,1.5,37],[155,120,1.35,-33],[220,130,1.5,19],[238,192,1.75,2],[121,238,1.6,-66],[201,302,1.82,-73],[282,233,1.85,59],[65,196,.85,-45],[275,256,1.5,94],[129,262,1.65,-94],[137,235,1.25,-13],[261,130,1.6,39],[105,142,1.56,-12],[179,80,1.08,-65],[221,80,1.05,51],[196,126,1.33,141],[74,221,1.02,-105],[298,185,1.25,104]];
    return svg('0 0 390 468',`
      <defs><linearGradient id="wrap"><stop stop-color="#d4a288"/><stop offset=".35" stop-color="#fce4cc"/><stop offset=".65" stop-color="#ffe7d6"/><stop offset="1" stop-color="#cea088"/></linearGradient></defs>
      <path d="M169 367L24 177L77 88L173 144L267 69L369 207L223 367Z" fill="url(#wrap)"/>
      ${blooms.map(([x,y],i)=>`<path d="M${x} ${y}Q${x} 254 ${201-i*3} 357L${162+i*16} 442" stroke="#809172" stroke-width="6" fill="none"/>`).join('')}
      ${fronds.map(([x,y,s,r])=>use('foliage1',x,y,s,r)).join('')}
      ${[[217,202,.84,-71],[154,166,.6,32],[72,145,.81,-52],[260,98,.83,-39],[118,182,.96,-101],[269,227,1.15,35],[65,191,.78,-109],[114,226,1.1,213],[246,291,.89,78],[220,155,.97,8],[183,99,.84,222]].map(([x,y,s,r])=>use('sprig',x,y,s,r)).join('')}
      <path d="M19 227L85 307L168 361L145 423L213 449L247 410L222 356L355 233L226 271L185 305L109 257Z" fill="#f2ceb9"/>
      <path d="M32 211L192 300L336 208L281 304L217 357L244 428L189 451L142 417L174 357L90 307Z" fill="url(#wrap)"/>
      <path d="M39 219L218 355L244 428L207 441L175 352L95 297Z" fill="#fff1dd"/>
      <path d="M330 220L173 355L145 416L198 446L224 352Z" fill="url(#wrap)"/>
      <path d="M181 345L303 249L208 343L193 418Z" fill="#e2b299" opacity=".8"/>
      <g transform="translate(196 350) rotate(-7) scale(.95)">${bow}</g>`);
  }
  const berry=`<g id="berry">
    <path d="M0 4C-7 3-19-19-15-27C-10-41 11-40 15-27C19-18 8 3 0 4" fill="url(#jam)"/>
    <path d="M0-32Q-15-29-19-37L-5-36L-9-45L1-37L9-44L6-35L20-37Q12-30 0-32" fill="#89956d"/>
    <path stroke="#ffe99c" stroke-linecap="round" stroke-width="1.8" d="M-7-23v1M3-26v1M-2-17v1M9-19v1M-6-11v1M3-9v1"/>
  </g>`;
  function cake(){
    return svg('0 0 320 281',`<defs>
      <linearGradient id="icing"><stop stop-color="#e9a6aa"/><stop offset=".36" stop-color="#fff2de"/><stop offset=".7" stop-color="#ffddcf"/><stop offset="1" stop-color="#d38d99"/></linearGradient>
      <linearGradient id="sponge"><stop stop-color="#c66483"/><stop offset=".42" stop-color="#ffb5bf"/><stop offset=".8" stop-color="#ec97a7"/><stop offset="1" stop-color="#ac4e6f"/></linearGradient>
      <radialGradient id="shine"><stop stop-color="#ffcf73" stop-opacity=".72"/><stop offset="1" stop-color="#ff8257" stop-opacity="0"/></radialGradient>
      <radialGradient id="jam" cx=".3" cy=".25" r=".75"><stop stop-color="#ff9491"/><stop offset=".53" stop-color="#ec5264"/><stop offset="1" stop-color="#9f214e"/></radialGradient>
      ${berry}</defs>
      <ellipse cx="160" cy="234" rx="144" ry="36" fill="#310519" opacity=".46"/>
      <ellipse cx="160" cy="222" rx="151" ry="38" fill="#c28c82"/>
      <ellipse cx="160" cy="217" rx="151" ry="37" fill="#ffead9" stroke="#dbb887" stroke-width="2"/>
      <path d="M45 129V210C45 255 275 255 275 210V129Z" fill="url(#sponge)"/>
      <path d="M45 176C45 224 275 224 275 176V189C275 237 45 237 45 189Z" fill="url(#icing)"/>
      <path d="M43 128V163Q51 183 60 162T80 176T99 179T120 184T143 177T169 185T192 175T215 168T235 173T256 162T277 162V128Z" fill="url(#icing)"/>
      <ellipse cx="160" cy="126" rx="117" ry="34" fill="#fff1de"/>
      ${repeat(15,i=>use('flower2',46+i*16.3,211+32*Math.sin(i*Math.PI/14),.165,i*23,.79))}
      ${repeat(14,i=>use('double2',160+99*Math.cos(i*Math.PI/7),126+26*Math.sin(i*Math.PI/7),.28,i*75,.78))}
      ${[[72,122,-24],[117,111,-13],[205,109,11],[245,122,24],[101,144,-10],[223,141,9]].map(([x,y,a])=>use('berry',x,y,.87,a)).join('')}
      <rect x="152" y="71" width="16" height="64" fill="#fff7db" rx="3"/>
      ${repeat(4,i=>`<path d="M152 ${86+14*i}l16-11v7l-16 11Z" fill="#f38ca4"/>`)}
      <path d="M160 74V61" stroke="#5e3436" stroke-width="2.4"/>
      <g id="fire">
        <circle cx="160" cy="43" r="67" fill="url(#shine)"/>
        <path d="M160 65C129 56 161 34 161 12C177 42 181 59 160 65" fill="#ffb15f"/>
        <path d="M160 65Q145 56 162 33Q168 60 160 65" fill="#fff8c7"/>
      </g>
      <path id="smoke" d="M160 61C139 44 185 42 153 13" fill="none" stroke="#ffe7cf" stroke-width="3" stroke-linecap="round"/>
      ${use('flower0',160,151,.445,-20,.78)}
    `);
  }
  function jar(){
    const rand=seed(1612);
    return svg('0 0 320 354',`
      <defs>
        <linearGradient id="bottle"><stop stop-color="#ffebe7" stop-opacity=".5"/><stop offset=".19" stop-color="#fff" stop-opacity=".08"/><stop offset=".73" stop-color="#ffdfbf" stop-opacity=".05"/><stop offset="1" stop-color="#ffebec" stop-opacity=".36"/></linearGradient>
        <linearGradient id="cork"><stop stop-color="#a26c4e"/><stop offset=".47" stop-color="#edc297"/><stop offset="1" stop-color="#a56549"/></linearGradient>
      </defs>
      <ellipse cx="160" cy="324" rx="129" ry="21" fill="#2b0819" opacity=".54"/>
      <path d="M69 39L65 8Q160-4 255 8L251 39Z" fill="url(#cork)"/>
      <rect x="58" y="32" width="204" height="26" rx="10" fill="url(#bottle)" stroke="#ffe3d6" stroke-width="2.2"/>
      <path d="M74 58C76 92 39 80 39 130V289Q39 320 71 324Q160 338 249 324Q281 320 281 289V130C281 80 244 92 246 58Z" fill="url(#bottle)" stroke="#ffe7d9" stroke-width="2.8"/>
      ${repeat(18,i=>`<g transform="translate(${87+i%3*72+rand()*9} ${288-Math.floor(i/3)*26+rand()*9}) rotate(${-39+rand()*74})"><rect x="-32" y="-22" width="64" height="44" rx="4" fill="${['#f6d295','#f299aa','#e5aec9','#ffead2'][i%4]}" stroke="#ca7e8e"/><path d="M-31-19L0 1L31-19" fill="#fff2e5" opacity=".36"/><path d="M0 7C-17-4-5-10 0-4C5-10 17-4 0 7" fill="#af4368"/></g>`)}
      <path d="M62 266V140Q62 118 78 111M258 156V276" fill="none" stroke="white" stroke-width="8" opacity=".38" stroke-linecap="round"/>
      <path d="M71 64Q160 74 248 61" fill="none" stroke="#e68ca3" stroke-width="10"/>
      <g transform="translate(163 69) rotate(4) scale(.93)">${bow}</g>
      ${use('flower0',162,65,.55)}
      ${use('sprig',27,310,1.2,-43)}${use('flower0',43,302,.61,-17)}${use('flower2',84,322,.42,10)}
      ${use('flower1',262,301,.55,19)}${use('flower2',239,321,.28)}
    `);
  }
  return {blooms,bouquet,cake,jar};
})();
