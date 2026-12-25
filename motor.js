/* Motor: pantalla de 160x192 píxeles anchos y 4 colores, texto en alta resolución, sonido y mandos. */
'use strict';
const ANCHO=160, ALTO=192;
const N=0, B=1, V=2, R=3;                       // negro, blanco, violeta, marrón rojizo
const PALETA=[[4,4,4],[222,218,212],[82,36,168],[122,38,14]];

const Pantalla=(()=>{
 const campo=new Uint8Array(ANCHO*ALTO), letra=new Uint8Array(320*ALTO);  // letra: 0 = transparente, color+1
 let lienzo,ctx,img,chico;
 const tabla=new Uint32Array(4), paleta=(l=PALETA)=>l.forEach(([r,g,b],i)=>tabla[i]=(255<<24|b<<16|g<<8|r)>>>0);paleta();
 const p=(x,y,c)=>{x|=0;y|=0;if(x>=0&&x<ANCHO&&y>=0&&y<ALTO)campo[y*ANCHO+x]=c};
 const rect=(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)p(x+i,y+j,c)};
 const trama=(x,y,w,h,c,d=2)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)if((x+i+(y+j))%d===0)p(x+i,y+j,c)};
 const linea=(x0,y0,x1,y1,c)=>{x0|=0;y0|=0;x1|=0;y1|=0;const dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx+dy;
  for(;;){p(x0,y0,c);if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx}if(e2<=dx){e+=dx;y0+=sy}}};
 const disco=(cx,cy,rx,ry,c)=>{for(let y=-ry;y<=ry;y++)for(let x=-rx;x<=rx;x++)if((x*x)/(rx*rx)+(y*y)/(ry*ry)<=1.02)p(cx+x,cy+y,c)};
 const ladrillos=(x,y,w,h,c,junta)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++){const f=j>>2,q=(i+(f%2?3:0))%6;p(x+i,y+j,j%4===3||q===5?N:(junta!==undefined&&(i*7+f*13)%11===0&&j%4===0?junta:c))}};
 const dibujo=(filas,x,y,espejo,mapa)=>{x=Math.round(x);y=Math.round(y);const w=filas[0].length;
  for(let j=0;j<filas.length;j++)for(let i=0;i<w;i++){const ch=filas[j][espejo?w-1-i:i];if(ch==='.'||ch===undefined)continue;p(x+i,y+j,mapa!==undefined?mapa:ch==='B'?B:ch==='V'?V:ch==='R'?R:N)}};
 /* contorno negro para que los personajes se lean sobre cualquier fondo */
 const conBorde=(filas,x,y,espejo)=>{for(const [a,b] of[[-1,0],[1,0],[0,-1]])dibujo(filas,x+a,y+b,espejo,N);dibujo(filas,x,y,espejo)};
 const inicia=c=>{lienzo=c;ctx=c.getContext('2d');chico=document.createElement('canvas');chico.width=320;chico.height=ALTO;img=chico.getContext('2d').createImageData(320,ALTO)};
 const muestra=()=>{const d=new Uint32Array(img.data.buffer);
  for(let i=0,y=0;y<ALTO;y++)for(let x=0;x<320;x++,i++){const l=letra[i];d[i]=tabla[l?l-1:campo[y*ANCHO+(x>>1)]]}
  chico.getContext('2d').putImageData(img,0,0);ctx.imageSmoothingEnabled=false;ctx.drawImage(chico,0,0,lienzo.width,lienzo.height)};
 const limpia=(c=N)=>{campo.fill(c);letra.fill(0)};
 return {campo,letra,paleta,p,rect,trama,linea,disco,ladrillos,dibujo,conBorde,inicia,muestra,limpia};
})();

/* ---------- letra de 5x7, engrosada como la del Atari ---------- */
const Letra=(()=>{
 const h='0000000000 00005f0000 0007000700 147f147f14 242a7f2a12 2313086462 3649562050 0008070300 001c224100 0041221c00 2a1c7f1c2a 08083e0808 0080703000 0808080808 0000606000 2010080402 '+
 '3e5149453e 00427f4000 7249494946 2141494d33 1814127f10 2745454539 3c4a494931 4121110907 3649494936 464949291e 0000140000 0040340000 0008142241 1414141414 0041221408 0201590906 '+
 '3e415d594e 7c1211127c 7f49494936 3e41414122 7f4141413e 7f49494941 7f09090901 3e41415173 7f0808087f 00417f4100 2040413f01 7f08142241 7f40404040 7f021c027f 7f0408107f 3e4141413e '+
 '7f09090906 3e4151215e 7f09192946 2649494932 03017f0103 3f4040403f 1f2040201f 3f4038403f 6314081463 0304780403 6159494d43 007f414141 0204081020 004141417f 0402010204 4040404040 '+
 '0003070800 2054547840 7f28444438 3844444428 384444287f 3854545418 00087e0902 18a4a49c78 7f08040478 00447d4000 2040403d00 7f10284400 00417f4000 7c04780478 7c08040478 3844444438 '+
 'fc18242418 18242418fc 7c08040408 4854545424 04043f4424 3c4040207c 1c2040201c 3c4030403c 4428102844 4c9090907c 4464544c44';
 const g=h.split(' ').map(s=>s.match(/../g).map(x=>parseInt(x,16)));
 const punto=(x,y,c)=>{if(x>=0&&x<320&&y>=0&&y<ALTO)Pantalla.letra[y*320+x]=c+1};
 const signo=(ch,x,y,c)=>{
  if(ch==='«'||ch==='»'){for(let i=0;i<3;i++)for(const k of[0,3])for(const s of[-1,1])for(const e of[0,1])punto(x+(ch==='«'?i:2-i)+k+e,y+3+s*i,c);return}
  if(ch==='·'){for(const a of[2,3])for(const b of[3,4])punto(x+a,y+b,c);return}
  let vuelta=false;if(ch==='¿'){ch='?';vuelta=true}else if(ch==='¡'){ch='!';vuelta=true}
  const n=ch.normalize('NFD'),base=n[0],marca=n[1],k=g[base.charCodeAt(0)-32];if(!k)return;
  for(let i=0;i<5;i++)for(let j=0;j<8;j++){if(!(k[i]>>j&1))continue;if(marca&&base==='i'&&j===0)continue;
   const X=vuelta?4-i:i,Y=vuelta?7-j:j;punto(x+X,y+Y,c);punto(x+X+1,y+Y,c)}
  if(marca){const t=base<'a'?-1:0;
   if(marca==='\u0301'){for(const [a,b] of[[4,0],[5,0],[3,1],[4,1]])punto(x+a-1,y+b+t-(t?1:0),c)}
   else if(marca==='\u0303'){for(const [a,b] of[[1,1],[2,0],[3,1],[4,0]])for(const e of[0,1])punto(x+a+e,y+b+t-(t?1:0),c)}
   else if(marca==='\u0308'){for(const a of[1,4])for(const e of[0,1])punto(x+a+e,y+t,c)}}
 };
 const escribe=(t,x,y,c=B,max=1e9)=>{let i=0;for(const ch of t){if(i>=max)break;signo(ch,x+i*8,y,c);i++}};
 const centro=(t,y,c=B,max)=>escribe(t,160-[...t].length*4,y,c,max);
 const parte=(t,n)=>{const o=[];for(const trozo of t.split('\n')){let l='';for(const w of trozo.split(' ')){if((l+' '+w).trim().length>n){o.push(l);l=w}else l=(l+' '+w).trim()}o.push(l)}return o};
 /* título grande en el campo de píxeles anchos */
 const grande=(t,x,y,c,ex=2,ey=3)=>{[...t].forEach((ch,i)=>{const k=g[ch.charCodeAt(0)-32];for(let a=0;a<5;a++)for(let b=0;b<7;b++)if(k[a]>>b&1)Pantalla.rect(x+i*6*ex+a*ex,y+b*ey,ex,ey,c)})};
 return {escribe,centro,parte,grande};
})();

/* ---------- sonido: ondas cuadradas y ruido, como el chip POKEY ---------- */
const Sonido=(()=>{
 let ctx,sal,mus,ruidoB,activo=true,tema=false,cual=0,prox=0,paso=0,prisa=1;
 const semis={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
 const hz=n=>{const m=/^([A-G])(#?)(\d)$/.exec(n);return m?440*2**((semis[m[1]]+(m[2]?1:0)+(m[3]-4)*12-9)/12):0};
 const A=('D4 - F4 A4 - G4|F4 - E4 D4 - -|C4 - E4 G4 - F4|E4 - D4 C4 - -|D4 - F4 A4 - D5|C5 - A4 F4 - A4|G4 - E4 C#4 - E4|D4 - - - - -').split('|');
 const Bb=('A4 - A4 D5 - C5|A#4 - A4 G4 - -|G4 - G4 C5 - A#4|A4 - G4 F4 - -|F4 - G4 A4 - F4|E4 - F4 G4 - E4|F4 E4 D4 C#4 - E4|D4 - - A3 - -').split('|');
 const aA=['D3 A3 F3','D3 A3 F3','C3 G3 E3','C3 G3 E3','D3 A3 F3','F3 C4 A3','A2 E3 C#3','D3 A3 F3'], aB=['D3 A3 F3','G2 D3 A#3','C3 G3 E3','F3 C4 A3','D3 A3 F3','C3 G3 E3','A2 E3 C#3','D3 A3 F3'];
 const silencio=Array(8).fill('- - - - - -');
 /* segundo tema: canción de mar para el Infierno */
 const C=('A4 - A4 A4 - F4|G4 - G4 G4 - E4|F4 - A4 D5 - C5|A4 - G4 E4 - -|A4 - A4 A4 - F4|G4 - A4 A#4 - G4|F4 - E4 D4 - C#4|D4 - - D4 - -').split('|');
 const D=('D5 - D5 C5 - A4|C5 - A4 G4 - -|A4 - C5 D5 - C5|A4 - G4 F4 - -|D5 - D5 C5 - A4|A#4 - G4 E4 - G4|A4 - F4 E4 - C#4|D4 - - D4 - -').split('|');
 const aC=['D3 A3 F3','C3 G3 E3','D3 A3 F3','A2 E3 C#3','D3 A3 F3','G2 D3 A#3','A2 E3 C#3','D3 A3 F3'], aD=['D3 A3 F3','F3 C4 A3','D3 A3 F3','C3 G3 E3','A#2 F3 D3','G2 D3 A#3','A2 E3 C#3','D3 A3 F3'];
 /* tercer tema: la tormenta */
 const E=('D4 E4 F4 E4 D4 A3|A#3 C4 D4 C4 A#3 A3|D4 E4 F4 G4 A4 F4|E4 - C#4 A3 - -|D4 E4 F4 E4 D4 A3|A#3 D4 F4 A#4 A4 G4|A4 G4 F4 E4 D4 C#4|D4 - - D4 - -').split('|');
 const F=('A4 - D5 C5 - A4|A#4 - G4 D4 - -|G4 - C5 A#4 - G4|A4 - F4 C4 - -|D5 - D5 E5 - D5|C#5 - A4 E4 - G4|F4 E4 D4 A4 G4 E4|D4 - - D4 - -').split('|');
 const aE=['D3 A3 F3','A#2 F3 D3','D3 A3 F3','A2 E3 C#3','D3 A3 F3','A#2 F3 D3','A2 E3 C#3','D3 A3 F3'], aF=['D3 A3 F3','G2 D3 A#3','C3 G3 E3','F3 C4 A3','A#2 F3 D3','A2 E3 C#3','A2 E3 C#3','D3 A3 F3'];
 /* cuarto tema: marcha de la batería */
 const G=('D4 D4 D4 F4 - D4|A4 - G4 F4 - -|C4 C4 C4 E4 - C4|G4 - F4 E4 - -|D4 D4 D4 F4 - A4|D5 - C5 A#4 - A4|G4 - E4 A4 - C#4|D4 - - D4 - -').split('|');
 const H=('F4 - A4 C5 - A4|A#4 - A4 G4 - -|E4 - G4 A#4 - G4|A4 - G4 F4 - -|D5 - A4 F4 - A4|C5 - G4 E4 - G4|A4 A4 G4 E4 F4 C#4|D4 - - D4 - -').split('|');
 const aG=['D3 A3 F3','F3 C4 A3','C3 G3 E3','A2 E3 C#3','D3 A3 F3','G2 D3 A#3','A2 E3 C#3','D3 A3 F3'], aH=['F3 C4 A3','G2 D3 A#3','C3 G3 E3','F3 C4 A3','D3 A3 F3','C3 G3 E3','A2 E3 C#3','D3 A3 F3'];
 /* quinto tema: el barranco. Notas largas y un bajo que gotea */
 const I=('D4 - - A4 - -|G4 - F4 E4 - -|D4 - - C5 - A4|G4 - - E4 - -|F4 - - A4 - D5|C5 - A4 G4 - F4|E4 - G4 C#4 - E4|D4 - - - - -').split('|');
 const J=('D5 - C5 A4 - -|A#4 - A4 F4 - -|G4 A4 A#4 A4 - G4|A4 - - E4 - -|D5 - C5 A4 - F4|G4 - A#4 D5 - A#4|A4 - G4 E4 - C#4|D4 - - - - -').split('|');
 const aI=['D3 F3 A3','C3 E3 G3','D3 F3 A3','C3 E3 G3','A#2 D3 F3','F3 A3 C4','A2 C#3 E3','D3 F3 A3'], aJ=['D3 F3 A3','A#2 D3 F3','G2 A#2 D3','A2 C#3 E3','D3 F3 A3','G2 A#2 D3','A2 C#3 E3','D3 F3 A3'];
 /* sexto tema: el pueblo vacío. De puntillas, con silencios, y una campana al fondo */
 const M1=('D4 - A4 - F4 -|- D4 - E4 - -|C4 - G4 - E4 -|- C4 - D4 - -|A#3 - F4 - D4 -|- A#3 - C4 - D4|E4 - C#4 A3 - C#4|D4 - - - - -').split('|');
 const M2=('A4 - A4 G4 - F4|E4 - - A4 - -|G4 - G4 F4 - E4|D4 - - G4 - -|F4 - A4 D5 - A4|A#4 - G4 E4 - -|A4 - E4 G4 F4 E4|D4 - - D5 - -').split('|');
 const aM1=['D3 A3 F3','D3 A3 F3','C3 G3 E3','C3 G3 E3','A#2 F3 D3','G2 D3 A#3','A2 E3 C#3','D3 A3 F3'], aM2=['D3 A3 F3','A2 E3 C#3','C3 G3 E3','G2 D3 A#3','D3 A3 F3','G2 D3 A#3','A2 E3 C#3','D3 A3 F3'];
 /* séptimo tema: el carillón. Arpegios de campana en compás de vals */
 const N1=('A4 C5 E5 A4 C5 E5|G4 B4 E5 G4 B4 E5|F4 A4 D5 F4 A4 D5|E4 G#4 B4 E4 - -|A4 C5 E5 A4 C5 F5|G4 C5 E5 D5 - B4|C5 - A4 G#4 - B4|A4 - - - - -').split('|');
 const N2=('E5 - E5 D5 - C5|B4 - C5 D5 - -|C5 - C5 B4 - A4|G#4 - A4 B4 - -|E5 - A5 G5 - E5|F5 - D5 B4 - D5|C5 - A4 B4 - G#4|A4 - - A5 - -').split('|');
 const aN1=['A2 E3 C3','E3 B3 G3','D3 A3 F3','E3 B3 G#3','A2 E3 C3','C3 G3 E3','E3 B3 G#3','A2 E3 C3'], aN2=['A2 E3 C3','G2 D3 B2','F2 C3 A2','E3 B3 G#3','A2 E3 C3','D3 A3 F3','E3 B3 G#3','A2 E3 C3'];
 /* octavo tema: el faro. El bajo late en morse, S.O.S., y la melodía sube peldaño a peldaño */
 const O1=('D4 - - F4 - A4|D5 - - C5 - A4|A#4 - - G4 - D4|A4 - - - - -|D4 - - F4 - A4|D5 - - E5 - F5|E5 - C#5 A4 - C#5|D5 - - - - -').split('|');
 const O2=('F5 - E5 D5 - A4|C5 - - A4 - F4|G4 - A4 A#4 - D5|C#5 - - A4 - -|F5 - E5 D5 - F5|G5 - F5 E5 - C5|D5 - A#4 A4 - C#5|D5 - - D4 - -').split('|');
 const aO1=['D3 A3 D3','D3 A3 F3','G2 D3 A#2','A2 E3 C#3','D3 A3 D3','A#2 F3 D3','A2 E3 C#3','D3 A3 F3'], aO2=['D3 A3 F3','F3 C4 A3','G2 D3 A#3','A2 E3 C#3','A#2 F3 D3','C3 G3 E3','A2 E3 C#3','D3 A3 F3'];
 const TEMAS=[[[A,aA],[Bb,aB],[silencio,aA],[A,aA],[Bb,aB],[silencio,aB]],[[C,aC],[C,aC],[D,aD],[silencio,aC],[D,aD],[C,aC]],[[E,aE],[E,aE],[F,aF],[silencio,aE],[F,aF],[E,aE]],[[G,aG],[G,aG],[H,aH],[silencio,aG],[H,aH],[G,aG]],[[I,aI],[I,aI],[J,aJ],[silencio,aI],[J,aJ],[silencio,aJ]],[[M1,aM1],[M1,aM1],[M2,aM2],[silencio,aM1],[M2,aM2],[M1,aM1]],[[N1,aN1],[N2,aN2],[silencio,aN1],[N1,aN1],[N2,aN2],[silencio,aN2]],[[O1,aO1],[O1,aO1],[O2,aO2],[silencio,aO1],[O2,aO2],[O1,aO1]]];
 /* El iPhone solo deja sonar tras un toque completo y calla el audio web en modo silencio, salvo que
    también suene un <audio>: por eso se llama en cada toque y se acompaña de una pista muda. */
 let muda;
 function pistaMuda(){const n=8000,b=new DataView(new ArrayBuffer(44+n*2)),s=(p,t)=>[...t].forEach((c,i)=>b.setUint8(p+i,c.charCodeAt(0)));
  s(0,'RIFF');b.setUint32(4,36+n*2,true);s(8,'WAVEfmt ');b.setUint32(16,16,true);b.setUint16(20,1,true);b.setUint16(22,1,true);b.setUint32(24,8000,true);b.setUint32(28,16000,true);b.setUint16(32,2,true);b.setUint16(34,16,true);s(36,'data');b.setUint32(40,n*2,true);
  const a=document.createElement('audio');a.loop=true;a.setAttribute('playsinline','');a.src=URL.createObjectURL(new Blob([b.buffer],{type:'audio/wav'}));return a}
 function inicia(){
  try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
  try{muda??=pistaMuda();if(muda.paused&&!document.hidden)muda.play()?.catch?.(()=>{})}catch(e){}
  try{
   if(!ctx){
    ctx=new (window.AudioContext||window.webkitAudioContext)();sal=ctx.createGain();sal.gain.value=.5;sal.connect(ctx.destination);mus=ctx.createGain();mus.gain.value=.34;mus.connect(sal);
    ruidoB=ctx.createBuffer(1,ctx.sampleRate/2,ctx.sampleRate);const d=ruidoB.getChannelData(0);let v=0;for(let i=0;i<d.length;i++){if(i%5===0)v=Math.random()*2-1;d[i]=v}}
   if(ctx.state!=='running')ctx.resume()?.catch?.(()=>{});
  }catch(e){console.warn('Sin sonido',e)}
 }
 function nota(f,t,d,vol,dest,f1,tipo='square'){const o=ctx.createOscillator(),g=ctx.createGain();o.type=tipo;o.frequency.setValueAtTime(f,t);if(f1)o.frequency.linearRampToValueAtTime(f1,t+d);
  g.gain.setValueAtTime(vol,t);g.gain.setValueAtTime(vol,t+d*.6);g.gain.linearRampToValueAtTime(0.0001,t+d);o.connect(g).connect(dest);o.start(t);o.stop(t+d+.02)}
 function ruido(t,d,vol,dest,vel=1){const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=ruidoB;s.playbackRate.value=vel;g.gain.setValueAtTime(vol,t);g.gain.linearRampToValueAtTime(.0001,t+d);s.connect(g).connect(dest);s.start(t,0,d+.05)}
 const ef={
  salto:t=>nota(220,t,.16,.2,sal,520),
  cambia:t=>{nota(660,t,.05,.14,sal);nota(880,t+.05,.07,.14,sal)},
  paso:t=>ruido(t,.03,.05,sal,.5),
  pop:t=>nota(500+Math.random()*900,t,.035,.13,sal,200),
  maquina:t=>[330,392,494,659].forEach((f,i)=>nota(f,t+i*.06,.07,.16,sal)),
  timon:t=>nota(90,t,.12,.18,sal,140,'sawtooth'),
  trampilla:t=>{ruido(t,.25,.3,sal,.35);nota(70,t,.25,.25,sal,45)},
  cierra:t=>{ruido(t,.14,.35,sal,.3);nota(60,t,.14,.3,sal,40)},
  eh:t=>{nota(300,t,.1,.22,sal,420);nota(420,t+.12,.16,.22,sal,300)},
  no:t=>nota(130,t,.14,.18,sal,100),
  hueso:t=>nota(900,t,.35,.1,sal,180,'triangle'),
  golpe:t=>ruido(t,.1,.25,sal,.6),
  pagina:t=>['D5','F5','A5','D6'].forEach((n,i)=>nota(hz(n)||1175,t+i*.08,.1,.16,sal)),
  muere:t=>{[392,370,330,262,196].forEach((f,i)=>nota(f,t+i*.11,.12,.22,sal));ruido(t,.2,.25,sal,.5)},
  gana:t=>['D4','F4','A4','D5','A4','D5'].forEach((n,i)=>nota(hz(n),t+i*.13,i===5?.5:.12,.2,sal)),
  punto:t=>nota(988,t,.06,.14,sal),
  bomba:t=>{nota(110,t,.16,.16,sal,160,'triangle');ruido(t+.16,.14,.1,sal,.9)},
  agua:t=>ruido(t,.22,.2,sal,1.3),
  burbuja:t=>nota(500,t,.07,.09,sal,900,'triangle'),
  aire:t=>{nota(740,t,.06,.17,sal);nota(740,t+.1,.06,.17,sal)},
  respira:t=>ruido(t,.16,.12,sal,1.8),
  llave:t=>['A5','D6','F6'].forEach((n,i)=>nota(hz(n),t+i*.07,.09,.15,sal)),
  ancla:t=>{for(let i=0;i<9;i++)ruido(t+i*.07,.05,.24,sal,.7);nota(60,t+.6,.6,.3,sal,34)},
  rueda:t=>ruido(t,.09,.2,sal,.28),
  cruje:t=>nota(95,t,.4,.14,sal,62,'sawtooth'),
  gancho:t=>{ruido(t,.05,.16,sal,1.6);nota(300,t,.16,.13,sal,980,'triangle');nota(1240,t+.16,.04,.16,sal)},
  chispas:t=>{for(let i=0;i<4;i++)nota(1500+Math.random()*900,t+i*.05,.025,.09,sal,500)},
  trueno:t=>{ruido(t,.08,.4,sal,1.7);ruido(t+.07,.48,.34,sal,.3);nota(58,t+.05,.7,.26,sal,30)},
  ola:t=>{ruido(t,.45,.16,sal,.8);ruido(t+.2,.4,.14,sal,1.2)},
  caja:t=>ruido(t,.08,.13,sal,.4),
  tapa:t=>{ruido(t,.12,.3,sal,.3);nota(120,t,.12,.25,sal,60);[523,659,784].forEach((f,i)=>nota(f,t+.14+i*.08,.09,.17,sal))},
  /* campanas: golpe y cola larga; la grande suena honda y la chica, aguda */
  grave:t=>{nota(196,t,.75,.3,sal,193,'triangle');nota(393,t,.4,.1,sal,390);nota(523,t,.12,.08,sal)},
  media:t=>{nota(494,t,.65,.28,sal,490,'triangle');nota(988,t,.34,.08,sal,982);nota(1245,t,.1,.06,sal)},
  bota:t=>nota(170,t,.2,.2,sal,520,'triangle'),
  quema:t=>{ruido(t,.3,.22,sal,1.5);nota(140,t,.16,.12,sal,70,'sawtooth')},
  aguda:t=>{nota(880,t,.6,.26,sal,874,'triangle');nota(1760,t,.3,.07,sal,1750);nota(2217,t,.08,.06,sal)},
  mecha:t=>ruido(t,.4,.14,sal,1.9),
  canon:t=>{ruido(t,.48,.5,sal,.35);ruido(t,.12,.4,sal,1.2);nota(82,t,.6,.4,sal,28);nota(55,t+.05,.8,.3,sal,24,'triangle')},
  murci:t=>{nota(2100,t,.05,.07,sal,2700);nota(2500,t+.09,.05,.07,sal,1900)},
  murcis:t=>{for(let i=0;i<7;i++)nota(1700+((i*577)%1100),t+.1+i*.07,.05,.08,sal,2600-((i*331)%900))},
  cascada:t=>{ruido(t,.46,.15,sal,.7);ruido(t+.1,.4,.08,sal,1.7)},
  remolino:t=>{for(let i=0;i<8;i++)nota(520-i*50,t+i*.1,.13,.15,sal,330-i*35,'triangle');ruido(t,.48,.25,sal,.5);ruido(t+.45,.48,.3,sal,.35)},
  ave:t=>{nota(1300,t,.12,.13,sal,800,'sawtooth');nota(1250,t+.17,.2,.13,sal,620,'sawtooth')},
  gaviota:t=>{for(let i=0;i<3;i++)nota(1500-i*90,t+i*.17,.13,.11,sal,980-i*60,'sawtooth')},
  punto1:t=>nota(740,t,.16,.035,sal,738,'triangle'),
  raya:t=>nota(740,t,.5,.035,sal,738,'triangle'),
  tambor:t=>{nota(150,t,.28,.34,sal,62,'sine');ruido(t,.05,.16,sal,.45)},
  cascabel:t=>{for(let i=0;i<5;i++)nota(2500+(i%2)*420,t+i*.055,.07,.09*(1-i/7),sal)},
  aplauso:t=>{for(let i=0;i<34;i++)ruido(t+i*.045+Math.random()*.03,.035,.1*Math.sin((i+2)/37*Math.PI),sal,1.1+Math.random()*.7)},
  orden:t=>{nota(150,t,.12,.2,sal,190,'sawtooth');nota(190,t+.13,.2,.2,sal,120,'sawtooth')}
 };
 const toca=n=>{if(ctx&&activo&&ctx.state==='running')ef[n](ctx.currentTime)};
 function musica(){
  if(!ctx||ctx.state!=='running')return;
  if(!tema||!activo){prox=0;return}
  if(prox<ctx.currentTime){prox=ctx.currentTime+.05}
  while(prox<ctx.currentTime+.18){
   const partes=TEMAS[cual%TEMAS.length],d=.185/prisa,compas=paso/6|0,[mel,arm]=partes[(compas/8|0)%partes.length],c=compas%8,s=paso%6,notas=mel[c].split(' '),ac=arm[c].split(' ');
   if(notas[s]!=='-'){let l=1;while(notas[s+l]==='-')l++;nota(hz(notas[s]),prox,d*l*.92,.2,mus)}
   if(s===0||s===3)nota(hz(ac[s?1:0])/2,prox,d*2.4,.26,mus);else nota(hz(ac[s%3]),prox,d*.5,.07,mus);
   if(s===0||s===3||s===5)ruido(prox,.03,s?.05:.1,mus,s?1.4:.5);
   prox+=d;paso++;
  }
 }
 return {inicia,toca,musica,calla(){muda?.pause()},get suena(){return activo&&ctx?.state==='running'},activa(v){activo=v;if(ctx)sal.gain.value=v?.5:0},pon(v){if(v&&!tema)paso=0;tema=v},prisa(v){prisa=v},/* baja la música para que se oiga una melodía */tenue(v){if(ctx)mus.gain.value=v?.06:.34},pieza(n){if(n!==cual){cual=n;paso=0}},get activo(){return activo}};
})();

/* ---------- mandos: teclado, táctil y gamepad ---------- */
const Mandos=(()=>{
 const t=new Set(), tactil={x:0,arriba:false,abajo:false,salto:false}, cola={cambia:0,accion:0};
 const FLE=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'], WASD=['KeyA','KeyD','KeyW','KeyS'];
 const antes=[{},{}], padAntes=[{},{}];
 let alTeclear=()=>{};
 addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;if(/^(Arrow|Space)/.test(e.code))e.preventDefault();if(e.repeat)return;t.add(e.code);
  if(['Space','KeyZ','KeyX','KeyC','ShiftRight'].includes(e.code))cola.cambia++;
  if(['Enter','Space','KeyZ'].includes(e.code))cola.accion++;
  alTeclear(e.code)});
 addEventListener('keyup',e=>t.delete(e.code));addEventListener('blur',()=>t.clear());
 /* teclado: la flecha arriba sigue saltando (no hay otra tecla libre); en la pantalla y en el mando, saltar es un botón aparte */
 const teclas=([i,d,a,b])=>({x:(t.has(d)?1:0)-(t.has(i)?1:0),arriba:t.has(a),salta:t.has(a),abajo:t.has(b)});
 const junta=(...l)=>({x:Math.sign(l.reduce((s,e)=>s+e.x,0)),arriba:l.some(e=>e.arriba),salta:l.some(e=>e.salta),abajo:l.some(e=>e.abajo)});
 function pads(){const r=[{x:0},{x:0}];[...(navigator.getGamepads?.()||[])].filter(Boolean).slice(0,2).forEach((g,i)=>{const b=n=>!!g.buttons[n]?.pressed,[x=0,y=0]=g.axes;
   r[i]={x:x<-.5||b(14)?-1:x>.5||b(15)?1:0,arriba:y<-.6||b(12),salta:b(0),abajo:y>.6||b(13)};
   const c=b(1)||b(2),a=b(0)||b(9);if(c&&!padAntes[i].c)cola.cambia++;if(a&&!padAntes[i].a)cola.accion++;padAntes[i]={c,a}});return r}
 const flancos=(e,i)=>{const a=antes[i],r={...e,saltaP:e.arriba&&!a.arriba,saltoP:e.salta&&!a.salta,xP:e.x!==0&&e.x!==a.x};antes[i]=e;return r};
 function lee(dos){const [p1,p2]=pads(),tac={x:tactil.x,arriba:tactil.arriba,salta:tactil.salto,abajo:tactil.abajo};
  if(dos)return [flancos(junta(teclas(FLE),p1,tac),0),flancos(junta(teclas(WASD),p2),1)];
  return [flancos(junta(teclas(FLE),teclas(WASD),p1,p2,tac),0)]}
 const saca=k=>{const v=cola[k]>0;cola[k]=0;return v};
 return {lee,saca,tactil,cola,set alTeclear(f){alTeclear=f}};
})();
