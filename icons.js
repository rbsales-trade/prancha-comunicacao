// Pictogramas e vocabulário base da prancha (desenhos SVG próprios)
const K='#2b2b33', SK='#f1c7a1';
const sv=s=>`<svg viewBox="0 0 64 64" aria-hidden="true">${s}</svg>`;
const st=(w=2)=>`stroke="${K}" stroke-width="${w}"`;

function person(o={}){
  const {sh='#4dabf7',h='short',hc='#5b3a1e',beard=0,gl=0,extra='',smile=1}=o;
  let s='';
  if(h==='long') s+=`<path d="M19 25c0-9 6-14 13-14s13 5 13 14v16H19z" fill="${hc}"/>`;
  s+=`<path d="M12 62c0-13 9-21 20-21s20 8 20 21z" fill="${sh}" ${st()}/>`;
  s+=`<circle cx="32" cy="25" r="11" fill="${SK}" ${st()}/>`;
  if(h==='bun') s+=`<circle cx="32" cy="11" r="5" fill="${hc}"/>`;
  if(h!=='none') s+=`<path d="M20.5 25c0-9 5-14 11.5-14s11.5 5 11.5 14c-4-4-8-5.5-11.5-5.5S24.5 21 20.5 25z" fill="${hc}"/>`;
  if(beard) s+=`<path d="M21 26c1 9 6 13 11 13s10-4 11-13c-2 4-6 6-11 6s-9-2-11-6z" fill="${hc}"/>`;
  s+=`<circle cx="28" cy="26" r="1.6" fill="${K}"/><circle cx="36" cy="26" r="1.6" fill="${K}"/>`;
  if(smile) s+=`<path d="M28.5 31.5q3.5 2.6 7 0" stroke="${beard?SK:K}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
  if(gl) s+=`<g fill="none" ${st(1.3)}><circle cx="28" cy="26" r="3.6"/><circle cx="36" cy="26" r="3.6"/><path d="M31.6 26h.8"/></g>`;
  return s+extra;
}
function face(o={}){
  const {m='smile',b='',t=0,closed=0,col='#ffd43b',extra=''}=o;
  let s=`<circle cx="32" cy="32" r="26" fill="${col}" ${st()}/>`;
  s+= closed?`<path d="M19 29q4 4 8 0M37 29q4 4 8 0" ${st(2.5)} fill="none" stroke-linecap="round"/>`:`<circle cx="23" cy="28" r="3.2" fill="${K}"/><circle cx="41" cy="28" r="3.2" fill="${K}"/>`;
  if(b==='angry') s+=`<path d="M16 19l11 5M48 19l-11 5" ${st(3)} stroke-linecap="round"/>`;
  if(b==='worried') s+=`<path d="M17 22l9-5M47 22l-9-5" ${st(2.5)} stroke-linecap="round"/>`;
  if(b==='flat') s+=`<path d="M17 20h11M36 20h11" ${st(2.5)} stroke-linecap="round"/>`;
  const M={smile:'M20 38q12 12 24 0',sad:'M21 47q11-10 22 0',flat:'M23 44h18',calm:'M24 40q8 6 16 0',wavy:'M21 44q3.5-4 7 0t7 0t7 0'};
  if(m==='open') s+=`<ellipse cx="32" cy="45" rx="5.5" ry="7" fill="${K}"/>`;
  else if(m==='yawn') s+=`<ellipse cx="32" cy="45" rx="7" ry="5" fill="${K}"/>`;
  else s+=`<path d="${M[m]}" ${st(3)} fill="none" stroke-linecap="round"/>`;
  if(t) s+=`<path d="M21 33q-4 7 0 10q4-3 0-10z" fill="#4dabf7"/>`;
  return s+extra;
}
const HAND=`<g fill="${SK}" ${st()} stroke-linejoin="round"><rect x="19" y="10" width="6.5" height="26" rx="3.2"/><rect x="26" y="6" width="6.5" height="30" rx="3.2"/><rect x="33" y="8" width="6.5" height="28" rx="3.2"/><rect x="40" y="13" width="6" height="24" rx="3"/><path d="M19 36c-4-6-9-8-11-5 3 6 6 12 9 17"/><path d="M18 30h29v14c0 8-6 14-14 14s-15-6-15-14z"/></g>`;
const HEART=(d,f)=>`<path d="${d}" fill="${f}" ${st()} stroke-linejoin="round"/>`;
const H_BIG='M32 56C12 42 6 34 6 24a13 13 0 0 1 26-6 13 13 0 0 1 26 6c0 10-6 18-26 32z';
const H_SM='M32 40c-9-6-13-10-13-15a6.5 6.5 0 0 1 13-3 6.5 6.5 0 0 1 13 3c0 5-4 9-13 15z';
let flag='';for(let r=0;r<3;r++)for(let c=0;c<4;c++)if((r+c)%2===0)flag+=`<rect x="${17+c*9}" y="${9+r*8}" width="9" height="8" fill="${K}"/>`;
let rays='';for(let i=0;i<8;i++){const a=i*Math.PI/4,x1=32+Math.cos(a)*17,y1=32+Math.sin(a)*17,x2=32+Math.cos(a)*27,y2=32+Math.sin(a)*27;rays+=`<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}"/>`;}

const I={
 eu:person({sh:'#ffd43b',extra:`<path d="M60 50H47m4-4-4 4 4 4" stroke="#e8590c" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`}),
 pai:person({sh:'#1c7ed6',beard:1,hc:'#3b2a1a'}),
 mae:person({sh:'#e64980',h:'long',hc:'#7a4a24'}),
 irmao:person({sh:'#37b24d',hc:'#2b2b33'}),
 irma:person({sh:'#9775fa',h:'long',hc:'#2b2b33'}),
 avo_f:person({sh:'#be4bdb',h:'bun',hc:'#ced4da',gl:1}),
 avo_m:person({sh:'#495057',hc:'#dee2e6',gl:1}),
 prof:person({sh:'#f08c00',h:'bun',hc:'#5b3a1e',gl:1}),
 terap:person({sh:'#20c997',h:'long',hc:'#c0803a'}),
 amigo:person({sh:'#fa5252',hc:'#8c5a3c'}),
 medico:person({sh:'#f8f9fa',hc:'#3b2a1a',extra:`<path d="M30 46h4v4h4v4h-4v4h-4v-4h-4v-4h4z" fill="#e03131"/>`}),
 abraco:`<g transform="translate(-7 6) scale(.82)">${person({sh:'#1c7ed6'})}</g><g transform="translate(18 6) scale(.82)">${person({sh:'#e64980',h:'long',hc:'#7a4a24'})}</g><path d="M17 50q15-9 30 0" stroke="${SK}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
 wc:`<rect x="17" y="6" width="22" height="16" rx="3" fill="#e7eef5" ${st()}/><path d="M10 27h40c0 11-8 18-16 19v12H24V46c-8-1-14-8-14-19z" fill="#fff" ${st()}/><ellipse cx="30" cy="27" rx="20" ry="4.5" fill="#cfe0ee" ${st()}/>`,
 comer:`<circle cx="33" cy="36" r="17" fill="#fff" ${st()}/><circle cx="33" cy="36" r="10" fill="#f1f3f5" stroke="#adb5bd" stroke-width="1.5"/><path d="M8 10v12q0 5 3.5 5v30M11.5 10v11M15 10v12q0 5-3.5 5" ${st()} fill="none" stroke-linecap="round"/><path d="M56 8c-5 7-5 16 0 18v31" ${st(3)} fill="none" stroke-linecap="round"/>`,
 beber:`<path d="M18 14h28l-4 44H22z" fill="#e7f5ff" ${st()} stroke-linejoin="round"/><path d="M20.3 28h23.4l-2.9 28H23.2z" fill="#74c0fc"/><path d="M38 4l-5 30" stroke="#fa5252" stroke-width="3.5" stroke-linecap="round"/>`,
 doi:`<g transform="rotate(-35 32 34)"><rect x="6" y="24" width="52" height="20" rx="10" fill="#ffc078" ${st()}/><rect x="24" y="24" width="16" height="20" fill="#ffe8cc" ${st()}/><circle cx="14" cy="34" r="1.6" fill="${K}"/><circle cx="50" cy="34" r="1.6" fill="${K}"/></g><path d="M49 6l3 7M57 12l-6 3M58 22l-7-1" stroke="#e03131" stroke-width="3" stroke-linecap="round"/>`,
 ajuda:`<circle cx="32" cy="32" r="24" fill="#fff" ${st()}/><circle cx="32" cy="32" r="17.5" fill="none" stroke="#fa5252" stroke-width="13" stroke-dasharray="13.74 13.74"/><circle cx="32" cy="32" r="11" fill="#e9ecef" ${st()}/><circle cx="32" cy="32" r="24" fill="none" ${st()}/>`,
 dormir:`<rect x="6" y="36" width="52" height="12" rx="2" fill="#a5d8ff" ${st()}/><rect x="9" y="28" width="15" height="9" rx="4" fill="#fff" ${st()}/><path d="M6 24v34M58 36v22" ${st(3.5)} stroke-linecap="round"/><path d="M34 8h9l-9 9h9M48 18h7l-7 7h7" ${st(2.5)} fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
 parar:`<path d="M42 6l16 16v20L42 58H22L6 42V22L22 6z" fill="#e03131" ${st()} stroke-linejoin="round"/><rect x="16" y="28" width="32" height="8" rx="2" fill="#fff"/>`,
 pausa:`<circle cx="32" cy="32" r="26" fill="#339af0" ${st()}/><rect x="22" y="19" width="7" height="26" rx="2" fill="#fff"/><rect x="35" y="19" width="7" height="26" rx="2" fill="#fff"/>`,
 frio:`<g stroke="#1c7ed6" stroke-width="4" stroke-linecap="round" fill="none"><path d="M32 6v52M9.5 19l45 26M9.5 45l45-26"/><path d="M25 10l7 6 7-6M25 54l7-6 7 6"/></g>`,
 calor:`<g stroke="#f08c00" stroke-width="4" stroke-linecap="round">${rays}</g><circle cx="32" cy="32" r="13" fill="#fcc419" ${st()}/>`,
 sim:`<circle cx="32" cy="32" r="26" fill="#40c057" ${st()}/><path d="M19 33l9 9 17-19" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
 nao:`<circle cx="32" cy="32" r="26" fill="#e03131" ${st()}/><path d="M22 22l20 20M42 22L22 42" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
 quero:`<circle cx="32" cy="34" r="29" fill="#d3f9d8"/>${HAND}`,
 naoquero:`${HAND}<circle cx="32" cy="32" r="27" fill="none" stroke="#e03131" stroke-width="5"/><path d="M13 13l38 38" stroke="#e03131" stroke-width="5"/>`,
 mais:`<circle cx="32" cy="32" r="26" fill="#1c7ed6" ${st()}/><path d="M32 18v28M18 32h28" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
 acabou:`<rect x="17" y="9" width="36" height="24" fill="#fff" ${st()}/>${flag}<rect x="17" y="9" width="36" height="24" fill="none" ${st()}/><path d="M15 6v52" ${st(3.5)} stroke-linecap="round"/>`,
 ola:`${HAND}<path d="M52 8q5 6 0 13M57 4q7 10 0 21" stroke="#868e96" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
 adeus:`${HAND}<path d="M52 8q5 6 0 13M57 4q7 10 0 21M12 8q-5 6 0 13M7 4q-7 10 0 21" stroke="#868e96" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
 obrigado:`<path d="M6 10h52v34H26l-12 12V44H6z" fill="#fff0f6" ${st()} stroke-linejoin="round"/>${HEART('M32 38c-9-6-13-10-13-15a6.5 6.5 0 0 1 13-3 6.5 6.5 0 0 1 13 3c0 5-4 9-13 15z','#f03e3e')}`,
 gosto:HEART(H_BIG,'#f03e3e'),
 naogosto:HEART(H_BIG,'#ced4da')+`<path d="M32 18l-5 10 8 6-6 11" stroke="#fff" stroke-width="3.5" fill="none" stroke-linejoin="round"/>`,
 sinto:person({sh:'#74c0fc',extra:HEART('M32 58c-5-3.5-7-5.5-7-8.3a3.6 3.6 0 0 1 7-1.6 3.6 3.6 0 0 1 7 1.6c0 2.8-2 4.8-7 8.3z','#f03e3e')}),
 espera:`<path d="M16 6h32M16 58h32" ${st(4)} stroke-linecap="round"/><path d="M20 8h24c0 13-9 16-9 24s9 11 9 24H20c0-13 9-16 9-24S20 21 20 8z" fill="#e7f5ff" ${st()}/><path d="M25 15h14c-2 6-7 8-7 11 0-3-5-5-7-11zM23 54c2-8 9-10 9-13 0 3 7 5 9 13z" fill="#fcc419"/>`,
 onde:`<path d="M32 60S12 37 12 24a20 20 0 0 1 40 0c0 13-20 36-20 36z" fill="#fa5252" ${st()}/><text x="32" y="33" text-anchor="middle" font-size="24" font-weight="700" fill="#fff" font-family="sans-serif">?</text>`,
 quem:`<path d="M12 62c0-13 9-21 20-21s20 8 20 21z" fill="#adb5bd" ${st()}/><circle cx="32" cy="23" r="13" fill="#adb5bd" ${st()}/><text x="32" y="32" text-anchor="middle" font-size="24" font-weight="700" fill="#fff" font-family="sans-serif">?</text>`,
 feliz:face(),
 triste:face({m:'sad',b:'worried',t:1,col:'#a5d8ff'}),
 zangado:face({m:'flat',b:'angry',col:'#ff8787'}),
 assustado:face({m:'open',b:'worried',col:'#e5dbff'}),
 cansado:face({m:'yawn',closed:1,col:'#ffe8cc',extra:`<path d="M48 6h7l-7 7h7" ${st(2.2)} fill="none" stroke-linecap="round" stroke-linejoin="round"/>`}),
 doente:face({m:'wavy',b:'flat',col:'#c3fae8',extra:`<g transform="rotate(-25 46 46)"><rect x="36" y="43" width="24" height="6" rx="3" fill="#fff" ${st(1.6)}/><circle cx="38.5" cy="46" r="2.5" fill="#e03131"/></g>`}),
 calmo:face({m:'calm',closed:1,col:'#d3f9d8'}),
 aborrecido:face({m:'flat',b:'flat',col:'#e9ecef'}),
 agua:`<path d="M32 6c10 14 18 24 18 34a18 18 0 0 1-36 0c0-10 8-20 18-34z" fill="#4dabf7" ${st()}/><path d="M24 40a8 8 0 0 0 8 8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`,
 leite:`<path d="M18 22l6-12h16l6 12v36H18z" fill="#fff" ${st()} stroke-linejoin="round"/><path d="M18 22h28" ${st()}/><rect x="19" y="32" width="26" height="14" fill="#74c0fc"/>`,
 sumo:`<path d="M14 18h28l-4 40H18z" fill="#fff4e6" ${st()} stroke-linejoin="round"/><path d="M16.2 28h23.6l-3.1 28H19.3z" fill="#ff922b"/><circle cx="46" cy="16" r="10" fill="#ffa94d" ${st()}/><path d="M46 7v18M37 16h18M40 10l12 12M52 10L40 22" stroke="#fff3bf" stroke-width="1.4"/>`,
 pao:`<path d="M8 40c0-14 10-22 24-22s24 8 24 22v12H8z" fill="#e8a86b" ${st()}/><path d="M22 26l-4 10M32 24v11M42 26l4 10" stroke="#a0612a" stroke-width="2.5" stroke-linecap="round"/>`,
 fruta:`<path d="M32 18c-6-6-24-4-24 14 0 16 12 26 18 26 3 0 4-2 6-2s3 2 6 2c6 0 18-10 18-26 0-18-18-20-24-14z" fill="#fa5252" ${st()}/><path d="M32 18c0-6 2-10 6-12" stroke="#5c3d1e" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M35 12c6-4 12-2 14 2-6 3-10 2-14-2z" fill="#51cf66" ${st(1.5)}/>`,
 bolacha:`<circle cx="32" cy="32" r="24" fill="#d9a066" ${st()}/>`+[[22,22],[38,20],[44,34],[28,36],[34,46],[18,40]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#5c3d1e"/>`).join(''),
 iogurte:`<path d="M16 20h32l-4 38H20z" fill="#fff" ${st()} stroke-linejoin="round"/><rect x="13" y="14" width="38" height="7" rx="2" fill="#ff8fab" ${st()}/><circle cx="32" cy="38" r="8" fill="#ffc9d6"/>`,
 sopa:`<path d="M22 22c-3-4 3-6 0-12M32 22c-3-4 3-6 0-12M42 22c-3-4 3-6 0-12" stroke="#adb5bd" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M6 30h52c0 14-12 24-26 24S6 44 6 30z" fill="#ffd8a8" ${st()}/><ellipse cx="32" cy="30" rx="26" ry="5" fill="#f08c00" ${st()}/>`,
 massa:`<ellipse cx="32" cy="42" rx="27" ry="12" fill="#fff" ${st()}/><path d="M14 40q4-8 8 0t8 0t8 0t8 0t8 0M18 34q4-8 8 0t8 0t8 0t8 0" stroke="#fcc419" stroke-width="3" fill="none"/>`,
 gelado:`<path d="M20 30l12 30 12-30z" fill="#e8a86b" ${st()} stroke-linejoin="round"/><circle cx="25" cy="25" r="10" fill="#ff8fab" ${st()}/><circle cx="39" cy="25" r="10" fill="#fff3bf" ${st()}/><circle cx="32" cy="14" r="9" fill="#8c5a3c" ${st()}/>`,
 cao:`<ellipse cx="13" cy="30" rx="8" ry="16" fill="#8c5a3c" ${st()} transform="rotate(18 13 30)"/><ellipse cx="51" cy="30" rx="8" ry="16" fill="#8c5a3c" ${st()} transform="rotate(-18 51 30)"/><circle cx="32" cy="33" r="20" fill="#d9a066" ${st()}/><ellipse cx="32" cy="43" rx="10" ry="8" fill="#f3d9b1"/><ellipse cx="32" cy="39" rx="4.5" ry="3.2" fill="${K}"/><path d="M32 42v4" ${st()}/><circle cx="25" cy="29" r="2.6" fill="${K}"/><circle cx="39" cy="29" r="2.6" fill="${K}"/>`,
 gato:`<path d="M12 32L13 7l15 12h8l15-12 1 25" fill="#adb5bd" ${st()} stroke-linejoin="round"/><circle cx="32" cy="37" r="20" fill="#adb5bd" ${st()}/><ellipse cx="24.5" cy="34" rx="3" ry="4" fill="#51cf66" ${st(1.2)}/><ellipse cx="39.5" cy="34" rx="3" ry="4" fill="#51cf66" ${st(1.2)}/><path d="M29 41h6l-3 3z" fill="#f783ac"/><path d="M8 40l14 2M8 46l14-1M56 40l-14 2M56 46l-14-1" ${st(1.3)}/>`,
 passaro:`<path d="M26 52v7M34 52v7" stroke="#f76707" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="30" cy="38" rx="20" ry="15" fill="#ffd43b" ${st()}/><path d="M14 36q10-5 18 5-10 4-18-5z" fill="#fab005" ${st(1.5)}/><circle cx="44" cy="23" r="11" fill="#ffd43b" ${st()}/><path d="M54 21l9 4-9 3z" fill="#f76707" ${st(1.5)} stroke-linejoin="round"/><circle cx="47" cy="21" r="2.2" fill="${K}"/>`,
 peixe:`<path d="M44 32L61 17v30z" fill="#ff922b" ${st()} stroke-linejoin="round"/><ellipse cx="27" cy="32" rx="22" ry="15" fill="#ffa94d" ${st()}/><circle cx="15" cy="28" r="2.6" fill="${K}"/><path d="M27 21q7 11 0 22M35 22q6 10 0 20" stroke="#e8590c" stroke-width="2" fill="none"/>`,
 coelho:`<ellipse cx="23" cy="16" rx="6" ry="15" fill="#f1f3f5" ${st()}/><ellipse cx="41" cy="16" rx="6" ry="15" fill="#f1f3f5" ${st()}/><ellipse cx="23" cy="17" rx="2.5" ry="10" fill="#ffc9d6"/><ellipse cx="41" cy="17" rx="2.5" ry="10" fill="#ffc9d6"/><circle cx="32" cy="41" r="18" fill="#f1f3f5" ${st()}/><circle cx="25" cy="37" r="2.5" fill="${K}"/><circle cx="39" cy="37" r="2.5" fill="${K}"/><path d="M29 43h6l-3 3z" fill="#f783ac"/><rect x="29" y="47" width="6" height="6" fill="#fff" ${st(1.2)}/>`,
 vaca:`<ellipse cx="10" cy="24" rx="8" ry="4.5" fill="#fff" ${st()} transform="rotate(20 10 24)"/><ellipse cx="54" cy="24" rx="8" ry="4.5" fill="#fff" ${st()} transform="rotate(-20 54 24)"/><path d="M20 14q-6-4-4-11M44 14q6-4 4-11" stroke="#e9d8a6" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="15" y="10" width="34" height="42" rx="16" fill="#fff" ${st()}/><path d="M17 22q6-8 13-2-2 9-9 9-4-2-4-7z" fill="${K}"/><ellipse cx="32" cy="46" rx="17" ry="11" fill="#ffc9d6" ${st()}/><ellipse cx="26" cy="46" rx="2.5" ry="3.2" fill="${K}"/><ellipse cx="38" cy="46" rx="2.5" ry="3.2" fill="${K}"/><circle cx="25" cy="30" r="2.5" fill="${K}"/><circle cx="40" cy="30" r="2.5" fill="${K}"/>`,
 porco:`<path d="M12 22L14 6l14 10zM52 22L50 6 36 16z" fill="#f783ac" ${st()} stroke-linejoin="round"/><circle cx="32" cy="34" r="22" fill="#fcc2d7" ${st()}/><ellipse cx="32" cy="41" rx="10" ry="7" fill="#f783ac" ${st()}/><ellipse cx="28.5" cy="41" rx="2" ry="3" fill="${K}"/><ellipse cx="35.5" cy="41" rx="2" ry="3" fill="${K}"/><circle cx="24" cy="29" r="2.5" fill="${K}"/><circle cx="40" cy="29" r="2.5" fill="${K}"/>`,
 galinha:`<path d="M28 54v7M36 54v7" stroke="#f76707" stroke-width="2.5" stroke-linecap="round"/><path d="M10 30q-4-12 6-14 2 8 0 14z" fill="#fff" ${st()}/><ellipse cx="30" cy="40" rx="20" ry="15" fill="#fff" ${st()}/><path d="M38 14q2-7 6-4 3-5 6 0 4-1 3 5z" fill="#e03131"/><circle cx="44" cy="23" r="10" fill="#fff" ${st()}/><path d="M53 22l8 3-8 3z" fill="#fcc419" ${st(1.4)} stroke-linejoin="round"/><path d="M50 29q2 7-3 5z" fill="#e03131"/><circle cx="46" cy="21" r="2" fill="${K}"/>`,
 brincar:`<circle cx="32" cy="32" r="24" fill="#4dabf7"/><path d="M8 32h48" stroke="#fff" stroke-width="6"/><path d="M32 8c-11 8-11 40 0 48" stroke="#ffd43b" stroke-width="6" fill="none"/><path d="M32 8c11 8 11 40 0 48" stroke="#fa5252" stroke-width="6" fill="none"/><circle cx="32" cy="32" r="24" fill="none" ${st()}/>`,
 musica:`<path d="M12 40v-8a20 20 0 0 1 40 0v8" ${st(5)} fill="none"/><rect x="7" y="36" width="13" height="20" rx="5" fill="#f783ac" ${st()}/><rect x="44" y="36" width="13" height="20" rx="5" fill="#f783ac" ${st()}/>`,
 tv:`<rect x="6" y="12" width="52" height="34" rx="4" fill="#343a40" ${st()}/><rect x="10" y="16" width="44" height="26" rx="2" fill="#74c0fc"/><path d="M26 22l-6-12M38 22l6-12M22 56h20M32 46v10" ${st(3)} stroke-linecap="round"/>`,
 tablet:`<rect x="12" y="6" width="40" height="52" rx="6" fill="#343a40" ${st()}/><rect x="16" y="11" width="32" height="40" rx="2" fill="#e7f5ff"/><path d="M28 24v14l11-7z" fill="#e8590c"/><circle cx="32" cy="54.5" r="1.8" fill="#adb5bd"/>`,
 passear:`<rect x="0" y="44" width="64" height="20" fill="#8ce99a"/><path d="M28 64l5-20h4l9 20z" fill="#e9d8a6"/><rect x="12" y="28" width="5" height="18" fill="#8c5a3c"/><circle cx="14.5" cy="22" r="11" fill="#40c057" ${st()}/><circle cx="50" cy="13" r="7" fill="#fcc419"/>`,
 baloico:`<path d="M10 58L18 8h28l8 50" stroke="#e03131" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M26 8v34M38 8v34" ${st()}/><rect x="22" y="42" width="20" height="5" rx="2" fill="#1c7ed6" ${st(1.5)}/>`,
 carro:`<path d="M6 42l6-14q2-4 6-4h28q4 0 6 4l6 14v10H6z" fill="#fa5252" ${st()} stroke-linejoin="round"/><path d="M15 36l4-8h26l4 8z" fill="#d0ebff"/><circle cx="18" cy="52" r="6" fill="${K}"/><circle cx="46" cy="52" r="6" fill="${K}"/>`,
 banho:`<path d="M12 60V16q0-8 8-8h12q8 0 8 8v3" stroke="#868e96" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M28 19h24l-4 7H32z" fill="#adb5bd" ${st()} stroke-linejoin="round"/><g stroke="#339af0" stroke-width="3" stroke-linecap="round"><path d="M33 32l-2 6M40 32v7M47 32l2 6M35 44l-2 6M45 44l2 6M40 46v7"/></g>`,
 escola:`<path d="M6 28L32 10l26 18z" fill="#e03131" ${st()} stroke-linejoin="round"/><rect x="11" y="28" width="42" height="28" fill="#ffe8cc" ${st()}/><rect x="28" y="40" width="8" height="16" fill="#8c5a3c"/><rect x="16" y="33" width="8" height="7" fill="#a5d8ff" ${st(1.2)}/><rect x="40" y="33" width="8" height="7" fill="#a5d8ff" ${st(1.2)}/><circle cx="32" cy="21" r="3.5" fill="#fff" ${st(1.2)}/>`,
 casa:`<rect x="12" y="30" width="40" height="26" fill="#fff4e6" ${st()}/><path d="M6 32L32 8l26 24z" fill="#ff922b" ${st()} stroke-linejoin="round"/><rect x="28" y="40" width="9" height="16" fill="#8c5a3c"/><rect x="16" y="36" width="8" height="8" fill="#a5d8ff" ${st(1.2)}/>`,
 desenhar:`<g transform="rotate(40 32 32)"><rect x="24" y="2" width="16" height="44" fill="#fcc419" ${st()}/><path d="M24 46h16l-8 14z" fill="#f3d9b1" ${st()} stroke-linejoin="round"/><path d="M29.4 55.5L32 60l2.6-4.5z" fill="${K}"/><rect x="24" y="2" width="16" height="7" fill="#ff8fab" ${st()}/></g>`
};

// Separador "Exame": preparar uma ida ao hospital para um EEG
const girl=(o={})=>person({sh:'#20c997',h:'long',hc:'#7a4a24',...o});
I.hospital=`<rect x="9" y="16" width="46" height="42" fill="#fff" ${st()}/><rect x="22" y="6" width="20" height="20" rx="3" fill="#e03131" ${st()}/><path d="M32 10v12M26 16h12" stroke="#fff" stroke-width="4"/><g fill="#a5d8ff" ${st(1.2)}><rect x="14" y="31" width="8" height="8"/><rect x="42" y="31" width="8" height="8"/><rect x="14" y="44" width="8" height="8"/><rect x="42" y="44" width="8" height="8"/></g><rect x="26" y="40" width="12" height="18" fill="#74c0fc" ${st(1.5)}/><path d="M32 40v18" ${st(1.2)}/>`;
I.deitar=`<path d="M5 26v32M59 40v18" ${st(3.5)} stroke-linecap="round"/><rect x="5" y="44" width="54" height="9" rx="2" fill="#e9ecef" ${st()}/><rect x="7" y="34" width="17" height="10" rx="4" fill="#fff" ${st()}/><circle cx="19" cy="29" r="8" fill="${SK}" ${st()}/><path d="M11 30c-1-7 3-10 9-10 3 0 5 1 6 3-6 0-9 2-10 9z" fill="#7a4a24"/><circle cx="21" cy="28" r="1.3" fill="${K}"/><path d="M27 44c0-8 5-11 12-11h8c7 0 11 4 11 11z" fill="#20c997" ${st()}/>`;
I.touca=girl({extra:`<path d="M20 25c-1-11 5-16 12-16s13 5 12 16c-7-4-17-4-24 0z" fill="#4dabf7" ${st()}/><g fill="#fff" ${st(1)}><circle cx="25" cy="18" r="2"/><circle cx="32" cy="14" r="2"/><circle cx="39" cy="18" r="2"/><circle cx="32" cy="20" r="2"/></g>`});
I.fios=girl({extra:`<g fill="none" stroke-width="2" stroke-linecap="round"><path d="M24 17C20 6 40 2 56 12" stroke="#e03131"/><path d="M31 13C36 6 46 8 56 18" stroke="#1c7ed6"/><path d="M39 16C44 14 50 18 56 24" stroke="#f08c00"/></g><g fill="#fff" ${st(1.2)}><circle cx="24" cy="17" r="2.4"/><circle cx="31" cy="13" r="2.4"/><circle cx="39" cy="16" r="2.4"/></g><rect x="54" y="8" width="8" height="20" rx="2" fill="#adb5bd" ${st(1.5)}/>`});
I.gel=`<path d="M20 22h24l3 32a4 4 0 0 1-4 4H21a4 4 0 0 1-4-4z" fill="#a5d8ff" ${st()} stroke-linejoin="round"/><rect x="24" y="12" width="16" height="10" rx="2" fill="#1c7ed6" ${st()}/><path d="M29 12l3-8 3 8z" fill="#1c7ed6" ${st()} stroke-linejoin="round"/><path d="M32 30c4 6 7 9 7 13a7 7 0 0 1-14 0c0-4 3-7 7-13z" fill="#fff" ${st(1.5)}/>`;
I.naodoi=`${face({col:'#d3f9d8'})}<circle cx="50" cy="50" r="12" fill="#40c057" ${st()}/><path d="M44 50l4 4 8-8" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
I.quieto=`${girl()}<path d="M6 16v34M58 16v34" stroke="#1c7ed6" stroke-width="5" stroke-linecap="round"/>`;
I.olhos=face({m:'calm',closed:1,col:SK});

// k: p pessoas, a ações, s sentimentos, c coisas, o conversa, n não/parar
const C=(id,t,k,say)=>({id,t,k,say});
const CORE=[C('sim','Sim','o'),C('nao','Não','n'),C('quero','Eu quero','a'),C('naoquero','Não quero','n'),C('mais','Mais','s'),C('acabou','Acabou','s')];
const TABS=[
 {id:'essencial',t:'Essencial',k:'a',cards:[C('wc','Casa de banho','c','casa de banho'),C('comer','Comer','a'),C('beber','Beber','a'),C('doi','Dói','s'),C('ajuda','Ajuda','a'),C('dormir','Dormir','a'),C('parar','Parar','n'),C('pausa','Pausa','a'),C('frio','Frio','s'),C('calor','Calor','s'),C('abraco','Abraço','o'),C('espera','Espera','o')]},
 {id:'pessoas',t:'Pessoas',k:'p',cards:[C('eu','Eu','p'),C('mae','Mãe','p'),C('pai','Pai','p'),C('irmao','Irmão','p'),C('irma','Irmã','p'),C('avo_f','Avó','p'),C('avo_m','Avô','p'),C('prof','Professora','p'),C('terap','Terapeuta','p'),C('amigo','Amigo','p'),C('medico','Médico','p')]},
 {id:'sentimentos',t:'Sentimentos',k:'s',cards:[C('sinto','Eu sinto','a'),C('feliz','Feliz','s'),C('triste','Triste','s'),C('zangado','Zangado','s'),C('assustado','Com medo','s'),C('cansado','Cansado','s'),C('doente','Doente','s'),C('calmo','Calmo','s'),C('aborrecido','Aborrecido','s')]},
 {id:'comida',t:'Comida',k:'c',cards:[C('agua','Água','c'),C('leite','Leite','c'),C('sumo','Sumo','c'),C('pao','Pão','c'),C('fruta','Fruta','c'),C('bolacha','Bolacha','c'),C('iogurte','Iogurte','c'),C('sopa','Sopa','c'),C('massa','Massa','c'),C('gelado','Gelado','c')]},
 {id:'animais',t:'Animais',k:'c',cards:[C('cao','Cão','c'),C('gato','Gato','c'),C('passaro','Pássaro','c'),C('peixe','Peixe','c'),C('coelho','Coelho','c'),C('vaca','Vaca','c'),C('porco','Porco','c'),C('galinha','Galinha','c')]},
 {id:'atividades',t:'Atividades',k:'a',cards:[C('brincar','Brincar','a'),C('musica','Música','c'),C('tv','Televisão','c'),C('tablet','Tablet','c'),C('desenhar','Desenhar','a'),C('passear','Passear','a'),C('baloico','Baloiço','c'),C('carro','Carro','c'),C('banho','Banho','a'),C('escola','Escola','c'),C('casa','Casa','c')]},
 {id:'conversa',t:'Conversa',k:'o',cards:[C('ola','Olá','o'),C('adeus','Adeus','o'),C('obrigado','Obrigado','o'),C('gosto','Gosto','s'),C('naogosto','Não gosto','n'),C('onde','Onde?','o'),C('quem','Quem?','o'),C('espera2','Espera','o')]},
 {id:'exame',t:'Exame',k:'c',cards:[C('hospital','Hospital','c'),C('medico','Médico','p'),C('deitar','Deitar','a'),C('gel','Gel no cabelo','c'),C('touca','Touca','c'),C('fios','Fios na cabeça','c'),C('naodoi','Não dói','s'),C('quieto','Ficar quieta','a'),C('olhos','Fechar os olhos','a'),C('dormir','Dormir','a'),C('abraco','Abraço','o'),C('ircasa','Ir para casa','a')]}
];
I.espera2=I.espera;I.ircasa=I.casa;
const ALL={};for(const c of CORE)ALL[c.id]=c;for(const t of TABS)for(const c of t.cards)ALL[c.id]??=c;
