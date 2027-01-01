const $=s=>document.querySelector(s), app=$('#app');
const byId=id=>CHARS.find(c=>c.id===id);
let progress=+localStorage.getItem('dbul-saga1')||0;
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function home(){
 app.innerHTML=`<header class="hero"><img src="${byId('legendario').icon}" alt=""><h1>Dragon Ball<br><span>La Última Leyenda</span></h1><p>Saga 1 · Shion, Shara y Glacier</p>
 <button class="big" onclick="chapter(${Math.min(progress,21)})">${progress?'Continuar':'Empezar Saga 1'}</button>
 <button onclick="gallery()">Cartas (${CHARS.length})</button></header>
 <section class="list">${CHAPTERS.map((c,i)=>`<button class="chap" ${i>progress?'disabled':''} onclick="chapter(${i})"><b>${i+1}</b><span>${esc(c.title)}${c.battle?' ⚔️':''}</span><em>${i<progress?'✓':i===progress?'▶':'🔒'}</em></button>`).join('')}</section>`;
 window.scrollTo(0,0);
}
function gallery(){
 app.innerHTML=`<div class="top"><button onclick="home()">← Inicio</button><h2>Cartas Saga 1</h2></div><section class="grid">${CHARS.map(c=>`<figure><img loading="lazy" src="${c.card}" alt="${esc(c.name)}"><figcaption><b>${esc(c.name)}</b><small>${esc(c.role)}</small></figcaption></figure>`).join('')}</section>`;
 window.scrollTo(0,0);
}
let cur=0,line=0;
function chapter(i){cur=i;line=0;renderLine();}
function renderLine(){
 const ch=CHAPTERS[cur],l=ch.lines[line],who=l.who?byId(l.who):null;
 app.innerHTML=`<div class="top"><button onclick="home()">← Capítulos</button><span>${cur+1}/22</span></div>
 <article class="reader"><h2>Capítulo ${cur+1} — ${esc(ch.title)}</h2>
 ${who?`<img class="face" src="${who.icon}" alt="${esc(who.name)}"><h3>${esc(l.name)}</h3>`:'<div class="narr">✦</div>'}
 <p class="${who?'dialogue':'narration'}">${esc(l.text)}</p>
 <div class="nav"><button ${line===0?'disabled':''} onclick="line--;renderLine()">Anterior</button>
 <span>${line+1}/${ch.lines.length}</span>
 <button class="big" onclick="nextLine()">${line<ch.lines.length-1?'Siguiente':ch.battle?'⚔️ Combate':'Terminar capítulo'}</button></div></article>`;
 window.scrollTo(0,0);
}
function nextLine(){const ch=CHAPTERS[cur];if(line<ch.lines.length-1){line++;renderLine();}else if(ch.battle){battle(ch.battle);}else finish();}
function finish(){progress=Math.max(progress,cur+1);localStorage.setItem('dbul-saga1',progress);
 if(cur>=21){app.innerHTML=`<article class="reader end"><img class="face" src="${byId('shion').icon}"><h2>Fin de la Saga 1</h2><p>Glacier ha muerto. Ryo y Akira no volverán. Shara y Daikon sobreviven.</p><button class="big" onclick="home()">Volver</button> <button onclick="gallery()">Ver cartas</button></article>`;}
 else chapter(cur+1);}
// Combate por turnos anterior: equipo, Vida/Ki, físico, ki, cargar, guardia, cambio, ultimate repetible Ki≥80%. En combate se usa el ICONO, no la carta.
let B=null;
const mk=(id,scale=1)=>{const c=byId(id);return{...c,maxHp:Math.round(c.hp*scale),hp:Math.round(c.hp*scale),ki:30,maxKi:100,guard:false};}
function battle(cfg){
 const scale=cur>=19?1:1;
 B={cfg,team:cfg.team.map(id=>mk(id)),foes:cfg.foes.map(id=>mk(id,cur===20?.75:1)),ai:0,fi:0,turn:1,log:[cfg.note||'¡Combate!'],over:false};
 renderBattle();
}
const alive=a=>a.some(f=>f.hp>0);
function plate(f,foe){return `<div class="plate ${foe?'foe':''}"><img class="battle-icon" src="${f.icon}" alt="${esc(f.name)}"><div><b>${esc(f.name)}</b>
 <label>Vida ${Math.max(0,Math.round(f.hp))}/${f.maxHp}</label><div class="bar hp"><i style="width:${Math.max(0,f.hp/f.maxHp*100)}%"></i></div>
 <label>Ki ${Math.round(f.ki)}/100${f.ki>=80?' ★ Ultimate listo':''}</label><div class="bar ki"><i style="width:${f.ki}%"></i></div></div></div>`;}
function renderBattle(){
 const me=B.team[B.ai],foe=B.foes[B.fi];
 app.innerHTML=`<div class="top"><button onclick="home()">← Salir</button><span>Turno ${B.turn}${B.cfg.mode==='survive'?' · Aguanta '+B.cfg.turns:''}</span></div>
 <section class="arena">${plate(foe,true)}<div class="vs">VS</div>${plate(me,false)}
 <div class="team">${B.team.map((f,i)=>`<button ${f.hp<=0||i===B.ai?'disabled':''} onclick="act('switch',${i})"><img src="${f.icon}"><small>${esc(f.name)} ${Math.max(0,Math.round(f.hp))}</small></button>`).join('')}</div>
 <p class="log">${B.log.slice(-4).map(esc).join('<br>')}</p>
 ${B.over?`<button class="big" onclick="finish()">Continuar historia</button>`:`
 <div class="moves">
 <button onclick="act('fisico')">👊 ${esc(me.move)}</button>
 <button ${me.ki<25?'disabled':''} onclick="act('ki')">💥 Onda de Ki · 25 Ki</button>
 <button onclick="act('charge')">🔋 Cargar Ki</button>
 <button onclick="act('guard')">🛡️ Guardia</button>
 <button class="ult" ${me.ki<80?'disabled':''} onclick="act('ult')">★ ${esc(me.ult)} · Ki≥80%</button>
 </div>`}</section>`;
 window.scrollTo(0,0);
}
function dmg(a,d,mult){let v=(a.atk*mult-d.df*.45)*(0.88+Math.random()*.24);if(Math.random()<.1){v*=1.5;B.log.push('¡Crítico!');}if(d.guard)v*=.45;return Math.max(3,Math.round(v));}
function act(kind,idx){
 if(B.over)return;const me=B.team[B.ai],foe=B.foes[B.fi];me.guard=false;
 if(kind==='switch'){B.ai=idx;B.log.push('¡Adelante, '+B.team[idx].name+'!');}
 else if(kind==='charge'){me.ki=Math.min(100,me.ki+38);B.log.push(me.name+' carga Ki.');}
 else if(kind==='guard'){me.guard=true;me.ki=Math.min(100,me.ki+14);B.log.push(me.name+' se cubre.');}
 else{let mult=kind==='fisico'?1:kind==='ki'?1.45:2.35;if(kind==='ki')me.ki-=25;if(kind==='ult')me.ki-=55;
  const d=dmg(me,foe,mult);foe.hp-=d;me.ki=Math.min(100,me.ki+(kind==='fisico'?16:6));
  B.log.push(`${me.name} usa ${kind==='ult'?me.ult:kind==='ki'?'Onda de Ki':me.move}: -${d} Vida a ${foe.name}.`);}
 if(foe.hp<=0){B.log.push(foe.name+' cae.');const n=B.foes.findIndex(f=>f.hp>0);
  if(n<0){B.over=true;B.log.push('¡Victoria!');renderBattle();return;}B.fi=n;B.log.push('Entra '+B.foes[n].name+'.');}
 // turno rival
 const f=B.foes[B.fi],target=B.team[B.ai];f.guard=false;const r=Math.random();
 if(f.ki>=80&&r<.7){f.ki-=55;const d=dmg(f,target,2.2);target.hp-=d;B.log.push(`${f.name} usa ${f.ult}: -${d} Vida.`);}
 else if(r<.18){f.ki=Math.min(100,f.ki+38);B.log.push(f.name+' carga Ki.');}
 else if(r<.28){f.guard=true;f.ki=Math.min(100,f.ki+14);B.log.push(f.name+' se cubre.');}
 else{const ki=r>.68&&f.ki>=25;if(ki)f.ki-=25;const d=dmg(f,target,ki?1.4:1);target.hp-=d;f.ki=Math.min(100,f.ki+14);B.log.push(`${f.name} ataca: -${d} Vida a ${target.name}.`);}
 if(target.hp<=0){B.log.push(target.name+' cae.');const n=B.team.findIndex(x=>x.hp>0);
  if(n<0){if(B.cfg.mode==='survive'){B.over=true;B.log.push('Habéis aguantado lo suficiente.');}
   else{B.log.push('Derrota… Reintenta el combate.');B.team=B.cfg.team.map(id=>mk(id));B.foes=B.cfg.foes.map(id=>mk(id));B.ai=B.fi=0;B.turn=0;}}
  else B.ai=n;}
 B.turn++;
 if(B.cfg.mode==='survive'&&B.turn>B.cfg.turns){B.over=true;B.log.push('¡Aguantado! La historia sigue.');}
 renderBattle();
}
home();
