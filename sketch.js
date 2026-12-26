// RHYTHMIC GEOMETRY — INTERFACE V6, VISUAIS ORIGINAIS V5
(function(){
// RHYTHMIC GEOMETRY — V6 COMPLETO
// Colar todo este ficheiro em sketch.js no editor.p5js.org.

const base=Array.from({length:32},(_,i)=>i+1);
const TAU=Math.PI*2;
let selected=new Set([3,5,7,11]),extra=new Set(),layerGain=new Map();
let bpm=120,reference=4,playing=false,son=false,metro=false;
let phase=0,stamp=0,taps=[];
let fundamental=55,articulation="Drone + Rhythm",timbre="triangle";
let drone=true,accent=.85,gate=.65,sustain=.22,droneAmount=.4,volume=.6;
let mode="Filamentos",trails=.72,strength=.7,density=.74,weight=.9,rotation=.35;
let redOn=true,pedalOn=true,clearArt=true;
let app,stage,panel,canvas,grid,mixBox,notes,info,bpmInput,bpmRange,refInput,playBtn,soundBtn,droneBtn,sustainRange;
let audio,timer,events=[],voices=new Map(),droneVoice=null,metroVoice=null;
let tabs=new Map();

function E(tag,parent,txt="",cls=""){
  const x=document.createElement(tag);x.textContent=txt;x.className=cls;parent.appendChild(x);return x;
}
function B(parent,txt,fn,cls=""){
  const x=E("button",parent,txt,cls);x.type="button";x.onclick=fn;return x;
}
function N(parent,min,max,value,fn){
  const x=E("input",parent);x.type="number";x.min=min;x.max=max;x.step=1;x.value=value;
  x.onchange=()=>{let n=Number(x.value);if(!Number.isFinite(n))n=value;
    n=Math.max(min,Math.min(max,Math.round(n)));x.value=n;fn(n);};
  return x;
}
function R(parent,min,max,step,value,fn){
  const x=E("input",parent);x.type="range";x.min=min;x.max=max;x.step=step;x.value=value;
  x.oninput=()=>fn(Number(x.value));return x;
}
function F(parent,label,kind,args){
  const box=E("div",parent,"","field");E("label",box,label);
  return kind==="n"?N(box,...args):R(box,...args);
}
function Select(parent,label,options,value,fn){
  const box=E("div",parent,"","field");E("label",box,label);const x=E("select",box);
  for(const name of options){const a=Array.isArray(name)?name:[name,name];const op=E("option",x,a[0]);op.value=a[1];}
  x.value=value;x.onchange=()=>fn(x.value);return x;
}
function makeTab(nav,areas,name,items){
  const view=E("section",areas,"","tab"),sub=E("div",view,"","subnav"),body=E("div",view,"","tabbody");
  const button=B(nav,name,()=>showTab(name));button.setAttribute("role","tab");
  const pages=new Map(),buttons=new Map();
  for(const text of items){
    const p=E("div",body,"","page");pages.set(text,p);
    const b=B(sub,text,()=>showPage(name,text));b.setAttribute("role","tab");buttons.set(text,b);
  }
  tabs.set(name,{view,button,pages,buttons});
  showPage(name,items[0]);return pages;
}
function showTab(name){
  for(const [k,t] of tabs){t.view.hidden=k!==name;t.button.setAttribute("aria-selected",String(k===name));}
}
function showPage(tab,name){
  const t=tabs.get(tab);
  for(const [k,p] of t.pages){p.hidden=k!==name;t.buttons.get(k).setAttribute("aria-selected",String(k===name));}
}

function setup(){
  E("style",document.head).textContent=[
    "*{box-sizing:border-box}html,body{height:100%;width:100%;margin:0;overflow:hidden;background:#080808;color:#e8e4de;font:14px system-ui,sans-serif;overscroll-behavior:none}",
    "#rg{position:fixed;inset:0;height:100dvh;width:100%;min-height:0;overflow:hidden;display:grid;grid-template-columns:minmax(0,1fr) clamp(300px,29vw,395px);grid-template-rows:minmax(0,1fr)}",
    "#stage{position:relative;width:100%;height:100%;min-width:0;min-height:0;overflow:hidden;background:#080808}#stage canvas{display:block;width:100%;height:100%}",
    "#panel{min-width:0;min-height:0;height:100%;display:grid;grid-template-rows:auto auto auto minmax(0,1fr);overflow:hidden;background:#0a0a0a;border-left:1px solid #292725}",
    ".head{padding:10px 12px 4px;min-width:0}.titleline{display:flex;align-items:center;gap:6px;min-width:0}.titleline h1{font-size:11px;letter-spacing:.13em;line-height:1.2;margin:0;flex:1}.titleline button{font-size:11px;min-height:28px;padding:4px 7px;white-space:nowrap}",
    ".head .muted{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin:5px 0 0;font-size:10px}.muted{color:#aaa59e;font-size:11px;line-height:1.5}p{margin:5px 0}",
    "button,input,select{font:inherit;background:transparent;color:#e8e4de;border:1px solid #34312f;border-radius:4px;padding:8px;min-height:40px}button{cursor:pointer;touch-action:manipulation}button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid #d62a42}select option{background:#181818;color:#e8e4de}",
    ".dock{display:flex;align-items:center;gap:7px;padding:4px 12px 8px;min-width:0;border-bottom:1px solid #252525}.tempo{display:flex;align-items:baseline;gap:2px;flex:none}.tempo input{font-size:27px;font-weight:350;width:65px;min-height:35px;padding:0;border:0}.tempo span{font-size:9px}",
    ".row{display:flex;align-items:center;gap:5px;flex-wrap:wrap;margin:4px 0}.row button{flex:1;min-width:0;min-height:36px;font-size:12px;padding:5px}.row input[type=number]{flex:1;min-width:0;width:90px;min-height:35px}.dock .row{flex:1;flex-wrap:nowrap;margin:0;min-width:0}.dock .row button{font-size:11px;min-height:38px;white-space:normal}",
    ".primary{background:#a91931;border-color:#a91931;color:#fff}.nav,.subnav{display:flex;align-items:center;gap:4px;padding:0 10px;overflow-x:auto;scrollbar-width:none;min-width:0;white-space:nowrap}.nav::-webkit-scrollbar,.subnav::-webkit-scrollbar{display:none}.nav{border-bottom:1px solid #292725;background:#101010}",
    ".nav button,.subnav button{flex:1;min-width:0;border:0;border-radius:0;color:#a49f99;background:transparent}.nav button{min-height:39px;font-size:12px;letter-spacing:.08em;border-bottom:2px solid transparent}.nav button[aria-selected=true]{color:#fff;border-bottom-color:#cf2441}.subnav{padding:5px 10px 4px;border-bottom:1px solid #242424}.subnav button{min-height:32px;font-size:11px;padding:5px 4px;border-radius:3px}.subnav button[aria-selected=true]{color:#fff;background:#2c2927}",
    ".areas,.tab,.tabbody{min-width:0;min-height:0;height:100%;overflow:hidden}.tab{display:grid;grid-template-rows:auto minmax(0,1fr)}.page{height:100%;min-height:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;padding:7px 12px max(10px,env(safe-area-inset-bottom))}.tab[hidden],.page[hidden]{display:none!important}.page p{overflow-wrap:anywhere}",
    ".numbers{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:3px;margin:0 0 7px}.numbers button{min-width:0;min-height:40px;padding:0;border:0;color:#a6a19b;font-variant-numeric:tabular-nums}.numbers button[aria-pressed=true]{color:#fff;background:#2d2a27;font-weight:650}",
    ".field{margin:3px 0 8px}label{display:block;font-size:11px;color:#b9b4ae;margin:0 0 4px}.field select,.field input[type=number]{width:100%;min-height:38px}.field input[type=range],input[type=range]{width:100%;padding:0;min-height:25px;accent-color:#e8e4de}.page>button{margin:3px 3px 3px 0;min-height:36px;font-size:12px}",
    ".overlay{position:absolute;z-index:5;bottom:15px;left:15px;background:#080808b3;color:#ccc;font-size:11px}#rg:not(.expo) .overlay{display:none}#rg.expo{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr)}#rg.expo #panel{display:none}",
    "@media(orientation:portrait) and (max-width:1000px){#rg:not(.expo){grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,47%) minmax(0,1fr)}#panel{border-left:0;border-top:1px solid #292725}.head{padding:6px 12px 2px}.dock{padding:3px 12px 5px}.numbers button{min-height:42px}}",
    "@media(orientation:portrait) and (max-height:680px){#rg:not(.expo){grid-template-rows:minmax(0,42%) minmax(0,1fr)}.numbers button{min-height:37px}}",
    "@media(orientation:landscape) and (max-width:850px){#rg:not(.expo){grid-template-columns:minmax(0,1fr) min(46vw,310px)}.head{padding:5px 8px 2px}.dock{padding:3px 8px 5px}.titleline h1{font-size:10px}.tempo input{font-size:23px;width:57px}.page{padding:5px 8px 8px}.numbers button{min-height:35px}}"
  ].join("\n");

  app=E("main",document.body);app.id="rg";
  stage=E("div",app);stage.id="stage";
  panel=E("aside",app);panel.id="panel";
  canvas=createCanvas(Math.max(100,stage.clientWidth),Math.max(100,stage.clientHeight));
  canvas.parent(stage);pixelDensity(1);frameRate(24);
  new ResizeObserver(()=>{const w=stage.clientWidth,h=stage.clientHeight;
    if(w>0&&h>0&&(w!==width||h!==height)){resizeCanvas(w,h);clearArt=true;}
  }).observe(stage);

  const head=E("div",panel,"","head"),title=E("div",head,"","titleline");
  E("h1",title,"RHYTHMIC GEOMETRY");B(title,"Exposição",()=>exhibit(true));
  info=E("p",head,"","muted");
  const dock=E("div",panel,"","dock"),tempo=E("div",dock,"","tempo");
  bpmInput=N(tempo,20,300,bpm,setBpm);E("span",tempo,"BPM");
  const tr=E("div",dock,"","row");
  playBtn=B(tr,"Iniciar",togglePlay,"primary");
  soundBtn=B(tr,"Som desligado",toggleSound);
  const nav=E("nav",panel,"","nav"),areas=E("div",panel,"","areas");

  const rp=makeTab(nav,areas,"Ritmo",["Divisões","Pulso","Combinações"]);
  const div=rp.get("Divisões");grid=E("div",div,"","numbers");
  const ar=E("div",div,"","row");
  B(ar,"Todas",()=>{selected=new Set([...base,...extra]);refresh();});
  B(ar,"Limpar",()=>{selected.clear();refresh();});
  const add=E("div",div,"","row"),input=N(add,1,10000,37,()=>{});
  input.placeholder="Divisão";
  B(add,"+ Adicionar",()=>{const n=Number(input.value);
    if(Number.isInteger(n)&&n>=1&&n<=10000){if(n>32)extra.add(n);selected.add(n);refresh();}});
  const pulse=rp.get("Pulso");
  bpmRange=F(pulse,"BPM","r",[20,300,1,bpm,setBpm]);
  refInput=F(pulse,"Pulsação de referência","n",[1,10000,reference,n=>retime(bpm,n)]);
  B(pulse,"Tap Tempo",tapTempo);
  const presets=rp.get("Combinações");
  for(const [name,ns] of [["Clássicas",[2,3,4,5]],["Primos",[2,3,5,7,11,13,17,19,23,29,31]],["Fibonacci",[1,2,3,5,8,13,21,34,55,89]],["Potências de 2",[1,2,4,8,16,32,64,128]]]){
    B(presets,name,()=>{ns.filter(n=>n>32).forEach(n=>extra.add(n));selected=new Set(ns);refresh();});
  }
  B(presets,"Exemplo 3 : 4 : 5",()=>{selected=new Set([3,4,5]);retime(120,4);refresh();});

  const sp=makeTab(nav,areas,"Som",["Timbre","Ataques","Mistura","Notas"]);
  const tim=sp.get("Timbre");
  Select(tim,"Articulação sonora",["Staccato","Sustain","Drone + Rhythm"],articulation,v=>{articulation=v;drone=v==="Drone + Rhythm";reschedule();});
  F(tim,"Frequência fundamental (Hz)","n",[27,440,fundamental,v=>{fundamental=v;reschedule();}]);
  Select(tim,"Timbre",[["Senoidal","sine"],["Triangular","triangle"],["Rico em harmónicos","sawtooth"]],timbre,v=>{timbre=v;reschedule();});
  droneBtn=B(tim,"Pedal: ligado",()=>{drone=!drone;reschedule();});
  F(tim,"Volume do pedal contínuo","r",[0,1,.01,droneAmount,v=>droneAmount=v]);
  const attacks=sp.get("Ataques");
  F(attacks,"Intensidade dos acentos","r",[0,1,.01,accent,v=>accent=v]);
  F(attacks,"Duração das notas (% do intervalo)","r",[.10,.95,.01,gate,v=>gate=v]);
  sustainRange=F(attacks,"Intensidade da nota sustentada","r",[0,.60,.01,sustain,v=>sustain=v]);
  const mix=sp.get("Mistura");
  B(mix,"Metrónomo: desligado",async function(){metro=!metro;this.textContent="Metrónomo: "+(metro?"ligado":"desligado");if(metro&&!son)await toggleSound();else reschedule();});
  F(mix,"Volume geral","r",[0,1,.01,volume,v=>volume=v]);mixBox=E("div",mix);
  notes=E("div",sp.get("Notas"));
  E("p",sp.get("Notas"),"Limites sonoros: 4 000 Hz e 40 ataques/s por camada. Valores superiores mantêm representação visual.","muted");

  const vp=makeTab(nav,areas,"Visual",["Forma","Movimento","Exportar"]);
  const form=vp.get("Forma");
  Select(form,"Representação",["Filamentos","Interferência","Ressonância","Fluxo","Órbitas","Geometria","Radial"],mode,v=>{mode=v;clearArt=true;});
  F(form,"Intensidade luminosa","r",[.05,1,.01,strength,v=>strength=v]);
  F(form,"Densidade dos filamentos","r",[.05,1,.01,density,v=>{density=v;clearArt=true;}]);
  F(form,"Espessura dos traços","r",[.2,2,.05,weight,v=>{weight=v;clearArt=true;}]);
  const motion=vp.get("Movimento");
  F(motion,"Persistência dos rastos","r",[0,.96,.01,trails,v=>trails=v]);
  F(motion,"Rotação orgânica","r",[0,1,.01,rotation,v=>rotation=v]);
  B(motion,"Coincidências: vermelho",function(){redOn=!redOn;this.textContent="Coincidências: "+(redOn?"vermelho":"branco");clearArt=true;});
  B(motion,"Halo do pedal: ligado",function(){pedalOn=!pedalOn;this.textContent="Halo do pedal: "+(pedalOn?"ligado":"desligado");clearArt=true;});
  B(motion,"Limpar rastos",()=>{clearArt=true;});
  B(vp.get("Exportar"),"Guardar obra em PNG",()=>saveCanvas("rhythmic-geometry","png"));
  E("p",vp.get("Exportar"),"Exposição oculta todos os controlos. A obra mantém o som e o ritmo.","muted");
  B(stage,"Voltar aos controlos",()=>exhibit(false),"overlay");
  showTab("Ritmo");refresh();
}

function exhibit(on){
  app.classList.toggle("expo",on);
  if(on&&app.requestFullscreen)app.requestFullscreen().catch(()=>{});
  if(!on&&document.fullscreenElement)document.exitFullscreen().catch(()=>{});
  clearArt=true;
}
function list(){return [...selected].sort((a,b)=>a-b);}
function cycleSec(){return 60*reference/bpm;}
function pos(){return phase+(playing?Math.max(0,performance.now()-stamp)/1000/cycleSec():0);}
function retime(b,r){
  phase=pos();stamp=performance.now();bpm=b;reference=r;
  bpmInput.value=bpm;bpmRange.value=bpm;refInput.value=reference;reschedule();
}
function setBpm(v){retime(Math.max(20,Math.min(300,v)),reference);}
function tapTempo(){
  const t=performance.now();if(taps.length&&t-taps.at(-1)>2500)taps=[];
  taps.push(t);if(taps.length>6)taps.shift();
  if(taps.length>=2)setBpm(Math.round(60000*(taps.length-1)/(taps.at(-1)-taps[0])));
}
function hz(n){return fundamental*n;}
function rate(n){return n/cycleSec();}
function within(n){return hz(n)>=20&&hz(n)<=4000;}
function canAccent(n){return within(n)&&rate(n)<=40;}
function note(f){
  const names=["Dó","Dó♯","Ré","Ré♯","Mi","Fá","Fá♯","Sol","Sol♯","Lá","Lá♯","Si"];
  const m0=69+12*Math.log2(f/440),m=Math.round(m0),c=Math.round((m0-m)*100);
  return names[((m%12)+12)%12]+(Math.floor(m/12)-1)+(Math.abs(c)>2?" ("+(c>0?"+":"")+c+"¢)":"");
}
function showInfo(){
  const ns=list();
  info.textContent=(ns.length?ns.join(" : "):"Sem divisões")+" · "+cycleSec().toFixed(2)+" s/ciclo";
  droneBtn.textContent="Pedal: "+(drone?"ligado":"desligado");
  sustainRange.disabled=articulation!=="Sustain";
  notes.replaceChildren();
  E("p",notes,"Fundamental: "+fundamental+" Hz · "+note(fundamental),"muted");
  for(const n of ns)E("p",notes,n+" → "+hz(n).toFixed(2)+" Hz · "+note(hz(n))+(!within(n)?" · fora do limite sonoro":!canAccent(n)?" · acima de 40 ataques/s":""),"muted");
}
function refresh(){
  grid.replaceChildren();
  for(const n of [...base,...[...extra].sort((a,b)=>a-b)]){
    const b=B(grid,String(n),()=>{selected.has(n)?selected.delete(n):selected.add(n);refresh();});
    b.setAttribute("aria-pressed",String(selected.has(n)));
  }
  mixBox.replaceChildren();
  for(const n of list())F(mixBox,"Camada "+n+" — volume","r",[0,1,.01,layerGain.get(n)??1,v=>layerGain.set(n,v)]);
  clearArt=true;reschedule();
}
function togglePlay(){phase=pos();stamp=performance.now();playing=!playing;playBtn.textContent=playing?"Pausar":"Iniciar";reschedule();}
async function toggleSound(){
  if(son){son=false;stopAudio();soundBtn.textContent="Som desligado";return;}
  try{const A=window.AudioContext||window.webkitAudioContext;audio ||= new A();await audio.resume();son=true;soundBtn.textContent="Som ligado";reschedule();}
  catch(e){info.textContent="Não foi possível iniciar o áudio.";}
}

// MOTOR HARMÓNICO-RÍTMICO
function voice(f,shape){
  const o=audio.createOscillator(),base=audio.createGain(),pulse=audio.createGain();
  o.type=shape;o.frequency.value=f;base.gain.value=0;pulse.gain.value=0;
  o.connect(base);o.connect(pulse);base.connect(audio.destination);pulse.connect(audio.destination);
  o.start(audio.currentTime+.008);return {o,base,pulse,f,shape,target:0};
}
function baseGain(v,value){
  if(v.target===value)return;v.target=value;v.base.gain.setTargetAtTime(value,audio.currentTime,.025);
}
function release(v){
  if(!v)return;const t=audio.currentTime;
  for(const g of [v.base.gain,v.pulse.gain]){g.cancelScheduledValues(t);g.setTargetAtTime(0,t,.012);}
  v.o.onended=()=>{v.o.disconnect();v.base.disconnect();v.pulse.disconnect();};
  try{v.o.stop(t+.075);}catch(e){}
}
function updatePitch(v,f){if(v.f!==f){v.f=f;v.o.frequency.setTargetAtTime(f,audio.currentTime,.025);}}
function level(n){return .36*volume*(layerGain.get(n)??1)/Math.max(1,list().filter(within).length);}
function updateVoices(){
  if(!playing||!son||!audio)return;
  const ns=list();
  for(const [n,v] of [...voices])if(!ns.includes(n)||!within(n)||v.shape!==timbre){release(v);voices.delete(n);}
  for(const n of ns)if(within(n)){
    if(!voices.has(n))voices.set(n,voice(hz(n),timbre));
    const v=voices.get(n);updatePitch(v,hz(n));baseGain(v,articulation==="Sustain"?level(n)*sustain:0);
  }
  if(drone){if(!droneVoice)droneVoice=voice(fundamental,"triangle");updatePitch(droneVoice,fundamental);baseGain(droneVoice,.13*volume*droneAmount);}
  else if(droneVoice){release(droneVoice);droneVoice=null;}
  if(metro){if(!metroVoice)metroVoice=voice(1600,"sine");}
  else if(metroVoice){release(metroVoice);metroVoice=null;}
}
function strike(v,t,step,amp){
  if(!v||amp<.0001)return;
  const dur=Math.min(step*.96,Math.max(.004,step*gate)),a=Math.min(.008,dur*.22);
  const g=v.pulse.gain;g.setValueAtTime(0,t);g.linearRampToValueAtTime(amp,t+a);
  g.exponentialRampToValueAtTime(.00001,t+dur);g.setValueAtTime(0,t+dur);
}
function metroStrike(t){
  if(!metroVoice)return;const g=metroVoice.pulse.gain;g.setValueAtTime(0,t);
  g.linearRampToValueAtTime(.045*volume,t+.002);g.linearRampToValueAtTime(0,t+.035);
}
function cancelAttacks(){
  clearInterval(timer);events=[];if(!audio)return;const t=audio.currentTime;
  for(const v of [...voices.values(),metroVoice].filter(Boolean)){v.pulse.gain.cancelScheduledValues(t);v.pulse.gain.setTargetAtTime(0,t,.006);}
}
function stopAudio(){
  cancelAttacks();if(audio){for(const v of voices.values())release(v);release(droneVoice);release(metroVoice);}
  voices.clear();droneVoice=null;metroVoice=null;
}
function tick(){
  if(!playing||!son||!audio)return;updateVoices();
  const now=audio.currentTime,horizon=now+.075;
  for(const e of events){
    if(e.next<now)e.next+=Math.ceil((now-e.next)/e.step)*e.step;
    while(e.next<horizon){
      if(e.isMetro)metroStrike(e.next);else strike(voices.get(e.n),e.next,e.step,level(e.n)*accent);
      e.next+=e.step;
    }
  }
}
function eventFor(n,isMetro,q,t){
  const step=cycleSec()/n,k=Math.ceil(q*n-1e-8);
  return {n,isMetro,step,next:t+.012+Math.max(0,k-q*n)*step};
}
function reschedule(){
  cancelAttacks();showInfo();if(!playing||!son||!audio||audio.state!=="running"){stopAudio();return;}
  updateVoices();const q=pos(),t=audio.currentTime;
  for(const n of list())if(canAccent(n))events.push(eventFor(n,false,q,t));
  if(metro)events.push(eventFor(reference,true,q,t));tick();timer=setInterval(tick,25);
}
window.addEventListener("pagehide",()=>{playing=false;stopAudio();});

// MOTOR VISUAL ORIGINAL DA V5 — restaurado, sem alteração das formas.
// Os quatro modos iniciais preservam as curvas da V2 utilizadas pela V5.
// Os três modos artísticos preservam as equações V5. Só as ligações aos
// controlos são adaptadas à interface responsiva.
const artistic=["Filamentos","Interferência","Ressonância"];
const ivory="235,228,215", red="219,28,53";
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const root=()=>fundamental;
const accentValue=()=>accent;
const gateValue=()=>gate;
const colorOf=x=>x&&redOn?red:ivory;

function drawLegacyV5(){
  const ctx=drawingContext, ns=list(), p=pos(), f=((p%1)+1)%1;
  ctx.save();ctx.globalCompositeOperation="source-over";
  ctx.fillStyle=clearArt||!playing?"#080808":"rgba(8,8,8,"+(1-trails*.92)+")";
  ctx.fillRect(0,0,width,height);clearArt=false;
  if(!ns.length){ctx.restore();return;}
  ctx.translate(width/2,height/2);
  const scale=Math.min(width,height)*.46, time=p*Math.PI*2;
  const pulses=ns.map(n=>{const event=Math.round(f*n)/n;
    return {n,event,flash:Math.exp(-Math.abs(f-event)*cycleSec()*24)};});
  // Um acento vermelho apenas se duas camadas tiverem o mesmo ataque.
  const hot=new Set();
  for(let i=0;i<pulses.length;i++)for(let j=i+1;j<pulses.length;j++)
    if(Math.abs(pulses[i].event-pulses[j].event)<1e-8&&pulses[i].flash>.34){
      hot.add(pulses[i].n);hot.add(pulses[j].n);
    }
  ctx.globalCompositeOperation="lighter";
  const strands=Math.max(2,Math.min(30,Math.floor(92/ns.length)));
  ns.forEach((n,i)=>{
    const pulse=pulses[i], ratio=n/(n+reference), ph=time*n;
    const red=hot.has(n)&&playing, tint=red?"212,25,48":"223,218,206";
    const aura=scale*(.48+.38*ratio);
    const count=Math.min(180,Math.max(80,n*6));
    for(let k=0;k<strands;k++){
      const delta=(k-(strands-1)/2)*.027;
      const twist=.22*i+time*.12+delta;
      const radius=aura*(.83+k/strands*.26);
      ctx.beginPath();
      for(let j=0;j<=count;j++){
        const a=Math.PI*2*j/count;
        let x,y;
        if(mode==="Fluxo"){
          const h=2+((n-1)%5);
          x=radius*(.75*Math.sin(a+twist)+.35*Math.sin(h*a+ph*.14+delta*5));
          y=radius*(.67*Math.cos(2*a+twist+ph*.04)+.29*Math.sin((h+1)*a-ph*.1+delta*6));
          const ang=twist*.7;[x,y]=[x*Math.cos(ang)-y*Math.sin(ang),x*Math.sin(ang)+y*Math.cos(ang)];
        }else if(mode==="Órbitas"){
          x=radius*Math.cos(a+twist);y=radius*(.32+.34*ratio)*Math.sin(a+twist);
          const ang=i*.39+time*.05+delta;[x,y]=[x*Math.cos(ang)-y*Math.sin(ang),x*Math.sin(ang)+y*Math.cos(ang)];
        }else if(mode==="Geometria"){
          const sides=Math.max(3,Math.min(n,256)),step=Math.PI*2/sides;
          const q=((a%step)+step)%step;
          const r=radius*Math.cos(step/2)/Math.cos(q-step/2);
          x=r*Math.cos(a+twist);y=r*Math.sin(a+twist);
        }else{
          const r=radius*(.62+.38*Math.cos(Math.min(n,25)*a+ph*.07+delta*3));
          x=r*Math.cos(a+twist);y=r*Math.sin(a+twist);
        }
        if(j===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
      }
      const alpha=strength*(.036+.035*pulse.flash)*(red?1.7:1);
      ctx.strokeStyle="rgba("+tint+","+alpha+")";
      ctx.lineWidth=.45+(k===strands-1?.45:0);
      ctx.stroke();
    }
    const a=ph-Math.PI/2, x=aura*.65*Math.cos(a+i*.6), y=aura*.55*Math.sin(a*1.03+i*.9);
    const glow=pulse.flash*strength*(playing?1:.18);
    ctx.beginPath();ctx.arc(x,y,1+glow*2,0,Math.PI*2);
    ctx.fillStyle="rgba("+tint+","+(glow*.8)+")";ctx.fill();
  });
  ctx.restore();
}

  function picked(){
    const a=list(), limit=48;
    return a.length<=limit?a:Array.from({length:limit},(_,i)=>a[Math.floor(i*(a.length-1)/(limit-1))]);
  }
  function isCoincidence(n,k,all){
    for(const m of all)if(m!==n){
      const q=k*m/n;
      if(Math.abs(q-Math.round(q))<1e-8)return true;
    }
    return false;
  }
  function pulseData(ns,p){
    const sec=cycleSec(),f=((p%1)+1)%1;
    return ns.map((n,i)=>{
      const k=Math.floor(f*n+1e-9);
      const age=Math.max(0,(f-k/n)*sec);
      const d=Math.min(.22,Math.max(.018,gateValue()*sec/n));
      const flash=Math.exp(-age/(d*.32))*accentValue();
      return {n,i,flash,hot:playing&&age<.105&&isCoincidence(n,k,list()),phase:f*n};
    });
  }
  function lineStyle(ctx,hot,alpha,w){
    ctx.strokeStyle="rgba("+colorOf(hot)+","+clamp(alpha,0,.9)+")";
    ctx.lineWidth=w;
  }
  function aura(ctx,s,sec){
    if(!pedalOn||!drone)return;
    const breath=.5+.5*Math.sin(sec*.5);
    ctx.save();ctx.globalCompositeOperation="lighter";
    for(let i=0;i<14;i++){
      const r=s*(.10+i*.014+breath*.017);
      ctx.beginPath();ctx.ellipse(0,0,r,r*.94,sec*.025,0,TAU);
      lineStyle(ctx,false,.018*strength,.65);ctx.stroke();
    }
    ctx.restore();
  }

  // Filamentos: curvas ligadas às proporções harmónicas.
  function filaments(ctx,ps,p,s,fade){
    const total=ps.length, count=Math.max(2,Math.floor((32+82*density)/total));
    const time=p*TAU, stretch=clamp(Math.pow(root()/55,.12),.82,1.30);
    for(const d of ps){
      const n=d.n,i=d.i,lv=layerGain.get(n)??1;
      const shape=2+Math.min(18,Math.log2(n+1)*1.7);
      const orient=i*1.11+time*rotation*.055;
      const cs=Math.cos(orient),sn=Math.sin(orient);
      const size=s*(.63+.23*n/(n+reference))*stretch;
      for(let k=0;k<count;k++){
        const z=(k-(count-1)/2)/Math.max(count,1);
        const strand=z*.86, shift=time*.032+i*.61+z*.44;
        const radius=size*(.88+.23*z);
        const points=Math.floor(120+60*density);
        ctx.beginPath();
        for(let j=0;j<=points;j++){
          const a=j/points*TAU*1.10;
          const fine=Math.sin(a*shape+d.phase*.55+strand*2);
          const twist=a*.20+shift+strand*.35;
          let x=radius*(.75*Math.sin(a*2+twist)+.35*Math.cos(a*3.0+shift*1.7+strand*2)+.10*fine);
          let y=radius*(.66*Math.cos(a+twist*1.15)+.37*Math.sin(a*2.0-shift+strand*2.3)+.09*Math.cos(a*shape+strand*2));
          const bend=.10*Math.sin(a+shift);
          x+=radius*bend;
          const X=x*cs-y*sn,Y=x*sn+y*cs;
          if(j===0)ctx.moveTo(X,Y);else ctx.lineTo(X,Y);
        }
        const alpha=fade*strength*(.20+.20*d.flash)*(.75+.25*lv)*(d.hot?1.8:1);
        lineStyle(ctx,d.hot&&k%4===0,alpha,weight*(.75+(k%7===0?.60:0)));ctx.stroke();
      }
      // Pontos de energia nas trajetórias.
      if(d.flash>.09){
        const a=time*n*.18+i, x=size*.56*Math.sin(a)*cs,y=size*.56*Math.sin(a)*sn;
        const glow=ctx.createRadialGradient(x,y,0,x,y,9+12*d.flash);
        glow.addColorStop(0,"rgba("+colorOf(d.hot)+","+(.32*d.flash*strength)+")");
        glow.addColorStop(1,"rgba("+colorOf(d.hot)+",0)");
        ctx.fillStyle=glow;ctx.fillRect(x-25,y-25,50,50);
      }
    }
  }

  // Interferência: linhas de nível de um campo de ondas sobrepostas.
  function interference(ctx,ps,p,s,fade){
    const nx=Math.floor((ps.length>16?44:62)+density*23),ny=nx;
    const span=s*1.84, step=span/nx;
    const data=new Float32Array((nx+1)*(ny+1));
    const rootScale=clamp(Math.pow(root()/55,.26),.8,1.9);
    const waves=ps.map(d=>{
      const a=d.i*2.399963, k=(6.5+Math.log2(d.n+1)*3.1)*rootScale;
      return {x:Math.cos(a),y:Math.sin(a),k,phase:d.phase*TAU,amp:.70+.30*d.flash};
    });
    for(let y=0;y<=ny;y++)for(let x=0;x<=nx;x++){
      const X=2*x/nx-1,Y=2*y/ny-1,r=Math.hypot(X,Y);
      let value=0;
      for(const q of waves){
        value+=q.amp*Math.sin(q.k*(q.x*X+q.y*Y+.32*r)+q.phase);
      }
      data[y*(nx+1)+x]=value/Math.sqrt(waves.length);
    }
    const hot=ps.some(d=>d.hot);
    const levels=10+Math.round(density*8);
    for(let z=0;z<levels;z++){
      const target=-1.85+3.7*z/(levels-1);
      ctx.beginPath();
      for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){
        const i=y*(nx+1)+x;
        const v=[data[i],data[i+1],data[i+nx+2],data[i+nx+1]];
        const pts=[[x,y],[x+1,y],[x+1,y+1],[x,y+1]],hits=[];
        // Marching squares: localizar as interseções com o nível.
        for(let k=0;k<4;k++){
          const j=(k+1)%4;
          if((v[k]<target)===(v[j]<target))continue;
          const t=(target-v[k])/(v[j]-v[k]);
          hits.push([pts[k][0]+(pts[j][0]-pts[k][0])*t,
                     pts[k][1]+(pts[j][1]-pts[k][1])*t]);
        }
        for(let k=0;k+1<hits.length;k+=2){
          const a=hits[k],b=hits[k+1];
          // Velatura circular para evitar um quadrado rígido.
          const X=(a[0]+b[0])/nx-1,Y=(a[1]+b[1])/ny-1;
          if(X*X+Y*Y>1.0)continue;
          ctx.moveTo(a[0]*step-span/2,a[1]*step-span/2);
          ctx.lineTo(b[0]*step-span/2,b[1]*step-span/2);
        }
      }
      lineStyle(ctx,hot&&z%7===0,strength*fade*(z%4===0?.92:.55),weight*.95);ctx.stroke();
    }
  }

  // Ressonância: cada evento emite ondas que se expandem e dissipam.
  function resonance(ctx,ps,p,s,fade){
    const ns=list(),sec=cycleSec(),memory=1.1+trails*1.5;
    for(const d of ps){
      const n=d.n,i=d.i,current=Math.floor(p*n+1e-9);
      const a=i*2.399963+p*rotation*.12;
      const x=s*.20*Math.cos(a),y=s*.20*Math.sin(a);
      const count=Math.max(1,Math.min(7,Math.max(1,Math.floor(56/ps.length)),Math.ceil(memory*n/sec)));
      for(let k=0;k<count;k++){
        const event=current-k,age=Math.max(0,(p-event/n)*sec);
        if(age>memory)continue;
        const hot=playing&&isCoincidence(n,event,ns);
        const radius=s*(.05+.77*age/memory);
        const opacity=Math.exp(-age/(memory*.43))*strength*fade;
        const lobes=Math.min(34,Math.max(3,n));
        const threads=Math.max(2,Math.min(3+Math.round(density*4),Math.floor(115/(ps.length*count))));
        for(let j=0;j<threads;j++){
          ctx.beginPath();
          const rr=radius+j*1.6;
          for(let k=0;k<=180;k++){
            const t=k/180*TAU;
            const r=rr*(1+.055*Math.sin(lobes*t+event*.17+j*.23));
            const X=x+r*Math.cos(t+a),Y=y+r*Math.sin(t+a);
            if(k===0)ctx.moveTo(X,Y);else ctx.lineTo(X,Y);
          }
          lineStyle(ctx,hot,opacity*.64,weight*.95);ctx.stroke();
        }
      }
    }
  }

  function draw(){
    if(!artistic.includes(mode)){drawLegacyV5();return;}
    const ctx=drawingContext,ns=picked(),p=pos(),s=Math.min(width,height)*.49;
    const fade=playing?Math.sqrt(1-trails*.88):1;
    ctx.save();
    ctx.globalCompositeOperation="source-over";
    ctx.fillStyle=clearArt||!playing?"#080808":"rgba(8,8,8,"+(1-trails*.88)+")";
    ctx.fillRect(0,0,width,height);clearArt=false;
    if(!ns.length){ctx.restore();return;}
    ctx.translate(width/2,height/2);
    ctx.lineCap="round";ctx.lineJoin="round";
    ctx.globalCompositeOperation="lighter";
    const ps=pulseData(ns,p);
    aura(ctx,s,p*cycleSec());
    if(mode==="Filamentos")filaments(ctx,ps,p,s,fade);
    if(mode==="Interferência")interference(ctx,ps,p,s,fade);
    if(mode==="Ressonância")resonance(ctx,ps,p,s,fade);
    ctx.restore();
  }

window.setup = setup;
window.draw = draw;
})();
