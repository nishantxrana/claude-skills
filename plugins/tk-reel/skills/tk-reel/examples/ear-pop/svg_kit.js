/* SVG illustration kit: flat-vector, soft gradients, rim light. Add new objects here in the same style (see SKILL.md "Illustration kit"). */
window.SVGKIT={
eye:`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="360" viewBox="0 0 300 180"><defs>
<radialGradient id="ir" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#1b3a4f"/><stop offset=".35" stop-color="#2f7fa8"/><stop offset=".8" stop-color="#5fc2d9"/><stop offset="1" stop-color="#1f4f6a"/></radialGradient>
<linearGradient id="wh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfd8e3"/><stop offset=".45" stop-color="#f7f9fb"/><stop offset="1" stop-color="#dfe6ee"/></linearGradient>
<clipPath id="al"><path d="M20,90 C70,25 230,25 280,90 C230,155 70,155 20,90Z"/></clipPath></defs>
<path d="M20,90 C70,25 230,25 280,90 C230,155 70,155 20,90Z" fill="url(#wh)"/>
<g clip-path="url(#al)"><circle cx="150" cy="90" r="50" fill="url(#ir)"/>
<g stroke="#9fe3f0" stroke-opacity=".35" stroke-width="1.6">${Array.from({length:36},(_,i)=>{const a=i/36*6.283;return `<line x1="${150+Math.cos(a)*24}" y1="${90+Math.sin(a)*24}" x2="${150+Math.cos(a)*47}" y2="${90+Math.sin(a)*47}"/>`}).join('')}</g>
<circle cx="150" cy="90" r="22" fill="#05090e"/><ellipse cx="134" cy="72" rx="11" ry="8" fill="#fff" opacity=".92"/><circle cx="168" cy="104" r="4" fill="#fff" opacity=".5"/>
<path d="M0,0 H300 V60 C230,40 70,40 0,60Z" fill="#0b1426" opacity=".28"/></g>
<path d="M20,90 C70,25 230,25 280,90" fill="none" stroke="#0e1726" stroke-width="7" stroke-linecap="round"/>
<path d="M20,90 C70,155 230,155 280,90" fill="none" stroke="#0e1726" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/></svg>`,
brain:`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="660" viewBox="0 0 400 330"><defs>
<linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffc7d3"/><stop offset=".55" stop-color="#f08aa5"/><stop offset="1" stop-color="#c2537a"/></linearGradient>
<linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e98aa6"/><stop offset="1" stop-color="#a8456d"/></linearGradient></defs>
<path d="M215,245 C222,270 222,295 212,318 L242,318 C238,292 240,268 236,248Z" fill="#b35676"/>
<path d="M250,238 C282,232 324,240 326,264 C324,288 286,296 258,286 C242,278 238,252 250,238Z" fill="url(#c)"/>
<g stroke="#8a3558" stroke-opacity=".45" stroke-width="3" fill="none" stroke-linecap="round"><path d="M256,256 C280,252 305,254 318,262"/><path d="M258,272 C282,270 302,272 316,276"/></g>
<path d="M60,190 C40,120 90,50 180,40 C262,30 342,60 360,130 C376,186 350,232 300,242 C270,262 230,258 205,246 C180,262 120,262 95,240 C70,228 62,212 60,190Z" fill="url(#b)"/>
<g stroke="#8a2f55" stroke-opacity=".42" stroke-width="5.5" fill="none" stroke-linecap="round">
<path d="M100,120 C130,100 150,132 180,110 S230,88 252,116"/><path d="M80,170 C110,150 140,182 170,160 S220,140 260,166 S310,150 342,172"/>
<path d="M112,216 C140,200 170,226 200,206 S250,196 290,212"/><path d="M150,58 C162,85 140,100 160,122"/><path d="M232,52 C220,80 246,95 236,122"/>
<path d="M300,88 C290,110 316,126 304,152"/><path d="M190,150 C202,176 186,190 202,210"/><path d="M118,76 C126,96 110,108 122,128"/><path d="M270,190 C282,206 268,220 280,236"/></g>
<path d="M138,192 C190,174 232,180 284,160" stroke="#7a2048" stroke-opacity=".55" stroke-width="7" fill="none" stroke-linecap="round"/>
<path d="M80,120 C110,62 190,40 260,52" stroke="#fff" stroke-opacity=".38" stroke-width="7" fill="none" stroke-linecap="round"/></svg>`,
hand:`<svg xmlns="http://www.w3.org/2000/svg" width="1240" height="560" viewBox="0 0 620 280"><defs>
<linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2c4a2"/><stop offset=".6" stop-color="#d99a74"/><stop offset="1" stop-color="#a86a4c"/></linearGradient>
<linearGradient id="sl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a3550"/><stop offset=".18" stop-color="#3b4a6c"/><stop offset="1" stop-color="#4a5b82"/></linearGradient></defs>
<path d="M0,170 C120,160 230,150 330,150 L340,232 C240,236 120,246 0,262Z" fill="url(#sl)"/>
<path d="M0,170 C120,160 230,150 330,150" stroke="#8fa6d6" stroke-opacity=".5" stroke-width="3" fill="none"/>
<path d="M318,150 C360,140 410,138 440,148 C470,158 478,196 462,222 C440,248 380,246 336,236Z" fill="url(#sk)"/>
<g transform="rotate(4 450 150)"><rect x="420" y="128" width="150" height="40" rx="20" fill="url(#sk)"/><path d="M432,134 C480,128 530,128 560,134" stroke="#fff" stroke-opacity=".35" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="552" cy="148" rx="11" ry="9" fill="#f7d9c4" opacity=".8"/></g>
<g transform="rotate(-4 440 226)"><rect x="410" y="205" width="132" height="42" rx="21" fill="url(#sk)"/><path d="M420,213 C460,208 505,208 530,213" stroke="#fff" stroke-opacity=".28" stroke-width="4" fill="none" stroke-linecap="round"/></g>
<path d="M360,200 C390,206 420,206 440,200" stroke="#8a4e36" stroke-opacity=".45" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
person:`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="240" viewBox="0 0 60 120"><circle cx="30" cy="16" r="11" fill="#e9eff7"/><path d="M14,42 C14,32 46,32 46,42 L44,78 L38,78 L36,118 L24,118 L22,78 L16,78Z" fill="#e9eff7"/></svg>`,
pine:`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="400" viewBox="0 0 100 200"><rect x="45" y="160" width="10" height="40" fill="#060b14"/><path d="M50,0 L78,60 L64,60 L88,110 L70,110 L96,168 L4,168 L30,110 L12,110 L36,60 L22,60Z" fill="#060b14"/><path d="M50,0 L78,60 L64,60 L88,110 L70,110 L96,168" fill="none" stroke="#c98a5a" stroke-opacity=".35" stroke-width="2.5"/></svg>`,
oak:`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="360" viewBox="0 0 150 180"><rect x="68" y="110" width="14" height="70" fill="#060b14"/><g fill="#060b14"><circle cx="75" cy="62" r="44"/><circle cx="40" cy="88" r="32"/><circle cx="110" cy="88" r="32"/><circle cx="75" cy="100" r="34"/></g><path d="M38,40 A44,44 0 0 1 110,30" fill="none" stroke="#c98a5a" stroke-opacity=".35" stroke-width="3"/></svg>`
,
head:`<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="1600" viewBox="0 0 400 500"><defs>
<linearGradient id="hf" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#34405e"/><stop offset=".35" stop-color="#1a2440"/><stop offset="1" stop-color="#0a1020"/></linearGradient>
<radialGradient id="he" cx="40%" cy="40%" r="60%"><stop offset="0" stop-color="#3a4668"/><stop offset="1" stop-color="#1a2340"/></radialGradient></defs>
<path d="M330,500 C335,430 360,390 372,330 C392,250 380,150 330,95 C285,45 205,40 160,62 C118,82 100,118 98,160 C97,178 92,188 80,205 C68,222 58,232 62,242 C66,250 80,252 86,258 C82,268 80,276 88,282 C84,290 86,298 94,302 C92,316 92,330 100,342 C110,356 140,360 168,362 C190,364 200,380 205,400 L212,500Z" fill="url(#hf)"/>
<path d="M330,95 C285,45 205,40 160,62 C130,78 112,100 106,128 C150,100 220,96 270,130 C300,150 330,190 360,250 C380,180 370,130 330,95Z" fill="#070b16"/>
<ellipse cx="282" cy="250" rx="25" ry="42" fill="url(#he)"/><path d="M290,222 C272,228 270,262 284,276" fill="none" stroke="#0a1020" stroke-opacity=".55" stroke-width="5" stroke-linecap="round"/>
<path d="M160,62 C118,82 100,118 98,160 C97,178 92,188 80,205 C68,222 58,232 62,242 C66,250 80,252 86,258 C82,268 80,276 88,282 C84,290 86,298 94,302 C92,316 92,330 100,342 C110,356 140,360 168,362" fill="none" stroke="#ffb27a" stroke-opacity=".75" stroke-width="4" stroke-linecap="round"/>
<path d="M120,96 C110,112 104,130 102,150" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/></svg>`,
plane:`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="200" viewBox="0 0 300 100"><defs>
<linearGradient id="pf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1f4f9"/><stop offset=".6" stop-color="#b9c4d6"/><stop offset="1" stop-color="#7d8aa3"/></linearGradient></defs>
<path d="M30,44 L16,8 L38,8 L74,42Z" fill="#9aa8c0"/>
<path d="M20,52 C20,44 40,40 70,40 L240,40 C268,40 290,46 296,52 C290,58 268,62 240,62 L70,62 C40,62 20,58 20,52Z" fill="url(#pf)"/>
<path d="M118,56 L170,56 L122,94 L98,94Z" fill="#8c99b3"/><ellipse cx="128" cy="70" rx="16" ry="6" fill="#6f7c96"/>
<g fill="#24324f"><circle cx="90" cy="48" r="2.4"/><circle cx="102" cy="48" r="2.4"/><circle cx="114" cy="48" r="2.4"/><circle cx="126" cy="48" r="2.4"/><circle cx="138" cy="48" r="2.4"/><circle cx="150" cy="48" r="2.4"/><circle cx="162" cy="48" r="2.4"/><circle cx="174" cy="48" r="2.4"/><circle cx="186" cy="48" r="2.4"/><circle cx="198" cy="48" r="2.4"/><circle cx="210" cy="48" r="2.4"/><circle cx="222" cy="48" r="2.4"/><circle cx="234" cy="48" r="2.4"/></g>
<path d="M272,46 C280,46 288,49 292,52" stroke="#24324f" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M70,42 L240,42" stroke="#fff" stroke-opacity=".5" stroke-width="2.5" stroke-linecap="round"/></svg>`
};