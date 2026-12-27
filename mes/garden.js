const svg = document.querySelector('#bouquet');
let flowerParent = svg;
const ns = 'http://www.w3.org/2000/svg';
let seed = 812;
function random() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
function el(tag, attrs, parent = svg) {
  const node = document.createElementNS(ns, tag);
  Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
  parent.appendChild(node);
  return node;
}
const defs = el('defs', {});
function gradient(id, colors, radial = false) {
  const g = el(radial ? 'radialGradient' : 'linearGradient', radial ? {id, cx:'38%', cy:'30%', r:'75%'} : {id, x1:'0%', y1:'0%', x2:'85%', y2:'100%'}, defs);
  colors.forEach(([offset, color]) => el('stop', {offset, 'stop-color':color}, g));
}
gradient('sun', [['0%','#fff09a'],['35%','#f5c447'],['75%','#d89125'],['100%','#9a561c']]);
gradient('sunLight', [['0%','#ffeaa0'],['55%','#efb43e'],['100%','#aa621d']]);
gradient('disc', [['0%','#9c7137'],['50%','#68401e'],['100%','#382819']], true);
gradient('leaf', [['0%','#89954e'],['40%','#536b38'],['100%','#263c28']]);
gradient('leaf2', [['0%','#647b46'],['55%','#354e32'],['100%','#1e3528']]);
gradient('rosePetal', [['0%','#ffd0bc'],['35%','#ec8b89'],['75%','#c45165'],['100%','#823748']]);
gradient('roseInner', [['0%','#ffb7a9'],['40%','#dc707b'],['100%','#873744']]);
gradient('orchid', [['0%','#f8cde0'],['45%','#de91bd'],['78%','#b86d9e'],['100%','#864d83']]);
gradient('orchidLip', [['0%','#fff0b4'],['35%','#f2a6ca'],['75%','#a44c8b'],['100%','#723768']]);
function path(d, fill, parent = flowerParent, extra = {}) { return el('path', {d, fill, ...extra}, parent); }
function leaf(x,y,angle,scale,variant = false) {
  const g = el('g', {transform:`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}, flowerParent);
  path('M0 0 C-28 -26 -34 -70 0 -105 C31 -69 29 -27 0 0Z', `url(#${variant?'leaf2':'leaf'})`, g, {stroke:'#829052','stroke-width':.8});
  path('M0 0 Q-4 -54 0 -101', 'none', g, {stroke:'#a3a264','stroke-width':1.1,opacity:.8});
  for(let i=1;i<6;i++){
    const y0=-i*14;
    path(`M-2 ${y0} Q-13 ${y0-4} ${-20+Math.abs(i-3)*3} ${y0-15} M-2 ${y0} Q10 ${y0-5} ${20-Math.abs(i-3)*3} ${y0-17}`, 'none', g, {stroke:'#9aa064','stroke-width':.75,opacity:.55});
  }
}
function sunflower(x,y,s,rot) {
  const g=el('g',{transform:`translate(${x} ${y}) rotate(${rot}) scale(${s})`},flowerParent);
  for(let layer=0;layer<2;layer++){
    const n=layer?19:23;
    for(let i=0;i<n;i++){
      const p=el('g',{transform:`rotate(${i*360/n+(layer?8:0)})`},g);
      const r=layer?56:66;
      path(`M-5 -21 C-17 -36 -12 -${r-9} 0 -${r} C9 -${r-12} 15 -36 5 -21Z`,`url(#${layer?'sunLight':'sun'})`,p,{stroke:'#b87924','stroke-width':.65});
      path(`M0 -26 Q-3 -43 0 -${r-4}`,'none',p,{stroke:'#a96521','stroke-width':.8,opacity:.55});
    }
  }
  el('circle',{r:29,fill:'url(#disc)',stroke:'#b18438','stroke-width':2},g);
  for(let i=0;i<160;i++){
    const a=i*2.39996, r=26*Math.sqrt((i+.5)/160);
    el('ellipse',{cx:Math.cos(a)*r,cy:Math.sin(a)*r,rx:1.45,ry:1.05,transform:`rotate(${i*137.5} ${Math.cos(a)*r} ${Math.sin(a)*r})`,fill:i%3?'#bd8742':'#49301b',opacity:.9},g);
  }
}
function rose(x,y,s,rot) {
  const g=el('g',{transform:`translate(${x} ${y}) rotate(${rot}) scale(${s})`},flowerParent);
  path('M-38 13 Q-42 37 -10 43 L0 52 12 39 Q40 33 39 9Z','url(#leaf)',g);
  el('ellipse',{rx:43,ry:39,fill:'#aa4658'},g);
  for(let layer=0;layer<4;layer++){
    const count=[7,6,5,4][layer], radius=[38,29,20,11][layer];
    for(let i=0;i<count;i++){
      const p=el('g',{transform:`rotate(${i*360/count+layer*31})`},g);
      path(`M-${radius*.68} -${radius*.35} Q-${radius*.86} -${radius*1.1} 0 -${radius} Q${radius*.68} -${radius*1.13} ${radius*.8} -${radius*.48} Q0 -${radius*.72} -${radius*.68} -${radius*.35}Z`,`url(#${layer>1?'roseInner':'rosePetal'})`,p,{stroke:'#a24a58','stroke-width':.8});
    }
  }
  path('M-6 1 Q-9 -9 2 -8 Q12 -3 4 5 Q-2 9 -4 3 Q-5 -2 2 -2','none',g,{stroke:'#f4a298','stroke-width':2});
}
function orchid(x,y,s,rot) {
  const g=el('g',{transform:`translate(${x} ${y}) rotate(${rot}) scale(${s})`},flowerParent);
  const petals=[[-145,.8],[145,.8],[0,.85],[-65,1],[65,1]];
  petals.forEach(([a,k],i)=>{
    const p=el('g',{transform:`rotate(${a}) scale(${k})`},g);
    const d=i<3?'M0 4 C-16 -12 -17 -37 0 -55 C18 -38 19 -13 0 4Z':'M0 4 C-17 -2 -35 -25 -19 -43 C-6 -58 17 -48 22 -32 C28 -16 11 -3 0 4Z';
    path(d,'url(#orchid)',p,{stroke:'#c17ba7','stroke-width':.9});
    for(let j=-2;j<=2;j++){
      path(`M0 0 Q${j*5} -20 ${j*5} ${-38+Math.abs(j)*3}`,'none',p,{stroke:'#a45792','stroke-width':.75,opacity:.65});
    }
  });
  path('M-7 -4 Q-18 2 -12 14 Q-6 26 0 29 Q8 23 13 13 Q19 1 7 -4 Q0 3 -7 -4Z','url(#orchidLip)',g,{stroke:'#a35287','stroke-width':1});
  path('M-5 2 Q0 9 5 2 L3 13 Q0 17 -3 13Z','#f7d482',g);
  el('ellipse',{cx:0,cy:-4,rx:5,ry:7,fill:'#f7cbd9'},g);
}

// Flores de acompañamiento, más pequeñas que las flores principales.
gradient('lavender', [['0%','#d6b7f4'],['45%','#9e80d4'],['100%','#604797']]);
gradient('bluePetal', [['0%','#d2e8ff'],['55%','#83b4e8'],['100%','#527bbb']]);
function forgetMeNot(x,y,s,rot){
  const g=el('g',{transform:`translate(${x} ${y}) rotate(${rot}) scale(${s})`},flowerParent);
  for(let i=0;i<5;i++){
    const p=el('g',{transform:`rotate(${i*72})`},g);
    el('ellipse',{cx:0,cy:-10,rx:7.5,ry:10,fill:'url(#bluePetal)',stroke:'#85ade0','stroke-width':.6},p);
  }
  el('circle',{r:4.5,fill:'#f6d982'},g);
}
function lavenderSprig(x,y,s,rot){
  const g=el('g',{transform:`translate(${x} ${y}) rotate(${rot}) scale(${s})`},flowerParent);
  path('M0 10 Q-3 -26 0 -65','none',g,{stroke:'#718d72','stroke-width':2});
  for(let i=0;i<7;i++){
    for(const side of [-1,1]){
      const p=el('g',{transform:`translate(${side*(4-i*.35)} ${-i*8}) rotate(${side*35})`},g);
      el('ellipse',{rx:4.5-i*.28,ry:7-i*.3,fill:'url(#lavender)',stroke:'#7662a4','stroke-width':.5},p);
    }
  }
}
function babyBreath(x,y,s,rot){
  const g=el('g',{transform:`translate(${x} ${y}) rotate(${rot}) scale(${s})`},flowerParent);
  const tips=[[-20,-22],[-11,-35],[1,-43],[15,-34],[23,-18],[0,-20]];
  tips.forEach(([tx,ty])=>{
    path(`M0 12 Q${tx*.35} -8 ${tx} ${ty}`,'none',g,{stroke:'#7b977d','stroke-width':1.25});
    for(let i=0;i<5;i++){
      const a=i*Math.PI*2/5;
      el('circle',{cx:tx+Math.cos(a)*3.3,cy:ty+Math.sin(a)*3.3,r:2.7,fill:'#f8ebd9'},g);
    }
    el('circle',{cx:tx,cy:ty,r:1.7,fill:'#e7c780'},g);
  });
}
gradient('tulipPetal', [['0%','#ffd0b4'],['45%','#f48e83'],['100%','#ad4d68']]);
gradient('lilyPetal', [['0%','#fff1ce'],['48%','#ffc79e'],['100%','#d78173']]);
gradient('daffPetal', [['0%','#fff8ce'],['65%','#f3dc88'],['100%','#dfb65c']]);
function tulip(x,y,s,rot){
  const g=el('g',{transform:`translate(${x} ${y}) rotate(${rot}) scale(${s})`},flowerParent);
  path('M0 12 C-20 6 -28 -15 -22 -39 Q-9 -36 0 -23 Q10 -40 23 -40 C28 -14 19 6 0 12Z','url(#tulipPetal)',g,{stroke:'#cb7974','stroke-width':1});
  path('M-2 10 C-17 1 -16 -21 -8 -41 Q-2 -37 1 -29 Q8 -42 14 -44 C23 -22 15 4 -2 10Z','url(#tulipPetal)',g,{stroke:'#d5857b','stroke-width':.9});
  path('M-2 8 Q-6 -9 -6 -26','none',g,{stroke:'#f8b1a0','stroke-width':1,opacity:.8});
}
function lily(x,y,s,rot){
  const g=el('g',{transform:`translate(${x} ${y}) rotate(${rot}) scale(${s})`},flowerParent);
  for(let i=0;i<6;i++){
    const p=el('g',{transform:`rotate(${i*60})`},g);
    path('M0 5 C-14 -3 -18 -23 0 -43 C14 -29 17 -9 0 5Z','url(#lilyPetal)',p,{stroke:'#d69279','stroke-width':.7});
    path('M0 0 Q-3 -17 0 -34','none',p,{stroke:'#e89a77','stroke-width':1});
    for(let j=0;j<4;j++) el('circle',{cx:j%2?4:-4,cy:-8-j*4,r:1,fill:'#b96d66'},p);
  }
  for(let i=0;i<5;i++){
    const p=el('g',{transform:`rotate(${i*72+12})`},g);
    path('M0 1 Q2 -7 0 -15','none',p,{stroke:'#e5b65f','stroke-width':1.2});
    el('ellipse',{cy:-16,rx:2.1,ry:3.4,fill:'#ac7540'},p);
  }
}
function daffodil(x,y,s,rot){
  const g=el('g',{transform:`translate(${x} ${y}) rotate(${rot}) scale(${s})`},flowerParent);
  for(let i=0;i<6;i++){
    const p=el('g',{transform:`rotate(${i*60})`},g);
    path('M-4 2 Q-18 -12 0 -31 Q17 -15 4 2Z','url(#daffPetal)',p,{stroke:'#d0b566','stroke-width':.8});
  }
  path('M-11 -5 Q-12 -13 -5 -12 Q0 -18 5 -12 Q13 -14 13 -6 Q18 0 11 5 Q10 13 3 12 Q-4 17 -8 10 Q-16 8 -11 -5Z','url(#sunLight)',g,{stroke:'#d59a36','stroke-width':1});
  el('ellipse',{rx:7,ry:6,fill:'#c48229'},g);
}
gradient('grass', [['0%','#7eaa78'],['40%','#316e62'],['100%','#122e35']]);
const mobile=matchMedia('(max-width:600px)');
// Fine blades form a softly illuminated foreground.
const grass=el('g',{opacity:'.85'});
for(let i=0;i<420;i++){
  const x=25+random()*850, h=18+random()*120, lean=(random()-.5)*75;
  path(`M${x} 625 Q${x+lean*.2} ${620-h*.65} ${x+lean} ${620-h} Q${x+lean*.5+3} ${620-h*.4} ${x+3} 625Z`,'url(#grass)',grass,{opacity:.35+random()*.6});
}
const plants=[
  {x:450,y:115,type:sunflower,s:1.2,r:8},
  {x:295,y:180,type:rose,s:1.02,r:-15},
  {x:594,y:170,type:sunflower,s:1.02,r:-16},
  {x:186,y:273,type:orchid,s:1.05,r:-23},
  {x:425,y:270,type:rose,s:1.15,r:18},
  {x:711,y:280,type:orchid,s:1.03,r:22},
  {x:545,y:363,type:rose,s:1.05,r:-12}
];
// Staggered rows fill the spaces between the larger foreground blooms.
const rows=[
  {y:205,count:10,size:.65},
  {y:292,count:12,size:.75},
  {y:373,count:13,size:.82},
  {y:452,count:12,size:.78}
];
const types=[sunflower,rose,orchid];
rows.forEach((row,ri)=>{
  for(let i=0;i<row.count;i++){
    const x=105+i*(690/(row.count-1))+(random()-.5)*25;
    const y=row.y+(random()-.5)*48;
    const s=row.size*(.8+random()*.4);
    // Leave room around the larger flowers so their shapes stay visible.
    if(plants.some(p=>Math.hypot(p.x-x,p.y-y)<(p.s+s)*31)) continue;
    plants.push({x,y,s,type:types[(i+ri*2)%3],r:(random()-.5)*45});
  }
});
plants.sort((a,b)=>a.y-b.y);
plants.forEach((p,i)=>{
  p.base=p.x+(450-p.x)*.12+(random()-.5)*35;
  p.delay=.05+random()*.8;
});
const accentLayer=el('g',{});
const gardenLayer=el('g',{});
const foregroundLayer=el('g',{});
function drawGarden(){
  accentLayer.replaceChildren();
  gardenLayer.replaceChildren();
  foregroundLayer.replaceChildren();
  grass.setAttribute('transform',mobile.matches?'scale(.58 1)':'scale(1)');
  const layout=mobile.matches?plants.map((p,i)=>{
    const row=Math.floor(i/6), col=i%6;
    const x=48+col*83+(row%2?12:-4)+Math.sin(i*2.3)*9;
    const y=95+row*58+Math.cos(i*1.7)*10;
    return {...p,x,y,base:x+(260-x)*.12,s:p.s*.78};
  }):plants;
  const width=mobile.matches?520:900;
  const accentTypes=[lavenderSprig,tulip,babyBreath,lily,forgetMeNot,daffodil,babyBreath,tulip,lily];
  const hash=n=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v);};
  for(let row=0;row<5;row++){
    const count=mobile.matches?9:18;
    for(let col=0;col<count;col++){
      const n=row*count+col;
      const x=25+(width-50)*(col+.25+hash(n)*.5)/count;
      const y=230+row*75+(hash(n+100)-.5)*40;
      // Keep the main flowers' petals and centers unobstructed.
      if(layout.some(p=>Math.hypot(p.x-x,p.y-y)<p.s*(p.type===sunflower?58:42)+14)) continue;
      const kind=accentTypes[n%accentTypes.length];
      const g=el('g',{class:'plant',style:`--delay:${.25+hash(n+200)*.7}s`},accentLayer);
      const sway=el('g',{class:'sway'},g);
      const base=x+(width/2-x)*.08;
      path(`M${base} 625 Q${x-12} ${(625+y)/2} ${x} ${y}`,'none',sway,{stroke:'#4c7765','stroke-width':2.2,opacity:.9});
      flowerParent=sway;
      const scale=(mobile.matches?.65:.78)+hash(n+300)*.28;
      const angle=(hash(n+400)-.5)*35;
      if(kind===forgetMeNot){
        kind(x,y,scale,angle);
        kind(x+13,y+15,scale*.65,angle+20);
      }else{
        kind(x,y,scale,angle);
      }
    }
  }
  layout.forEach(({x,y,base,type,s,r,delay})=>{
  const plant=el('g',{class:'plant',style:`--delay:${delay}s`},gardenLayer);
  const sway=el('g',{class:'sway'},plant);
  flowerParent=sway;
  const cx=base+(x-base)*.26;
  const d=`M${base} 625 Q${cx} ${(625+y)/2} ${x} ${y}`;
  path(d,'none',sway,{stroke:'#173b38','stroke-width':8,'stroke-linecap':'round'});
  path(d,'none',sway,{stroke:'#6f9c6d','stroke-width':3,'stroke-linecap':'round'});
  for(let j=0;j<4;j++){
    const t=.2+j*.135, u=1-t;
    const lx=u*u*base+2*u*t*cx+t*t*x;
    const ly=u*u*625+2*u*t*((625+y)/2)+t*t*y;
    leaf(lx,ly,j%2?53:-55,.48+(1-t)*.32,j%2===0);
  }
  const head=el('g',{class:'bloom'},sway);
  flowerParent=head;
  type(x,y,s,r);
  flowerParent=svg;
  });
  // Una segunda franja de flores de acompañamiento queda delante del follaje.
  const foregroundTypes=[tulip,lily,lavenderSprig,daffodil,forgetMeNot,babyBreath];
  const foregroundPoints=mobile.matches
    ? [[35,495],[105,530],[180,505],[260,525],[345,502],[425,530],[490,492],
       [65,570],[150,560],[365,560],[460,568]]
    : [[48,395],[95,470],[155,510],[225,535],[300,505],[375,540],
       [455,509],[535,542],[610,507],[680,533],[752,502],[825,466],[855,390],
       [115,560],[265,578],[635,579],[785,555]];
  foregroundPoints.forEach(([x,y],i)=>{
    // Desplazar ligeramente las flores nuevas si taparían una flor principal.
    const clear=layout.every(p=>Math.hypot(p.x-x,p.y-y)>p.s*(p.type===sunflower?55:38)+12);
    if(!clear) return;
    const g=el('g',{class:'plant',style:`--delay:${.35+(i%5)*.09}s`},foregroundLayer);
    const sway=el('g',{class:'sway'},g);
    path(`M${x+(width/2-x)*.04} 625 Q${x-8} ${(625+y)/2} ${x} ${y}`,'none',sway,{stroke:'#719779','stroke-width':2.8});
    flowerParent=sway;
    const bloom=el('g',{class:'bloom'},sway);
    flowerParent=bloom;
    foregroundTypes[i%foregroundTypes.length](x,y,mobile.matches?1.05:1.22,(i%3-1)*12);
    flowerParent=svg;
  });
}
const sky=document.querySelector('.sky');
for(let i=0;i<90;i++){
  const star=document.createElement('i');
  star.className='star';
  star.style.cssText=`left:${random()*100}%;top:${random()*85}%;--speed:${2+random()*4}s;--delay:-${random()*5}s`;
  sky.appendChild(star);
}
function fitGarden(){
  svg.setAttribute('viewBox',mobile.matches?'0 0 520 620':'0 0 900 620');
  drawGarden();
}
fitGarden();
mobile.addEventListener('change',fitGarden);
const welcome=document.querySelector('#welcome');
const scene=document.querySelector('#scene');
document.querySelector('#start').addEventListener('click',()=>{
  welcome.hidden=true;
  scene.hidden=false;
  document.querySelector('#openLetter').focus({preventScroll:true});
});
document.querySelector('#replay').addEventListener('click',()=>{
  scene.hidden=true;
  void scene.offsetWidth;
  scene.hidden=false;
});

const dialog=document.querySelector('#letterDialog');
document.querySelector('#openLetter').addEventListener('click',()=>{dialog.showModal();});
document.querySelector('#closeLetter').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog) dialog.close();});

// Música instrumental original, sintetizada localmente con Web Audio.
const musicButton=document.querySelector('#musicToggle');
let audioContext, master, reverb, timer, nextBeat=0, beat=0, playing=false;
const chords=[
  [50,57,61,66], [47,54,57,62], [43,55,59,66], [45,52,59,61],
  [50,57,61,64], [42,54,57,61], [43,50,59,66], [45,52,57,61]
];
const melody=[
  [0,0,69],[0,1.5,66],[0,2.5,64],[0,3.5,66],
  [1,0,62],[1,1,66],[1,2.5,69],
  [2,0,71],[2,1.5,69],[2,2.5,66],[2,3.5,64],
  [3,0,64],[3,2,61],[3,3,64],
  [4,0,66],[4,1,69],[4,2.5,73],
  [5,0,69],[5,1.5,66],[5,2.5,64],
  [6,0,62],[6,1,66],[6,2,69],[6,3,66],
  [7,0,64],[7,1.5,61],[7,3,64]
];
const secondsPerBeat=60/72;
function frequency(note){return 440*Math.pow(2,(note-69)/12);}
function initializeMusic(){
  const AudioAPI=window.AudioContext || window.webkitAudioContext;
  if(!AudioAPI) throw new Error('Audio no disponible');
  audioContext=new AudioAPI();
  master=audioContext.createGain();
  master.gain.value=0;
  master.connect(audioContext.destination);
  reverb=audioContext.createConvolver();
  const rate=audioContext.sampleRate, length=Math.floor(rate*2.4);
  const impulse=audioContext.createBuffer(2,length,rate);
  for(let c=0;c<2;c++){
    const data=impulse.getChannelData(c);
    for(let i=0;i<length;i++) data[i]=(Math.random()*2-1)*Math.pow(1-i/length,3)*.32;
  }
  reverb.buffer=impulse;
  const wet=audioContext.createGain();
  wet.gain.value=.28;
  reverb.connect(wet); wet.connect(master);
}
function tone(note,when,duration,volume,kind){
  const ctx=audioContext, env=ctx.createGain(), filter=ctx.createBiquadFilter();
  filter.type='lowpass';
  filter.frequency.value=kind==='pad'?850:kind==='bell'?2400:1450;
  filter.connect(env); env.connect(master); env.connect(reverb);
  const attack=kind==='pad'?.45:kind==='bell'?.025:.018;
  env.gain.setValueAtTime(.0001,when);
  env.gain.exponentialRampToValueAtTime(volume,when+attack);
  if(kind==='pad'){
    env.gain.setValueAtTime(volume,when+duration*.65);
    env.gain.exponentialRampToValueAtTime(.0001,when+duration);
  }else{
    env.gain.exponentialRampToValueAtTime(.0001,when+duration);
  }
  const harmonics=kind==='bell'?[[1,1],[2,.22],[3,.06]]:kind==='pad'?[[1,1],[1.002,.38]]:[[1,1],[2,.18],[3,.045]];
  harmonics.forEach(([ratio,level],index)=>{
    const osc=ctx.createOscillator(), gain=ctx.createGain();
    osc.type='sine'; osc.frequency.value=frequency(note)*ratio;
    gain.gain.value=level; osc.connect(gain); gain.connect(filter);
    osc.start(when); osc.stop(when+duration+.03);
    if(index===0) osc.onended=()=>{setTimeout(()=>{filter.disconnect();env.disconnect();},100);};
  });
}
function scheduleMusic(){
  if(!playing) return;
  const ctx=audioContext;
  if(nextBeat<ctx.currentTime) nextBeat=ctx.currentTime+.04;
  while(nextBeat<ctx.currentTime+.22){
    const bar=Math.floor(beat/4)%chords.length, position=beat%4, chord=chords[bar];
    if(position===0){
      chord.forEach(n=>tone(n,nextBeat,secondsPerBeat*3.95,.018,'pad'));
      tone(chord[0]-12,nextBeat,secondsPerBeat*1.7,.045,'pluck');
    }
    const order=[1,2,3,2];
    tone(chord[order[position]],nextBeat,secondsPerBeat*1.25,.036,'pluck');
    tone(chord[order[(position+1)%4]]+12,nextBeat+secondsPerBeat*.5,secondsPerBeat*.8,.014,'pluck');
    melody.filter(([b,p])=>b===bar&&Math.floor(p)===position).forEach(([,p,n])=>{
      tone(n,nextBeat+(p-position)*secondsPerBeat,secondsPerBeat*1.8,.052,'bell');
    });
    nextBeat+=secondsPerBeat;
    beat=(beat+1)%(chords.length*4);
  }
}
async function setMusic(on){
  try{
    if(on){
      if(!audioContext) initializeMusic();
      await audioContext.resume();
      if(playing) return;
      playing=true;
      const now=audioContext.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setTargetAtTime(.65,now,.12);
      nextBeat=now+.08;
      scheduleMusic();
      timer=setInterval(scheduleMusic,100);
    }else if(playing){
      playing=false; clearInterval(timer);
      const now=audioContext.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setTargetAtTime(0,now,.08);
    }
    musicButton.textContent=playing?'♫ Música encendida':'♫ Música apagada';
    musicButton.setAttribute('aria-pressed',String(playing));
  }catch{
    musicButton.textContent='Audio no disponible';
    musicButton.disabled=true;
  }
}
document.querySelector('#start').addEventListener('click',()=>setMusic(true));
musicButton.addEventListener('click',()=>setMusic(!playing));
