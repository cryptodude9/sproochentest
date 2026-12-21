// Simple flat illustrations for picture description. Each returns an SVG string (viewBox 360x240).
{
const P=(x,y,c,s=1,o={})=>{ // person: x,y = feet centre
  const h=o.kid?0.7:1, k=s*h, skin=o.skin||'#f1c7a3', hair=o.hair||'#4a3020';
  const arm=o.arm==='up'?`<path d="M${x+12*k} ${y-58*k} l14 -18" stroke="${c}" stroke-width="${7*k}" stroke-linecap="round"/>`:o.arm==='out'?`<path d="M${x+12*k} ${y-56*k} l18 4" stroke="${c}" stroke-width="${7*k}" stroke-linecap="round"/>`:'';
  const legs=o.sit?`<rect x="${x-12*k}" y="${y-30*k}" width="${30*k}" height="${10*k}" rx="4" fill="#2d3e50"/>`:`<rect x="${x-10*k}" y="${y-34*k}" width="${8*k}" height="${34*k}" rx="3" fill="#2d3e50"/><rect x="${x+2*k}" y="${y-34*k}" width="${8*k}" height="${34*k}" rx="3" fill="#2d3e50"/>`;
  return `<g>${legs}<rect x="${x-14*k}" y="${y-(o.sit?62:72)*k}" width="${28*k}" height="${40*k}" rx="${10*k}" fill="${c}"/>${arm}<circle cx="${x}" cy="${y-(o.sit?72:82)*k}" r="${11*k}" fill="${skin}"/><path d="M${x-11*k} ${y-(o.sit?74:84)*k} a${11*k} ${11*k} 0 0 1 ${22*k} 0z" fill="${hair}"/></g>`};
const tree=(x,y,s=1)=>`<rect x="${x-4*s}" y="${y-40*s}" width="${8*s}" height="${40*s}" fill="#7a5230"/><circle cx="${x}" cy="${y-52*s}" r="${24*s}" fill="#2f9e5b"/><circle cx="${x-14*s}" cy="${y-42*s}" r="${14*s}" fill="#37ad66"/>`;
const sky=(c='#bfe8f7')=>`<rect width="360" height="240" fill="${c}"/>`;
const sun=`<circle cx="320" cy="34" r="18" fill="#ffd23f"/>`;
const clock=(x,y,r=14,h=9)=>{const a=(h%12)/12*Math.PI*2;return `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#10222e" stroke-width="3"/><path d="M${x} ${y}v${-r*0.75}M${x} ${y}l${Math.sin(a)*r*0.5} ${-Math.cos(a)*r*0.5}" stroke="#10222e" stroke-width="2.5" stroke-linecap="round"/>`};
const cat=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="18" ry="9" fill="#f08a24"/><circle cx="${x+16}" cy="${y-6}" r="8" fill="#f08a24"/><path d="M${x+11} ${y-12}l2 -7 4 5zM${x+18} ${y-13}l4 -6 2 7z" fill="#f08a24"/><path d="M${x-18} ${y}q-10 -2 -8 -12" stroke="#f08a24" stroke-width="4" fill="none"/>`;
window.SCENES={
maart:()=>`<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg">${sky()}${sun}<rect y="180" width="360" height="60" fill="#d8c8a8"/>
<rect x="20" y="70" width="70" height="90" fill="#e9d8b6"/><rect x="30" y="85" width="18" height="22" fill="#9ed3ea"/><rect x="60" y="85" width="18" height="22" fill="#9ed3ea"/><rect x="40" y="125" width="18" height="35" fill="#7a5230"/>
${P(160,150,'#2f6fb0',1,{arm:'out'})}
<path d="M100 100h170l-10 -26h-150z" fill="#ef3340"/><path d="M120 74l-5 26M145 74l-3 26M170 74v26M195 74l3 26M220 74l5 26M245 74l8 26" stroke="#fff" stroke-width="8"/>
<rect x="104" y="100" width="6" height="80" fill="#7a5230"/><rect x="260" y="100" width="6" height="80" fill="#7a5230"/>
<rect x="100" y="140" width="170" height="40" fill="#a8743f"/><rect x="108" y="128" width="40" height="16" rx="4" fill="#8b5a2b"/><g fill="#e23b2e"><circle cx="116" cy="128" r="6"/><circle cx="128" cy="126" r="6"/><circle cx="140" cy="128" r="6"/></g>
<rect x="160" y="128" width="40" height="16" rx="4" fill="#8b5a2b"/><g fill="#7cc142"><circle cx="168" cy="126" r="6"/><circle cx="180" cy="125" r="6"/><circle cx="192" cy="127" r="6"/></g>
<rect x="212" y="128" width="44" height="16" rx="4" fill="#8b5a2b"/><g fill="#f5a623"><circle cx="222" cy="126" r="6"/><circle cx="234" cy="125" r="6"/><circle cx="246" cy="127" r="6"/></g>
${P(305,225,'#8e44ad',1,{arm:'out',hair:'#c0392b'})}<path d="M318 175h20l-4 20h-12z" fill="#c8a165"/>
${P(280,225,'#f5b700',1,{kid:true,hair:'#e0b050'})}</svg>`,
park:()=>`<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg">${sky()}${sun}<rect y="140" width="360" height="100" fill="#8fd16b"/>
${tree(40,150,1.1)}${tree(110,140,.9)}${tree(300,145,1)}${tree(250,138,.7)}
${P(50,215,'#ef3340',1,{kid:true,arm:'up'})}${P(110,220,'#2f6fb0',1,{kid:true,arm:'out',hair:'#e0b050'})}<circle cx="82" cy="170" r="9" fill="#fff" stroke="#ef3340" stroke-width="3"/>
<path d="M170 200h150l-12 30h-150z" fill="#ef3340"/><path d="M190 200l-8 30M230 200l-8 30M270 200l-8 30M310 200l-8 30" stroke="#fff" stroke-width="6"/>
${P(205,212,'#2d8a5a',1,{sit:true})}${P(285,212,'#8e44ad',1,{sit:true,hair:'#1d1d1d'})}
<path d="M232 196h30l-4 12h-22z" fill="#c8a165"/><circle cx="240" cy="192" r="5" fill="#e23b2e"/><circle cx="252" cy="193" r="5" fill="#7cc142"/></svg>`,
gare:()=>`<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg">${sky('#d7e6ee')}<rect y="0" width="360" height="40" fill="#5c6b75"/><rect y="170" width="360" height="70" fill="#b7bec4"/><rect y="168" width="360" height="6" fill="#f5b700"/>
<rect x="0" y="70" width="140" height="95" rx="14" fill="#ef3340"/><rect x="0" y="140" width="140" height="10" fill="#fff"/><g fill="#cfeaf6"><rect x="10" y="86" width="30" height="34" rx="4"/><rect x="52" y="86" width="30" height="34" rx="4"/><rect x="94" y="86" width="30" height="34" rx="4"/></g>
<rect x="230" y="40" width="4" height="30" fill="#5c6b75"/>${clock(232,86,18,9)}
${P(180,225,'#2f6fb0',1,{arm:'up'})}${P(230,228,'#2d8a5a',1)}${P(290,226,'#8e44ad',1,{hair:'#c0392b'})}<rect x="305" y="190" width="34" height="34" rx="6" fill="#f08a24"/><rect x="315" y="182" width="14" height="10" rx="3" fill="none" stroke="#10222e" stroke-width="3"/>
${P(335,229,'#5c6b75',.9)}</svg>`,
kichen:()=>`<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg"><rect width="360" height="240" fill="#f6efe3"/><rect y="180" width="360" height="60" fill="#c99e6b"/>
<rect x="250" y="30" width="80" height="60" fill="#9ed3ea" stroke="#fff" stroke-width="6"/><path d="M290 30v60M250 60h80" stroke="#fff" stroke-width="4"/>
<rect x="20" y="110" width="110" height="70" fill="#d9dde0"/><rect x="20" y="104" width="110" height="8" fill="#5c6b75"/><rect x="46" y="84" width="40" height="22" rx="4" fill="#5c6b75"/><path d="M56 78q4 -8 0 -16M70 78q4 -8 0 -16" stroke="#9aa5ad" stroke-width="3" fill="none"/>
${P(100,200,'#2f6fb0',1,{arm:'out',hair:'#1d1d1d'})}
<rect x="170" y="140" width="170" height="10" fill="#8b5a2b"/><rect x="180" y="150" width="8" height="40" fill="#8b5a2b"/><rect x="322" y="150" width="8" height="40" fill="#8b5a2b"/>
<ellipse cx="200" cy="138" rx="16" ry="4" fill="#fff"/><ellipse cx="300" cy="138" rx="16" ry="4" fill="#fff"/><rect x="230" y="122" width="10" height="16" fill="#cfeaf6"/><rect x="262" y="122" width="10" height="16" fill="#cfeaf6"/>
${P(240,140,'#ef3340',1,{arm:'out',hair:'#c0392b'})}<rect x="248" y="104" width="24" height="5" fill="#7cc142"/>
${cat(255,180)}</svg>`,
buero:()=>`<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg"><rect width="360" height="240" fill="#eef2f5"/><rect y="190" width="360" height="50" fill="#9aa5ad"/>
${clock(180,40,16,9)}<rect x="250" y="20" width="90" height="70" fill="#9ed3ea" stroke="#fff" stroke-width="6"/>
<rect x="120" y="140" width="130" height="10" fill="#8b5a2b"/><rect x="128" y="150" width="8" height="45" fill="#8b5a2b"/><rect x="234" y="150" width="8" height="45" fill="#8b5a2b"/>
<rect x="160" y="96" width="56" height="38" rx="4" fill="#10222e"/><rect x="164" y="100" width="48" height="30" fill="#00a1de"/><rect x="183" y="134" width="10" height="7" fill="#10222e"/>
${P(188,190,'#ef3340',1,{sit:true,hair:'#c0392b'})}
${P(55,215,'#2f6fb0',1,{arm:'up'})}<rect x="64" y="122" width="7" height="14" rx="2" fill="#10222e"/>
${P(285,222,'#2d8a5a',1,{arm:'out'})}${P(330,222,'#8e44ad',1,{arm:'out',hair:'#1d1d1d'})}<rect x="300" y="160" width="8" height="10" fill="#fff"/><rect x="314" y="160" width="8" height="10" fill="#fff"/>
<rect x="10" y="150" width="22" height="40" fill="#c8a165"/><circle cx="21" cy="140" r="16" fill="#2f9e5b"/></svg>`,
gebuertsdag:()=>`<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg"><rect width="360" height="240" fill="#fff4e0"/><rect y="190" width="360" height="50" fill="#e0c9a6"/>
<path d="M0 20q45 25 90 0t90 0 90 0 90 0" stroke="#ef3340" stroke-width="3" fill="none"/><g fill="#00a1de"><path d="M20 26l8 14 8 -14z"/><path d="M110 26l8 14 8 -14z"/><path d="M200 26l8 14 8 -14z"/><path d="M290 26l8 14 8 -14z"/></g>
<rect x="110" y="150" width="140" height="10" fill="#8b5a2b"/><rect x="120" y="160" width="8" height="35" fill="#8b5a2b"/><rect x="232" y="160" width="8" height="35" fill="#8b5a2b"/>
<rect x="150" y="118" width="60" height="32" rx="6" fill="#f7a8c4"/><rect x="150" y="126" width="60" height="6" fill="#fff"/><g fill="#f5b700"><rect x="160" y="104" width="4" height="14"/><rect x="172" y="104" width="4" height="14"/><rect x="184" y="104" width="4" height="14"/><rect x="196" y="104" width="4" height="14"/></g><g fill="#ff7a00"><circle cx="162" cy="101" r="3"/><circle cx="174" cy="101" r="3"/><circle cx="186" cy="101" r="3"/><circle cx="198" cy="101" r="3"/></g>
${P(60,225,'#2f6fb0',1,{kid:true,arm:'up'})}<path d="M74 172q4 -40 2 -70" stroke="#666" stroke-width="1.5" fill="none"/><ellipse cx="76" cy="92" rx="14" ry="17" fill="#ef3340"/>
${P(300,225,'#8e44ad',1,{kid:true,arm:'up',hair:'#e0b050'})}<path d="M314 172q-2 -40 4 -70" stroke="#666" stroke-width="1.5" fill="none"/><ellipse cx="318" cy="92" rx="14" ry="17" fill="#00a1de"/>
${P(250,228,'#ef3340',1,{kid:true,hair:'#4a3020'})}<rect x="226" y="190" width="26" height="22" fill="#2d8a5a"/><rect x="236" y="190" width="6" height="22" fill="#f5b700"/>
${P(120,230,'#f5b700',1,{arm:'out'})}</svg>`
};
}
