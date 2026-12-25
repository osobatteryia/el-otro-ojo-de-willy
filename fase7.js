/* Fase 7: el carillón. Andy y Data. Un teatro enterrado: la estrella es un arlequín gigante, la lava arde en el foso de la
   orquesta, los puentes son teclados, se bota en tambores y se trepa por un xilófono y una cuerda.
   Andy toca tres cuerdas: la azul tiende el puente izquierdo mientras tira de ella, la roja el derecho, y el águila acude
   a la campana que suena y pone allí un huevo de piedra. El arlequín es una balanza: se inclina hacia donde pesen.
   1) Con la azul y después la roja, Data llega al badajo que le falta a la campana roja. 2) Con Data a la izquierda de
   la viga, el huevo blanco rueda hasta el ojo vacío. 3) Data sube con el gancho y, a botes, cuelga el badajo.
   4) El arlequín despierta y canta cuatro notas; Andy las repite y se abre la boca. 5) Para subir hacen falta cuatro
   huevos apilados: los rojos los empuja Data desde el nido; los blancos ruedan solos si él pesa a la derecha. Junto a la
   lava se calientan y echan a volar. 6) Al despertar el arlequín se abrieron dos telones: Andy llega a botes al camerino, gatea y sale por la concha del apuntador. Entran juntos.
   Las crías que nacen vuelan al azar y matan al tocar a quien se maneja. */
'use strict';
const Fase7=(()=>{
 const P=Pantalla, K=Cueva, D=DIF*1.2;
 const PL={nicho:50,corona:56,alta:76,nido:88,viga:106,organo:126,boca:138,fondo:178};
 const X={escala:10,sube:67,azul:18,blanca:26,roja:34,pila:106,campana:140,badajo:150,pagina:17,corona:84,llega:118};
 const AZUL=[38,64], ROJO=[112,138], H=8, MAXPILA=5, HACEN=4;
 /* de cada campana cuelga una nota, y encima se posa el águila. El huevo de la roja bota en la cama y cae en NIDO */
 const PERCHA={azul:53,blanca:84,roja:140}, POSA=36, BADAJO_Y=47, NIDO=126, NOTAS=['azul','blanca','roja'], COLOR={azul:V,blanca:B,roja:R}, SUENA={azul:'grave',blanca:'media',roja:'aguda'};
 const INCUBA=4200, VAVE=1.05*D, BOTES=[0,1.8,2,2.6], CADA=38, EMPIEZA=70;
 /* sala a oscuras, marfil de vela, azul de foco y terciopelo carmesí */
 const PALETA=[[24,9,34],[255,243,212],[84,104,236],[206,34,62]];
 const entre=(a,b,v)=>Math.max(a,Math.min(b,v)), al=(a,b)=>a+Math.random()*(b-a);
 /* pasadizo: dos bocas iguales, en la cornisa de arriba y bajo el arlequín; se abre cuando él despierta */
 const BOCAS=[{x:9,y:PL.nicho},{x:86,y:PL.fondo}], TUNEL=54;
 /* cuatro notas con los tres colores y sin repetir una seguida */
 const compone=()=>{for(;;){const s=[];while(s.length<4){const n=NOTAS[Math.random()*3|0];if(n!==s.at(-1))s.push(n)}if(new Set(s).size===3)return s}};
 /* caminos del huevo: por los cuernos del gorro hasta el cascabel, o por la frente hasta el ojo vacío */
 const RUEDA={der:[[84,56],[94,57],[102,60],[107,66],[109,76]],izq:[[84,56],[74,57],[66,60],[61,66],[59,76]],ojo:[[84,56],[78,57],[73,63],[72,74],[75,89]]};

 function crea(puntos){
  const f={t:0,fin:0,avisoT:0,aviso:'',hechos:new Set(),dichos:new Set(),ganada:false,leePagina:false,pagina:false,sinAvance:0,
   huevos:[],pila:[],pollos:[],polvo:[],azul:0,rojo:0,badajo:'sitio',ojo:false,boca:0,abre:false,tilt:0,luz:null,luzT:0,seq:compone(),k:0,canta:0,camp:{azul:0,blanca:0,roja:0},
   reja:0,publico:0,cascabel:[0,0],solo:-1,ave:{x:PERCHA.blanca,y:POSA,en:'blanca',va:null,est:'posa',t:0,dir:1},fuego:[AZUL,ROJO].map(([a,b])=>({a,b,n:al(90,320),bolas:[]}))};
  const di=(s,ms=170)=>{f.aviso=s;f.avisoT=ms}, unaVez=(id,s,ms=210)=>{if(!f.dichos.has(id)){f.dichos.add(id);di(s,ms)}};
  const no=s=>{if(f.avisoT<=0||f.aviso!==s){Sonido.toca('no');di(s,200)}};
  const suma=(id,n)=>{if(!f.hechos.has(id)){f.hechos.add(id);f.sinAvance=0;puntos(n);Sonido.toca('punto')}};
  const [andy,data]=f.goonies=[new Goonie('andy',28,PL.alta,-1),new Goonie('data',20,PL.alta,1)];
  const SUELO=999, agarre=(id,x,y)=>({id,x,y,suelo:SUELO,de:null});
  const cuerda=f.cuerda={};for(const n of NOTAS)cuerda[n]=agarre(n,X[n],PL.organo-30);
  const bronce=f.bronce=agarre('bronce',X.campana,BADAJO_Y);
  f.agarres=[...NOTAS.map(n=>cuerda[n]),bronce];f.postes=[];f.pisos=[SUELO];
  const tramo=(x0,x1,y)=>({x0,x1,y}),pAzul=tramo(...AZUL,-99),pRojo=tramo(...ROJO,-99),cima=tramo(103,109,-99);
  const LONAS=[tramo(33,43,PL.alta),tramo(135,145,PL.nido)];
  f.plataformas=[tramo(4,22,PL.nicho),tramo(4,46,PL.alta),tramo(5,36,PL.organo),tramo(5,AZUL[0],PL.fondo),tramo(AZUL[1],ROJO[0],PL.fondo),tramo(ROJO[1],156,PL.fondo),tramo(64,100,PL.viga),tramo(77,99,PL.boca),tramo(110,148,PL.nido),pAzul,pRojo,cima];
  /* en la sala del órgano la escalera hace un alto: para seguir hay que volver a pulsar */
  const FIJAS=[{x:X.escala,y0:PL.alta,y1:PL.organo,puede:g=>!g.descansa||g.y<PL.organo},{x:X.escala,y0:PL.organo,y1:PL.fondo,puede:g=>!g.descansa||g.y>PL.organo},{x:X.sube,y0:PL.viga,y1:PL.fondo}],ePila={x:X.pila,y0:PL.fondo,y1:PL.fondo,pila:true};
  f.escaleras=FIJAS;
  di('DATA: ¡Un teatro! ¿Y ese arlequín?',240);

  /* ---------- por dónde se puede andar ---------- */
  f.limites=g=>{const {x,y}=g;
   if(x<47&&y>PL.alta+6&&y<=PL.organo+.01)return [7,35];
   /* por el corredor de la izquierda se cae a plomo: el arlequín y el palco lo cierran */
   if(x<62.2&&y<PL.fondo-.01)return y<=PL.alta+.01||y>PL.organo+14&&x<47?[6,61]:[47,61];
   if(y<=PL.nido+.01)return [60,146];
   if(y<PL.fondo-10)return [60,x<108.5?108:154];
   return [6,154]};
  f.cuesta=(d,g)=>g.empuja>0?.75:1;
  const lona=g=>LONAS.find(p=>p.y===g.y&&g.x>=p.x0-1&&g.x<=p.x1+1);
  const bota=(g,x)=>{g.bota=Math.min(3,(g.bota||0)+1);g.est='aire';g.vy=-BOTES[g.bota];g.vx=x*PASO;if(x)g.mira=x;Sonido.toca('tambor')};
  f.usa=(g,e)=>{
   if(lona(g)){g.bota=0;bota(g,e.x);unaVez('lona','Sigue saltando: cada bote sube más');return true}
   if(g.y===PL.viga&&g.x>=88&&!(e.x<0)){
    if(g!==data){no('ANDY: Ahí solo llega el gancho de Data');return false}
    const x0=g.x;g.est='vuela';g.k=0;g.mira=1;g.ref={x0,x1:X.llega,dura:44,get y(){const q=Math.min(1,g.k/44);return PL.viga+(PL.nido-PL.viga)*q-15*Math.sin(q*Math.PI)}};Sonido.toca('gancho');suma('gancho',100);return true}
   return false};

  /* agacharse delante de una boca del pasadizo: se gatea hasta la otra */
  f.descuelga=g=>{
   const i=BOCAS.findIndex(b=>b.y===g.y&&Math.abs(b.x-g.x)<=5);if(i<0||g.sigue||f.fin)return false;
   if(f.reja<1){g.sigue=true;no('Telón echado. ¿Quién lo abrirá?');return true}
   g.suelta();g.est='tunel';g.k=0;g.de=i;g.vx=g.vy=0;g.x=BOCAS[i].x;Sonido.toca('trampilla');suma('pasadizo',200);return true};
  function gatea(g){const b=BOCAS[1-g.de];if(++g.k===TUNEL/2){g.x=b.x;g.y=b.y;g.de=1-g.de;g.vuelta=true}if(g.k%9===0)Sonido.toca('paso');
   if(g.k>=TUNEL){g.est='suelo';g.vuelta=false;g.sigue=true;g.gracia=Math.max(g.gracia,45);unaVez('sale'+g.de,g.de?'¡Salimos bajo el arlequín!':'¡Hemos vuelto arriba!',200)}}

  /* ---------- crías: vuelan sin rumbo fijo y no se dejan adivinar ---------- */
  const mapa=sala(), libre=(x,y)=>x>5&&x<154&&y>24&&y<174&&[-4,0,4].every(a=>[-5,0,3].every(b=>!mapa[Math.round(y+b)*ANCHO+Math.round(x+a)]));
  const recto=(a,b)=>{for(let i=1;i<=12;i++)if(!libre(a.x+(b.x-a.x)*i/12,a.y+(b.y-a.y)*i/12))return false;return true};
  /* quien no se maneja está a salvo de ellas; si no, moriría sin poder hacer nada */
  const expuesto=g=>g.vivo&&g.est!=='tunel'&&(f.solo<0||f.goonies[f.solo]===g||g.ajeno<20);
  const nace=(x,y)=>{if(f.pollos.length>=3)return;f.pollos.push({x,y,vx:0,vy:-.8,t:0,cuerpo:6,vida:al(1300,2000),va:null,cambia:0,v:1});Sonido.toca('ave');unaVez('cria','¡Una cría! Que no te toque',200)};
  function rumbo(p){
   p.v=al(.95,1.6);p.cambia=al(70,230);const presas=f.goonies.filter(g=>expuesto(g)&&Math.hypot((g.x-p.x)*2,g.y-9-p.y)>60);
   if(presas.length&&Math.random()<.34){const g=presas[Math.random()*presas.length|0],q={x:g.x+al(-7,7),y:g.y-al(4,16)};if(libre(q.x,q.y)&&recto(p,q)){p.va=q;return}}
   for(let i=0;i<24;i++){const q={x:al(8,152),y:al(28,170)},d=Math.hypot((q.x-p.x)*2,q.y-p.y);if(d>40&&libre(q.x,q.y)&&recto(p,q)){p.va=q;return}}
   p.va={x:p.x+al(-9,9),y:p.y+al(-12,12)}}
  function vuela(p){p.t++;
   if(p.t<46){p.y+=p.vy;p.vy*=.95;return}
   if(p.t>p.vida){p.vy+=(-1.5-p.vy)*.05;p.vx*=.98;p.x+=p.vx;p.y+=p.vy;return}
   if(!p.va||--p.cambia<=0||Math.hypot((p.va.x-p.x)*2,p.va.y-p.y)<9)rumbo(p);
   const dx=(p.va.x-p.x)*2,dy=p.va.y-p.y,d=Math.hypot(dx,dy)||1;p.vx+=(dx/d*p.v/2-p.vx)*.055;p.vy+=(dy/d*p.v+Math.sin(p.t/11)*.3-p.vy)*.055;
   for(const g of f.goonies)if(g.vivo&&!expuesto(g)){const ex=(p.x-g.x)*2,ey=p.y-(g.y-9),e=Math.hypot(ex,ey);if(e<30&&e>0){p.vx+=ex/e*.05;p.vy+=ey/e*.1}}
   if(libre(p.x+p.vx,p.y))p.x+=p.vx;else{p.vx*=-.6;p.va=null}if(libre(p.x,p.y+p.vy))p.y+=p.vy;else{p.vy*=-.6;p.va=null}}

  /* ---------- huevos ---------- */
  const rompe=(h,c=B,cria=false)=>{h.est='roto';if(cria)nace(h.x,h.y-5);for(let i=0;i<7;i++)f.polvo.push({x:h.x,y:h.y-4,vx:(i-3)*.24,vy:-.9-(i*7%5)*.2,t:0,c:i%3?c:R});Sonido.toca(c===R?'quema':'golpe')};
  const firme=x=>x<=AZUL[0]||x>=AZUL[1]&&x<=ROJO[0]||x>=ROJO[1]||x<AZUL[1]&&pAzul.y>0||x>ROJO[0]&&x<ROJO[1]&&pRojo.y>0;
  const quietos=(h,y)=>f.huevos.filter(o=>o!==h&&o.est==='suelo'&&o.y===y);
  const apila=h=>{h.est='pila';h.x=X.pila;h.calor=0;f.pila.push(h);f.sinAvance=0;Sonido.toca('cierra');puntos(50);
   const n=f.pila.length;if(n===1)unaVez('uno','¡Se apilan solos! Es una escalera',220);if(n===HACEN)unaVez('cuatro','¡Ya se llega de un salto!',200)};
  /* quien empuja uno empuja también al de delante */
  const mueve=(h,n)=>{const d=Math.sign(n-h.x)||1,o=quietos(h,h.y).find(o=>(o.x-h.x)*d>0&&Math.abs(o.x-n)<5.5);
   if(h.y===PL.nido?n>129:n<17)return false;if(o&&!mueve(o,n+d*5.5))return false;h.giro+=(n-h.x)*.5;h.x=n;return true};
  function mueveHuevo(h){
   if(h.est==='cae'){
    h.vy=Math.min(3.4,h.vy+.13);h.x+=(h.cx-h.x)*.22;h.y+=h.vy;
    const m=h.cx===X.pila?PL.fondo-H*f.pila.length:h.cx===X.corona?PL.corona:h.cx===PERCHA.roja||h.cx===NIDO?PL.nido:h.y<PL.fondo+4&&firme(h.cx)?PL.fondo:SUELO;
    if(h.y<m){if(h.y>PL.fondo+8)rompe(h,R);return}
    if(h.cx===PERCHA.roja){h.y=m;h.est='bota';h.k=0;Sonido.toca('bota');return}
    if(h.cx===X.pila){h.y=m;if(f.pila.length>=MAXPILA)rompe(h,B,true);else apila(h);return}
    if(h.cx===X.corona){if(f.huevos.some(o=>o!==h&&(o.est==='corona'||o.est==='rueda')))return rompe(h,B,true);h.y=PL.corona;h.x=X.corona;h.est='corona';Sonido.toca('golpe');if(!f.tilt)unaVez('corona','Se queda arriba. ¿Y si se inclina?',230);return}
    h.y=m;const l=quietos(h,m);if(l.length>1||m===PL.fondo&&l.some(o=>Math.abs(o.x-h.x)<6))return rompe(h,B,true);
    for(const o of l)if(Math.abs(o.x-h.x)<6)h.x=o.x+(o.x>122?-6:6);
    h.est='suelo';h.vy=0;Sonido.toca('golpe');if(m===PL.nido)unaVez('nido','DATA: Desde el otro lado, lo empujo',220)
   }else if(h.est==='bota'){const q=++h.k/34;h.giro-=.2;h.x=PERCHA.roja+(NIDO-PERCHA.roja)*q;h.y=PL.nido-17*Math.sin(q*Math.PI);if(q>=1){h.est='cae';h.cx=NIDO;h.x=NIDO;h.y=PL.nido-.1;h.vy=.2}}
   else if(h.est==='corona'){if(Math.abs(f.tilt)>.7){h.via=f.tilt>0?'der':f.ojo?'izq':'ojo';h.est='rueda';h.k=0;h.v=.25;Sonido.toca('rueda')}}
   else if(h.est==='rueda'){const l=RUEDA[h.via];h.v=Math.min(1.7,h.v+.03*D);h.k+=h.v;let r=h.k;
    for(let i=0;i<l.length-1;i++){const [a,b]=l[i],[c,d]=l[i+1],n=Math.hypot((c-a)*1.6,d-b);if(r<n){const q=r/n;h.giro+=(a+(c-a)*q-h.x)*.4;h.x=a+(c-a)*q;h.y=b+(d-b)*q;return}r-=n}
    [h.x,h.y]=l.at(-1);if(h.via==='ojo'){h.est='roto';f.ojo=true;f.canta=-60;Sonido.toca('orden');suma('ojo',400);di('¡Encaja en el ojo! El arlequín despierta',230)}
    else{h.est='cae';h.y+=inc(f,h.x);h.cx=h.via==='der'?X.pila:61;h.vy=1.2;f.cascabel[h.via==='der'?1:0]=50;Sonido.toca('cascabel');if(h.via==='izq')unaVez('izq','¡Por ese lado se pierde!',180)}}
   else if(h.est==='suelo'){
    if(h.y===PL.fondo&&!firme(h.x)){h.est='cae';h.cx=h.x;h.vy=.3;h.y+=5;return}
    for(const g of f.goonies){const d=h.x-g.x;if(g.est!=='suelo'||g.y!==h.y||!g.mueve||d*g.mira<=0||Math.abs(d)>=6)continue;
     if(mueve(h,g.x+6*g.mira))g.empuja=4;else g.x=h.x-6*g.mira}
    if(h.y===PL.nido&&h.x<108.5){h.est='cae';h.cx=X.pila;h.vy=.3;Sonido.toca('trampilla')}
    if(h.y===PL.fondo&&h.x>=99&&h.x<110){h.est='trepa';h.k=0;h.xa=h.x}}
   else if(h.est==='trepa'){const q=++h.k/20,y=PL.fondo-H*f.pila.length;h.x=h.xa+(X.pila-h.xa)*q;h.y=PL.fondo+(y-PL.fondo)*q-9*Math.sin(q*Math.PI);if(q>=1){h.y=y;if(f.pila.length>=MAXPILA)rompe(h,B,true);else apila(h)}}
   else if(h.est==='pila'){const y=PL.fondo-H*f.pila.indexOf(h);if(h.y<y)h.y=Math.min(y,h.y+1.6);
    if(f.fin)return;if(++h.calor===Math.round(INCUBA*.6))unaVez('calor','¡Se calientan! Los rojos echan a volar',240);
    if(h.calor>=INCUBA){h.est='roto';f.pila.splice(f.pila.indexOf(h),1);nace(h.x,h.y-4)}}}

  /* ---------- el águila de hueso: acude a la campana que suena ---------- */
  function mueveAve(){const a=f.ave;a.t++;
   if(a.est==='posa'){if(a.va&&a.va!==a.en){a.est='vuela';a.t=0;Sonido.toca('murci')}a.va=a.est==='vuela'?a.va:null}
   else if(a.est==='vuela'){const x=PERCHA[a.va],d=Math.sign(x-a.x);a.dir=d||a.dir;a.x+=d*Math.min(Math.abs(x-a.x),VAVE);a.y+=(39+Math.sin(a.t/9)*2.5-a.y)*.14;if(a.x===x){a.en=a.va;a.va=null;a.est='pone';a.t=0}}
   else{a.y+=(POSA-a.y)*.16;if(a.t===8)Sonido.toca('ave');
    /* con alguien debajo de la roja aguanta el huevo; si entretanto suena otra campana, se va sin ponerlo */
    if(a.en==='roja'&&a.t===27&&f.goonies.some(g=>g.vivo&&g.y<=PL.nido&&Math.abs(g.x-X.campana)<8)){a.t=26;if(f.avisoT<=0)di('El águila espera a que Data se aparte',120);if(a.va&&a.va!==a.en){a.est='posa';a.t=0}else a.va=null;return}
    if(a.t===28&&f.huevos.length<10){f.huevos.push({x:a.x,y:50,cx:PERCHA[a.en],vy:0,est:'cae',giro:0,calor:0,});unaVez('huevo','DATA: ¡Pone un huevo donde suena!',220)}
    if(a.t>46){a.est='posa';a.t=0}}}
  function nota(n){
   f.camp[n]=80;if(n==='roja'&&f.badajo!=='puesto'){Sonido.toca('cierra');di('Clonc... A la roja le falta el badajo',230);return}
   Sonido.toca(SUENA[n]);const a=f.ave;if(a.en===n&&a.est!=='vuela'&&!a.va){if(!f.ojo||f.abre)unaVez('esta','El ave ya está ahí. Que vaya y vuelva',240)}else a.va=n;
   if(f.ojo&&!f.abre){f.luz=n;f.luzT=26;
    if(n===f.seq[f.k]){f.canta=-460;f.sinAvance=0;f.publico=70;if(++f.k===4){f.abre=true;f.publico=200;Sonido.toca('orden');Sonido.toca('aplauso');suma('melodia',500);di('¡Abre la boca! Pero está muy alta...',260);f.suelta=true}}
    else{f.k=n===f.seq[0]?1:0;f.canta=f.k?-460:-50;if(!f.k){Sonido.toca('no');di('ANDY: Esa no era. Escucho otra vez',180)}}}}

  const vivos=()=>f.goonies.filter(g=>g.vivo);
  f.paso=ent=>{
   f.t++;f.sinAvance++;if(f.publico>0)f.publico--;for(const i of[0,1])if(f.cascabel[i]>0)f.cascabel[i]--;if(f.avisoT>0)f.avisoT--;if(f.luzT>0&&--f.luzT===0)f.luz=null;for(const n of NOTAS)if(f.camp[n]>0)f.camp[n]--;
   if(f.fin){f.fin++;f.boca=Math.max(0,f.boca-(f.fin>24?.05:0));if(f.fin===46)for(const g of f.goonies)g.est='fuera';if(f.fin>52&&f.fin%16===0){const n=NOTAS[(f.fin/16|0)%3];f.luz=n;f.luzT=12;f.camp[n]=60;Sonido.toca(SUENA[n])}if(f.fin===60)di('DATA: ¡No muerde! ¡Es un ascensor!',150);if(f.fin>190)f.ganada=true}
   else f.goonies.forEach((g,i)=>{
    if(g.est==='muere'){if(++g.tm>90)f.pierde=g;return}
    const e=ent[i],antes=g.est;g.ajeno=f.solo<0||f.solo===i?0:(g.ajeno||0)+1;if(!e.abajo)g.sigue=false;if(g.gracia>0&&g.est==='tunel')g.gracia--;if(g.est==='tunel'){gatea(g);return}if(e.saltaP||e.saltoP)g.pide=16;else if(g.pide>0)g.pide--;if(g.empuja>0)g.empuja--;
    /* tras un bote se puede dirigir el vuelo */
    if(g.est==='aire'&&g.bota>0&&e.x)g.vx=entre(-PASO,PASO,g.vx+e.x*.08);
    if(!e.arriba&&!e.abajo)g.descansa=false;g.paso(e,f);g.apoya=g.empuja>0;if(antes==='escalera'&&g.est==='suelo'&&g.y===PL.organo)g.descansa=true;
    if(antes==='aire'&&g.est==='suelo'){if(lona(g)&&(e.arriba||e.salta||g.pide>0)&&!e.abajo)bota(g,e.x);else g.bota=0}else if(g.est!=='aire')g.bota=0});

   /* cuerdas: solo a Andy le suenan; y mientras alguien cuelga, su puente aguanta */
   for(const n of NOTAS){const c=cuerda[n];if(c.de&&c.de!==c.era){if(c.de===andy){nota(n);if(n==='azul')unaVez('azul','El puente azul aguanta si no la suelta',230)}else no('DATA: A mí no me suena. ¡Andy!')}c.era=c.de}
   if(bronce.de&&!bronce.era){if(f.badajo==='mano'&&bronce.de===data){f.badajo='puesto';f.camp.roja=80;Sonido.toca('aguda');suma('badajo',400);di('¡Clinc! La campana roja vuelve a sonar',230)}else if(f.badajo==='sitio')di('DATA: Hueca. ¿Dónde está su badajo?',230)}bronce.era=bronce.de;
   for(const [k,p,tira] of[['azul',pAzul,cuerda.azul.de===andy],['rojo',pRojo,cuerda.roja.de===andy]]){const a=f[k];f[k]=entre(0,1,a+(tira?.05:-.05));if(a===0&&f[k]>0)Sonido.toca('ancla');if(a===1&&f[k]<1)Sonido.toca('trampilla');p.y=f[k]>.6?PL.fondo:-99}
   mueveAve();
   for(const h of [...f.huevos])mueveHuevo(h);f.huevos=f.huevos.filter(h=>h.est!=='roto');
   {const n=f.pila.length;cima.y=n?PL.fondo-H*n:-99;ePila.y0=PL.fondo-H*n;f.escaleras=n?[...FIJAS,ePila]:FIJAS;
    if(!n)for(const g of f.goonies)if(g.ref===ePila){g.ref=null;g.est='aire';g.vx=g.vy=0}}
   /* la viga le cruza la boca: el arlequín se inclina hacia donde haya más peso */
   {let p=0;for(const g of f.goonies)if(g.est==='suelo'&&g.y===PL.viga)p+=g.x<79?-1:g.x>89?1:0;const m=Math.sign(p);f.tilt=Math.abs(m-f.tilt)<.05?m:f.tilt+Math.sign(m-f.tilt)*.05}
   /* al despertar, levanta también las rejas del pasadizo */
   if(f.ojo&&f.reja<1){f.reja=Math.min(1,f.reja+.02);if(f.t%14===0)Sonido.toca('ancla')}
   if(f.ojo&&f.avisoT<=0&&!f.abre&&f.canta<20)unaVez('abierto','Se han abierto dos telones...',200);
   if(f.boca>.7&&f.suelta){f.suelta=false;nace(84,130)}
   if(f.abre&&!f.fin&&f.boca<1){f.boca=Math.min(1,f.boca+.012);if(f.t%14===0)Sonido.toca('timon')}
   /* el arlequín canta; espera callada mientras Andy contesta */
   if(f.ojo&&!f.abre){const oye=andy.y>PL.alta+4&&andy.y<=PL.organo&&andy.x<40;f.canta++;const q=f.canta-EMPIEZA,i=q/CADA;if(f.canta===EMPIEZA-20){f.k=0;unaVez('ojos','Mira sus ojos: color y nota',220)}
    if(q>=0&&q%CADA===0&&i<4){f.luz=f.seq[i];f.luzT=28;Sonido.toca(SUENA[f.seq[i]])}if(q>4*CADA+(oye?200:560))f.canta=0;Sonido.tenue?.(q>-30&&i<4.5||f.k>0)}else Sonido.tenue?.(false);
   for(const p of f.polvo){p.t++;p.x+=p.vx;p.y+=p.vy;p.vy+=.09}f.polvo=f.polvo.filter(p=>p.t<34);
   for(const p of f.pollos)vuela(p);f.pollos=f.pollos.filter(p=>p.y>12);
   /* llamaradas: una, dos o tres, cada una por su sitio y a su altura; la lava siempre borbotea antes donde van a salir.
      Tras cada tanda hay un respiro, que da para cruzar el puente */
   for(const l of f.fuego){
    if(!l.bolas.length){if(--l.n<=0){const r=Math.random(),k=r<.45?1:r<.8?2:3,xs=[];for(let i=0;i<40&&xs.length<k;i++){const x=al(l.a+6,l.b-6);if(xs.every(o=>Math.abs(o-x)>=5))xs.push(x)}
      l.bolas=xs.map((x,i)=>({x,y:200,est:'avisa',n:60+(i?al(0,44):0)|0,vy:-al(2.3,3.35),vx:al(-.09,.09)}));l.n=al(80,340)/D}continue}
    for(const o of l.bolas){if(o.est==='avisa'){if(o.n%18===0)Sonido.toca('burbuja');if(--o.n<=0){o.est='salta';o.y=186;Sonido.toca('quema')}}else{o.y+=o.vy;o.vy+=.1;o.x=entre(l.a+5,l.b-5,o.x+o.vx)}}
    l.bolas=l.bolas.filter(o=>o.est==='avisa'||o.y<=188)}
   if(f.fin)return;

   for(const g of f.goonies){if(g.est!=='suelo')continue;const s=g.y===PL.alta||g.y===PL.nicho?[24,PL.alta]:g.y===PL.organo?[14,PL.organo]:g.y===PL.nido?[X.llega,PL.nido]:g.y===PL.viga?[84,PL.viga]:g.y!==PL.fondo?null:g.x<=AZUL[0]?[20,PL.fondo]:g.x>=ROJO[1]?[146,PL.fondo]:g.x>=AZUL[1]&&g.x<=ROJO[0]?[93,PL.fondo]:null;if(s)[g.x0,g.y0]=s}
   if(f.badajo==='sitio'&&vivos().some(g=>g.y===PL.fondo&&Math.abs(g.x-X.badajo)<6)){f.badajo='mano';Sonido.toca('llave');suma('coge',200);di('DATA: ¡El badajo! ¿De qué campana será?',220)}
   if(!f.pagina&&vivos().some(g=>g.y===PL.nicho&&Math.abs(g.x-X.pagina)<6)){f.pagina=true;puntos(500);Sonido.toca('pagina');f.leePagina=true}

   /* pistas */
   if(andy.est==='suelo'&&andy.y===PL.organo&&f.avisoT<=0)unaVez('organo','ANDY: Tres cuerdas, tres campanas');
   for(const g of f.goonies)if(g.est==='suelo'&&g.y===PL.fondo&&g.x>28&&g.x<=AZUL[0]+2&&!f.azul&&f.avisoT<=0){if(g===data)unaVez('lava','DATA: Sin puente, ni loco. ¡Andy, toca!');else unaVez('cruzar','ANDY: ¿Y a mí quién me tiende el puente?',230)}
   if(data.est==='suelo'&&data.y===PL.viga&&f.avisoT<=0){if(data.x>90)unaVez('anilla','DATA: ¡Una anilla! Arriba: el gancho');else unaVez('balanza','DATA: ¡El arlequín se inclina conmigo!')}

   for(const g of f.goonies)if(g.est==='suelo'&&f.avisoT<=0&&BOCAS.some(b=>b.y===g.y&&Math.abs(b.x-g.x)<5)){if(f.reja>=1)unaVez('boca','Un pasadizo. Abajo para entrar',220);else unaVez('reja','Un telón echado... ¿Adónde irá?',200)}

   /* salida: los dos dentro de la boca */
   {const en=f.goonies.filter(g=>g.est==='suelo'&&g.y===PL.boca&&g.x<96);
    if(en.length===1&&f.avisoT<=0)unaVez('espera',f.abre?'Aquí se espera al otro':'Cerrada. Las notas la abrirán',220);
    if(en.length===2&&f.boca>=1){f.fin=1;suma('juntos',200);di('¡ÑAM!',60);return}}

   /* peligros */
   for(const g of f.goonies){if(!g.vivo||g.est==='tunel')continue;
    if(g.y>PL.fondo+4){g.gracia=0;g.suelta();Sonido.toca('quema');g.muere();continue}
    if(g.gracia>0)continue;
    const mal=f.fuego.some(l=>l.bolas.some(o=>o.est==='salta'&&Math.abs(o.x-g.x)<4.5&&o.y>g.y-g.cuerpo&&o.y-6<g.y))||f.ave.est==='vuela'&&tocan(g,{x:f.ave.x,y:f.ave.y+4,cuerpo:11},5);
    /* la cría que da un picotazo se marcha: no espera a que reaparezca */
    const cria=expuesto(g)&&f.pollos.find(p=>p.t>=46&&p.t<=p.vida&&tocan(g,{x:p.x,y:p.y+3,cuerpo:p.cuerpo},4));if(cria)cria.vida=cria.t;
    const h=f.huevos.find(h=>h.est==='cae'&&h.vy>1.3&&Math.abs(h.x-g.x)<4&&h.y>g.y-g.cuerpo&&h.y-H<g.y);
    if(h)rompe(h);if(mal||h||cria){g.suelta();g.muere()}}};

  /* qué falta, para las flechas de ayuda */
  f.falta=()=>{const l=[],tira=n=>{if(cuerda[n].de!==andy)l.push([X[n],84])},lejos=data.x>=62&&data.y>PL.nido;
   if(f.badajo==='sitio'){tira(lejos?'roja':'azul');l.push(lejos?[X.badajo,158]:[51,164])}
   else if(!f.ojo){if(!(data.y===PL.viga&&data.x<79))l.push([70,86]);else tira(f.ave.en==='blanca'?'azul':'blanca')}
   else if(f.badajo==='mano')l.push(data.y===PL.nido?[X.campana,70]:[96,86]);
   else if(!f.abre)tira(f.seq[f.k]);
   else if(f.pila.length<HACEN){const h=f.huevos.find(h=>h.est==='suelo');if(h)l.push([h.x,h.y-14]);else if(f.huevos.some(h=>h.est==='corona'))l.push([98,86]);else tira(f.ave.en==='roja'?'blanca':'roja')}
   else if(andy.x<62&&andy.est!=='tunel')l.push(andy.y===PL.nicho?[BOCAS[0].x,24]:[38,54]);else l.push([88,116])
   return l};
  f.pinta=()=>pinta(f);
  return f;
 }

 /* ---------- dibujo ---------- */
 let fondo,cara;
 const inc=(f,x)=>Math.round(f.tilt*entre(-22,22,x-84)/7.5);
/* arlequín gigante de cartón piedra: gorro de dos cuernos, media cara de marfil y media azul, rombos en los ojos y sonrisa hasta
    las mejillas. 1 marfil, 2 hueco, 3 cuenca, 4 rojo, 5 azul, 6 y 7 rombos de los ojos. Se guarda una vez y se inclina columna a columna */
 const TINTA=[null,B,N,N,R,V,R,B], OJO_Y=87;
 function haceCara(){
  const c=cara=new Uint8Array(ANCHO*ALTO),M=84,pon=(x,y,v)=>{c[Math.round(y)*ANCHO+Math.round(x)]=v},lee=(x,y)=>c[y*ANCHO+x];
  const poli=(l,v)=>{const ys=l.map(p=>p[1]);for(let y=Math.ceil(Math.min(...ys));y<=Math.max(...ys);y++){const xs=[];l.forEach(([a,b],i)=>{const [d,e]=l[(i+1)%l.length];if(b<=y&&e>y||e<=y&&b>y)xs.push(a+(y-b)/(e-b)*(d-a))});xs.sort((p,q)=>p-q);for(let i=0;i+1<xs.length;i+=2)for(let x=Math.round(xs[i]);x<=Math.round(xs[i+1]);x++)pon(x,y,v)}};
  const espejo=l=>l.map(([x,y])=>[2*M-x,y]).reverse(),dos=(l,v,w=v)=>{poli(l,v);poli(espejo(l),w)};
  /* cuernos del gorro, que caen a los lados y rematan en un cascabel */
  dos([[84,56],[74,56.4],[66,59.4],[61,65],[59,75],[61,77],[64,75],[66,70],[70,68],[84,68]],4,5);
  /* cara ancha hasta la viga y, debajo, mentón estrecho: deja sitio a la cuerda */
  poli([[66.4,72],[101.6,72],[103,80],[103,92],[101.6,101],[99,108],[69,108],[66.4,101],[65,92],[65,80]],1);
  poli([[71,108],[97,108],[97.4,120],[96,130],[93,138],[75,138],[72,130],[70.6,120]],1);
  for(let y=70;y<=138;y++)for(let x=M+1;x<108;x++)if(lee(x,y)===1)pon(x,y,5);
  /* ribete de picos bajo el gorro */
  for(let x=65;x<=103;x++){const h=[5,3,1,3][Math.abs(x-M)%4];for(let j=0;j<7;j++)pon(x,69+j,j&&j<=h?1:2)}
  /* un rombo en cada ojo, y la cuenca dentro */
  const ojo=(x,v)=>{poli([[x,75],[x+6.6,OJO_Y],[x,101],[x-6.6,OJO_Y]],v);for(let y=-7;y<=7;y++)for(let i=-4;i<=4;i++)if((i/3.9)**2+(y/7.3)**2<=1)pon(x+i,OJO_Y+y,3)};
  ojo(M-9,6);ojo(M+9,7);
  poli([[84,92],[87.4,102],[80.6,102]],2);
  /* sonrisa: nace en las mejillas, pasa tras la viga y rodea la boca */
  const risa=[[84,109],[77,108.4],[72,104],[69,98],[67,97],[67,101],[69.4,107],[71.6,113],[72.4,122],[74,131],[76,137],[84,137]];
  dos(risa,4,1);
  for(let y=120;y<=137;y++)for(let x=76;x<=92;x++)pon(x,y,2)}
 const CASCABEL=['..B..','.BBB.','BBBBB','BNNNB','BBNBB','.BBB.'];
 /* la misma cara, a la mitad, para las viñetas; con abierta, la boca queda en negro */
 function carita(x0,y0,abierta,t=0){
  if(!cara)haceCara();
  for(let y=0;y<41;y++)for(let x=0;x<27;x++){const n=[0,0,0,0,0,0,0,0];for(const [i,j] of[[0,0],[1,0],[0,1],[1,1]])n[cara[(56+y*2+j)*ANCHO+58+x*2+i]]++;
   n[2]+=n[3]+.5;n[4]+=n[6];n[1]+=n[7];if(n[0]>2)continue;const v=[1,4,5,2].reduce((a,b)=>n[b]>n[a]?b:a),boca=y>=32&&y<41&&x>=9&&x<=17;P.p(x0-3+x,y0+y,boca?(!abierta&&x%2?B:N):TINTA[v])}
  for(const x of[-2,20])P.dibujo(['.B.','BBB','BNB','.B.'],x0+x,y0+10,false);
  if(t%90>12)for(const x of[5,14])P.rect(x0+x,y0+14,2,3,B)}
 /* el teatro, hueco donde se puede volar; también lo usan las crías para no atravesar los palcos */
 let mapaSala;
 function sala(){
  if(mapaSala)return mapaSala;
  const m=mapaSala=new Uint8Array(ANCHO*ALTO).fill(1),pon=(x0,x1,y0,y1,v)=>{for(let y=y0;y<y1;y++)for(let x=x0;x<=x1;x++)m[y*ANCHO+x]=v};
  for(const [x0,x1,y0,y1] of[[44,109,22,184],[4,47,22,76],[5,37,86,126],[5,66,144,178],[104,149,22,88],[106,156,128,178]])pon(x0,x1,y0,y1,0);
  pon(0,22,PL.nicho,61,1);pon(110,ANCHO-1,PL.nido,127,1);pon(0,ANCHO-1,PL.fondo,ALTO,1);
  for(const [a,b] of[AZUL,ROJO])pon(a+1,b-1,PL.fondo,ALTO,0);
  /* las dos bocas del pasadizo: el camerino del palco y la concha del apuntador */
  pon(0,16,26,PL.nicho,1);for(let y=156;y<PL.fondo;y++){const w=Math.round(11*Math.sqrt(1-((PL.fondo-y)/23)**2));pon(86-w,86+w,y,y+1,1)}
  for(const b of BOCAS)for(let y=b.y-18;y<b.y;y++){const w=y<b.y-15?[2,3,4][y-b.y+18]:4;pon(b.x-w,b.x+w,y,y+1,0)}
  return m}
 /* terciopelo con pliegues que caen; y borde de ondas con su fleco dorado */
 const tela=(x0,x1,y0,y1,paso=4,s=0)=>{P.rect(x0,y0,x1-x0+1,y1-y0,R);for(let x=x0+2;x<=x1;x+=paso)for(let y=y0;y<y1;y++){const q=x+Math.round(Math.sin(y/19+s)*.8);if(q>=x0&&q<=x1)P.p(q,y,N)}};
 const ondas=(x0,x1,y,paso=10,alto=5)=>{const n=Math.max(1,Math.round((x1-x0)/paso)),w=(x1-x0+1)/n;for(let x=x0;x<=x1;x++){const u=((x-x0+.5)%w)/w*2-1,h=Math.round(alto*Math.sqrt(1-u*u)+.4);P.rect(x,y,1,h,R);P.p(x,y+h,B);if((x-x0)%2===0)P.p(x,y+h+1,B)}};
 /* frente de palco: canto dorado, faldón de terciopelo y ondas */
 const palco=(x0,x1,y,h,paso)=>{P.rect(x0,y,x1-x0+1,1,B);P.rect(x0,y+1,x1-x0+1,1,N);P.rect(x0,y+2,x1-x0+1,h-2,R);ondas(x0,x1,y+h,paso,3)};
 const RISA=['.BBBBBBB.','BBBBBBBBB','BNNBBBNNB','NBBNBNBBN','BBBBBBBBB','BBBBBBBBB','BNBBBBBNB','BNNNNNNNB','BBNNNNNBB','.BBNNNBB.','..BBBBB..','...BBB...'];
 const LLANTO=['.BBBBBBB.','BBBBBBBBB','NBBNBNBBN','BNNBBBNNB','BBBBBBBBB','BNBBBBBNB','BBBBBBBBB','BBNNNNNBB','BNNNNNNNB','.NBBBBBN.','..BBBBB..','...BBB...'];
 function pintaFondo(){
  P.campo.fill(N);
  /* bambalina de arriba */
  P.rect(0,16,ANCHO,4,R);ondas(0,ANCHO-1,20,16,3);
  /* telones de los lados: cuelgan y se recogen con un cordón */
  tela(150,159,20,59,3,0);tela(152,159,59,88,3,1);P.rect(0,61,3,117,R);P.rect(3,61,1,117,B);P.rect(157,127,3,51,R);P.rect(156,127,1,51,B);
  P.rect(149,22,1,36,B);P.linea(149,57,152,60,B);P.rect(151,60,1,28,B);P.rect(150,57,10,3,B);P.rect(152,58,7,1,R);P.rect(153,61,2,5,B);P.p(153,66,B);
  /* palcos de la izquierda: arriba, el del camerino; en medio, el del órgano */
  palco(0,46,PL.alta,8,9);palco(0,46,PL.organo,12,12);
  for(let x=4;x<32;x+=6)P.rect(x,PL.alta+4,2,2,B);
  /* columna del palco, con basa y capitel */
  P.rect(38,85,9,41,R);for(const x of[40,42,44])P.rect(x,89,1,33,N);P.rect(38,85,1,41,B);P.rect(46,85,1,41,B);P.rect(37,86,11,2,B);P.rect(37,123,11,2,B);
  for(let i=0;i<4;i++){const x=6+i*11;P.disco(x+3,PL.organo+7,2,3,B);P.disco(x+3,PL.organo+7,1,2,N)}
  palco(0,22,PL.nicho,8,8);for(let x=3;x<22;x+=5)P.rect(x,PL.nicho+4,2,2,B);
  /* palco grande de la derecha, con las dos máscaras del teatro */
  palco(110,159,PL.nido,33,10);P.rect(110,PL.nido,1,33,B);P.rect(114,96,42,1,B);P.rect(114,117,42,1,B);P.rect(114,96,1,22,B);P.rect(155,96,1,22,B);P.rect(115,97,40,20,N);
  for(const [x,y] of[[114,96],[155,96],[114,117],[155,117]])P.disco(x,y,1,2,B);
  P.dibujo(RISA,123,101,false);P.dibujo(LLANTO,138,101,false);
  /* puertas del pasadizo: camerino con su frontón y concha del apuntador, acanalada como una vieira */
  {const b=BOCAS[0];P.rect(0,26,17,24,R);P.rect(0,26,17,1,B);P.rect(16,26,1,24,B);P.disco(b.x,b.y-17,5,4,B);P.rect(b.x-5,b.y-15,11,15,B);P.disco(b.x,b.y-15,3,3,N);P.rect(b.x-4,b.y-15,9,15,N);P.rect(b.x-1,b.y-23,3,2,B)}
  {const b=BOCAS[1];for(let y=0;y<23;y++){const w=Math.round(11*Math.sqrt(1-(y/23)**2));P.rect(b.x-w,b.y-1-y,w*2+1,1,R);P.p(b.x-w,b.y-1-y,B);P.p(b.x+w,b.y-1-y,B);if(y>21)P.rect(b.x-w,b.y-1-y,w*2+1,1,B)}
   for(const k of[-8,-5,5,8])P.linea(b.x+k,b.y-2,b.x+k*.35,b.y-21,N);P.linea(b.x,b.y-22,b.x,b.y-19,N);
   P.rect(b.x-5,b.y-15,11,15,B);P.disco(b.x,b.y-15,5,3,B);P.disco(b.x,b.y-15,3,3,N);P.rect(b.x-4,b.y-15,9,15,N)}
  /* cuello con gorguera, sobre la concha */
  P.rect(80,PL.boca+3,9,14,B);for(let y=PL.boca+12;y<155;y+=2)P.rect(80,y,9,1,V);
  for(let x=72;x<=96;x++){const k=(x-72)%5,h=[6,8,9,8,6][k];P.rect(x,PL.boca+4,1,h,B);P.p(x,PL.boca+4+h,V);if(k===0&&x>72&&x<96)P.rect(x,PL.boca+6,1,h-2,V)}
  /* escenario: canto, tablas y, debajo, la platea a oscuras */
  for(const [x0,x1] of[[0,AZUL[0]],[AZUL[1],ROJO[0]],[ROJO[1],ANCHO-1]]){P.rect(x0,PL.fondo,x1-x0+1,14,N);P.rect(x0,PL.fondo,x1-x0+1,1,B);P.rect(x0,PL.fondo+1,x1-x0+1,3,R);for(let x=x0+4;x<x1;x+=8)P.rect(x,PL.fondo+1,1,3,N);P.rect(x0,PL.fondo+4,x1-x0+1,1,N)}
  for(const [a,b] of[AZUL,ROJO])for(const x of[a,b])P.rect(x,PL.fondo,1,14,B);
  /* órgano: tubos con su boca, y mueble de madera */
  for(let i=0;i<9;i++){const x=13+Math.round(i*2.7),h=[10,13,16,19,22,19,16,13,10][i];P.rect(x,PL.organo-h,2,h-4,V);P.rect(x,PL.organo-h,2,1,B);P.p(x,PL.organo-7,N);P.p(x+1,PL.organo-7,B)}P.rect(12,PL.organo-4,25,4,R);P.rect(12,PL.organo-4,25,1,B);for(let x=14;x<36;x+=2)P.p(x,PL.organo-2,B);
  xilofono(X.escala,PL.alta-3,PL.organo);xilofono(X.escala,PL.organo,PL.fondo);
  fondo=P.campo.slice();haceCara()}
 /* escalera hecha con un xilófono: dos largueros y láminas de marfil que suenan */
 function xilofono(x,a,b){P.rect(x-4,a,9,b-a,N);P.rect(x-2,a,1,b-a,R);P.rect(x+2,a,1,b-a,R);for(let y=b-4;y>a+1;y-=7){P.rect(x-4,y-1,9,2,B);P.rect(x-4,y+1,9,1,V);P.p(x-2,y-1,N);P.p(x+2,y-1,N)}}
 /* cuerda de trepar: trenzada, con nudos y borla. Cuelga de la viga y se mece si nadie sube */
 function soga(f){const x=X.sube,y0=PL.viga+3+inc(f,x),y1=PL.fondo-3,quieta=f.goonies.some(g=>g.est==='escalera'&&Math.abs(g.x-x)<4),va=y=>quieta?0:Math.round(Math.sin(f.t/46)*1.3*((y-y0)/(y1-y0))**2);
  for(let y=y0;y<y1-5;y++){const q=x+va(y);P.rect(q-1,y,3,1,B);P.p(q+1-(y>>1)%3,y,R)}
  for(let y=PL.viga+19;y<y1-10;y+=17){const q=x+va(y);P.rect(q-2,y,5,4,N);P.rect(q-2,y+1,5,2,R);P.rect(q-1,y,3,4,R);P.p(q-1,y+1,B);P.p(q,y+1,B)}
  {const q=x+va(y1);P.rect(q-2,y1-6,5,2,B);for(let i=-2;i<=2;i++)P.rect(q+i,y1-4,1,4+(i&1),R)}}
 /* tambor: el parche queda a ras de suelo y se hunde al pisarlo */
 function tambor(x,y,h){P.rect(x-6,y-1,13,10,N);P.rect(x-6,y+1,13,7,V);for(let i=0;i<13;i++)P.rect(x-6+i,y+2+[0,1,3,4,3,1][i%6],1,2,B);P.rect(x-6,y+h,13,1,B);P.rect(x-6,y+1+h,13,1,R);P.rect(x-6,y+8,13,1,B);P.p(x-6,y-1,B);P.p(x+6,y-1,B)}
 /* público de calaveras: se mece con la música y salta cuando suena una campana */
 const CABECITA=['.VVV.','VVVVV','VNVNV','VVVVV','.VVV.','.NVN.'], CANTA=['.VVV.','VVVVV','VNVNV','VVVVV','.VNV.','.VNV.'];
 function publico(f){const suena=f.fin||NOTAS.some(n=>f.camp[n]>0)||f.publico>0;
  for(const [x0,x1] of[[2,36],[68,108],[142,158]])for(let x=x0,i=0;x+4<=x1;x+=7,i++){const salto=suena?Math.round(Math.abs(Math.sin(f.t/6+x))*3):Math.round((Math.sin(f.t/34+x*.4)+1)*.6);P.dibujo(suena&&(f.t+x*5)%24<12?CANTA:CABECITA,x,187-salto,false)}}

 const HUEVO=['.BBB.','BBBBB','BBVBB','BBBBB','BBBVB','BVBBB','BBBBB','.BBB.'];
 function dibujaHuevo(h,t){const q=h.calor/INCUBA,x=Math.round(h.x),y=Math.round(h.y),tiembla=q>.85?(t>>1)%2:0;
  for(const [a,b] of[[-1,0],[1,0],[0,-1]])P.dibujo(HUEVO,x-2+a,y-8+b,false,N);
  for(let j=0;j<8;j++)for(let i=0;i<5;i++){let c=HUEVO[j][i];if(c==='.')continue;const g=(i+Math.round(h.giro)+j*2)%5;c=c==='V'?V:B;if(q>.45&&(q>.85?(t>>3)%2:g<(q-.4)*8))c=R;P.p(x-2+i+tiembla,y-8+j,c)}
  /* apilado, es un travesaño más de la escalera */
  if(h.est==='pila'){P.rect(x-4,y-5,2,1,B);P.rect(x+3,y-5,2,1,B);for(const s of[-5,5]){P.p(x+s,y-6,B);P.p(x+s,y-4,B)}}}
/* águila de hueso, de frente y con la cabeza de perfil. Se arma con huesos sueltos y se guarda cada paso del aleteo */
 const CABEZA=['.BBBB..','BBBBBB.','BBNNBBB','BBNNBBBB','.BBBB.BB','..BB...B'];
 function aguila(fase){
  const m=Array.from({length:30},()=>Array(31).fill('.')),p=(x,y,c=B)=>{x=Math.round(x)+15;y=Math.round(y)+15;if(m[y]?.[x])m[y][x]=c===B?'B':c};
  const l=(a,b,c,d)=>{const n=Math.max(1,Math.ceil(Math.max(Math.abs(c-a),Math.abs(d-b))));for(let i=0;i<=n;i++)p(a+(c-a)*i/n,b+(d-b)*i/n)};
  const posada=fase===undefined,s=posada?0:Math.sin(fase);
  for(const d of[-1,1])if(posada){l(d*3,-4,d*5,-5);l(d*5,-5,d*6,-3);for(let y=-3;y<=4;y++){if(y<3)p(d*6,y);if(y%2)p(d*5,y)}l(d*2,3,d*2,4);for(const x of[1,2,3])p(d*x,5);p(d,6);p(d*3,6)}
   else{l(d*3,4,d*4,7);p(d*3,8);p(d*5,8);p(d*4,9);
    const ex=d*7.5,ey=-5.5-4.5*s,wx=ex+d*(5.5-Math.abs(s)),wy=ey+1-5.5*s;
    /* plumas: huesos que cuelgan del ala, más largos hacia la punta */
    for(let i=1;i<6;i++){const q=i/5,u=q<.45,k=u?q/.45:(q-.45)/.55,bx=u?d*(3+4.5*k):ex+(wx-ex)*k,by=u?-4+(ey+4)*k:ey+(wy-ey)*k;l(bx,by,bx+d*q*(s<-.3?-.6:2.2),by+(6+q*3.5)*(s>.3?1:.8))}
    for(const y of[0,-1]){l(d*3,-4+y,ex,ey+y);l(ex,ey+y,wx,wy+y)}}
  if(!posada)for(const x of[-2,0,2])l(x*.5,5,x*1.5,11);
  for(let y=-4;y<=(posada?3:5);y++)p(0,y);for(const [y,w] of[[-4,3],[-2,3],[0,3],[2,2]]){l(-w,y,w,y);p(-w,y+1);p(w,y+1)}
  CABEZA.forEach((f,j)=>[...f].forEach((q,i)=>{if(q!=='.')p(i-2,j-(posada?10:11),q==='N'?'N':B)}));
  return m.map(f=>f.join(''))}
 const VUELO=Array.from({length:8},(_,i)=>aguila(i*Math.PI/4)), POSADA=aguila();
 const CRIA=[['B.........B','BR.......RB','.RR.RRR.RR.','.RRRNRNRRR.','..RRRBRRR..','....RBR....','.....R.....'],['...........','....RRR....','BBR.NRN.RBB','RRRRRBRRRRR','.RRRRBRRRR.','....RRR....','.....R.....'],['....RRR....','....NRN....','..RRRBRRR..','.RRRRBRRRR.','RRR.RRR.RRR','BR...R...RB','B.........B']];
 const BADAJO=['BB.BB','BBBBB','..B..','..B..','..B..','..B..','.BBB.','BRRRB','BRRRB','BRRRB','.BBB.'];
 const PERFIL=[1,2,3,3,3,4,4,5];
 /* campana con su yugo de hueso, donde se posa el águila: un solo colgante por nota */
 function campana(x,c,t,hueca){
  const y=POSA+2,s=t>0?Math.round(Math.sin(t/4)*t/40):0;K.cadena(x,17,y);P.rect(x-4,y-1,9,1,B);for(const d of[-5,5]){P.p(x+d,y-2,B);P.p(x+d,y,B)}
  PERFIL.forEach((w,j)=>{const q=Math.round(s*j/7);P.rect(x+q-w,y+j,w*2+1,1,c);P.p(x+q-w,y+j,B);if(j>1&&j<7)P.p(x+q-w+2,y+j,c===B?V:B);if(c===B)P.p(x+q+w,y+j,V)});
  P.rect(x+s-5,y+8,11,1,B);if(!hueca){P.rect(x-s,y+9,1,1,B);P.p(x-s-1,y+10,B);P.p(x-s,y+10,B);P.p(x-s+1,y+10,B)}}
 /* teclado de piano que sale de los dos lados; el frente lleva el color de su nota */
 function puente(a,b,q,c){const w=Math.round((b-a)/2*q);for(const [x,s] of[[a,1],[b,-1]])for(let i=0;i<=w;i++){const px=x+s*i,k=(px-a)%4,n=((px-a)/4|0)%7;P.rect(px,PL.fondo,1,5,B);if(k===0)P.rect(px,PL.fondo+1,1,4,N);if((k===3||k===0)&&n!==2&&n!==6)P.rect(px,PL.fondo+1,1,2,N);P.rect(px,PL.fondo+5,1,2,c)}for(const x of[a,b]){P.rect(x-1,PL.fondo-1,3,8,c);P.rect(x-1,PL.fondo-1,3,1,B)}}
 function lava(f,a,b,t){for(let x=a+1;x<b;x++){const y=184+Math.round(Math.sin(x/4+t/19)*.8+Math.sin(x/2.3-t/27)*.7);P.rect(x,y,1,ALTO-y,R);if((x*7+(t>>3))%5<2)P.p(x,y,B);if(K.azar(x+(t>>4)*9)<.07)P.p(x,y+3+x%4,B)}
  for(const l of f.fuego.flatMap(l=>l.bolas)){if(l.x<a||l.x>b)continue;if(l.est==='avisa')for(let i=0;i<4;i++){const q=(t+i*7)%22;P.p(l.x-4+i*3,185-q*.35,i%2?B:R);if(q>16)P.p(l.x-5+i*3,184,B)}
   if(l.est==='salta'){const y=Math.round(l.y),s=l.vy<0?1:-1;const F=[['...R...','...RR..','...RRR.','...R.RR','...R..R','.RRR...','RRBBR..','RBBBR..','RBBBR..','.RRR...'],['...R...','...RRR.','...RRRR','...R..R','...R.R.','.RRR...','RRBBR..','RBBBR..','RBBBR..','.RRR...']][(t>>2)%2];P.conBorde(s>0?F:[...F].reverse().map(q=>[...q].reverse().join('')),l.x-(s>0?2:4),s>0?y-10:y-8,false);for(let i=1;i<5;i++)P.rect(l.x+Math.sin(t/3+i*2)*1.8,y-4+s*(4+i*4),1,2,i%2?R:B)}}}
 function pintaCara(f,t){
  const a=f.luz,c=a?COLOR[a]:null;
  /* cascabeles: tiemblan con el huevo que pasa y con cada nota acertada */
  for(const i of[0,1]){const x=i?107:61,n=Math.max(f.cascabel[i],f.publico>0||f.fin?26:0),q=n?Math.round(Math.sin(t/2.6+i*2)*Math.min(2.4,n/12)):0;P.conBorde(CASCABEL,x-2+q,77+inc(f,x),false)}
  /* cuando canta, el rombo se apaga y la cuenca entera brilla con el color de la nota */
  for(let x=56;x<=112;x++){const d=inc(f,x);for(let y=55;y<=138;y++){const v=cara[y*ANCHO+x];if(v)P.p(x,y+d,c==null||v<3||v===4||v===5?TINTA[v]:v===3?c:N)}}
  /* ojos: el derecho siempre fue suyo; el izquierdo espera un huevo */
  for(const s of[-1,1]){const x=84+s*9,d=inc(f,x),vivo=f.ojo,mira=vivo?entre(-1,1,Math.round((f.ave.x-x)/22)):0;
   if(s===1||vivo){const q=t%230<7&&vivo&&!a;for(let y=-4;y<=4;y++)for(let i=-2;i<=2;i++){const e=(i/2.4)**2+(y/4.6)**2;if(c!=null){if(e<=.36)P.p(x+i,OJO_Y+y+d,N)}else if(e<=1)P.p(x+i,OJO_Y+y+d,q&&Math.abs(y)>0?N:B)}if(!q&&c==null)P.rect(x+mira,OJO_Y-1+d+(vivo?1:0),1,vivo?3:2,N)}
   if(!vivo&&s===-1&&t%90<20){P.p(x,OJO_Y-1+d,B);P.p(x-1,OJO_Y+d,B);P.p(x+1,OJO_Y+d,B);P.p(x,OJO_Y+1+d,B)}}
  /* dientes: huecos cuando canta; cada nota acertada llena uno con su color */
  const alto=Math.round(16*(1-f.boca));
  if(alto>0)for(let i=0;i<4;i++)for(let j=0;j<alto;j++)for(let k=0;k<3;k++){const x=77+i*4+k,d=inc(f,x),borde=k===0||k===2||j===alto-1||j===0,lleno=f.ojo&&(i<f.k||f.abre);P.p(x,121+j+d,!f.ojo||f.fin?B:lleno?(borde&&j===alto-1?B:COLOR[f.seq[i]]):borde?B:N)}
  /* lengua: el suelo de la boca */
  P.rect(77,PL.boca,26,1,B);P.rect(77,PL.boca+1,26,2,R);P.p(103,PL.boca+1,R)}
 /* se lo traga la sombra de arriba abajo, y asoman sus ojos antes de salir por la otra boca */
 function pintaTunel(g){const b=BOCAS[g.de],q=g.vuelta?TUNEL-g.k:g.k;
  if(q<16){pintaPersonaje(g.nombre,b.x,b.y,'quieto',g.mira,0);const h=Math.round(q/16*19);for(let y=b.y-18;y<b.y-18+h;y++){P.rect(b.x-5,y,11,1,y<b.y-15?B:N);P.rect(b.x-(y<b.y-15?[2,3,4][y-b.y+18]:4),y,(y<b.y-15?[2,3,4][y-b.y+18]:4)*2+1,1,N);if(y>=b.y-15)for(const s of[-5,5])P.p(b.x+s,y,(b.y-y)%5===0?N:B)}}else if(g.vuelta&&q<24&&q%12>2){P.p(b.x-1,b.y-7,B);P.p(b.x+1,b.y-7,B)}}
 function pinta(f){
  if(!fondo)pintaFondo();
  const t=f.t,a=f.ave;P.campo.set(fondo);P.letra.fill(0);
  lava(f,...AZUL,t);lava(f,...ROJO,t);puente(...AZUL,f.azul,V);puente(...ROJO,f.rojo,R);
  publico(f);
  /* puertas del pasadizo: un telón que se descorre hacia los lados */
  for(const b of BOCAS){const n=Math.round(5*(1-f.reja));for(let y=b.y-17;y<b.y;y++){const w=y<b.y-15?[2,3,4][y-b.y+18]:4;for(let d=0;d<=w;d++)if(d>=5-Math.max(1,n))for(const q of[-1,1])P.p(b.x+q*d,y,(d+(y>>3))%2?R:y===b.y-1?B:d===0?N:R)}if(n>3){for(let y=b.y-17;y<b.y;y+=1)for(const q of[-3,-1,1,3])if(y>b.y-15)P.p(b.x+q,y,y===b.y-2?B:q*q===1?R:N);P.rect(b.x-4,b.y-1,9,1,B)}}
  for(const h of f.huevos)if(h.est==='cae'&&h.y<PL.corona+2)dibujaHuevo(h,t);
  /* tres campanas, una por nota, y nada más */
  for(const n of NOTAS)campana(PERCHA[n],COLOR[n],f.camp[n],n==='roja'&&f.badajo!=='puesto');
  if(f.badajo==='puesto'){P.rect(X.campana-3,BADAJO_Y+1,7,1,B);for(const s of[-4,4]){P.p(X.campana+s,BADAJO_Y,B);P.p(X.campana+s,BADAJO_Y+2,B)}}
  /* cuerdas del órgano, cada una de su color */
  const tirador=(x,y0,y,c,de)=>{if(de)y+=2;K.cadena(x,y0,y-4);P.rect(x-1,y-5,3,4,c);P.p(x-1,y-5,B);P.rect(x-3,y-1,7,1,B);for(const s of[-4,4]){P.p(x+s,y-2,B);P.p(x+s,y,B)}};
  for(const n of NOTAS)tirador(X[n],86,PL.organo-30,COLOR[n],f.cuerda[n].de);
  /* anilla para el gancho, clavada en el canto del nido */
  P.conBorde(['.BBB.','B...B','B...B','.BBB.'],106,PL.nido+2,false);
  /* tambores: se bota en ellos */
  for(const [x,y] of[[38,PL.alta],[140,PL.nido]])tambor(x,y,f.goonies.some(g=>g.y===y&&Math.abs(g.x-x)<7&&g.est==='suelo')?1:0);
  soga(f);
  pintaCara(f,t);
  /* la viga: una flauta travesera, con sus llaves */
  for(let x=61;x<=103;x++){const y=PL.viga+inc(f,x);P.p(x,y-1,N);P.p(x,y,B);P.rect(x,y+1,1,3,R);P.p(x,y+4,N);if(x>68&&x<98&&x%5<2)P.rect(x,y+2,1,1,x%5?N:B)}for(const x of[61,66,99,103]){const y=PL.viga+inc(f,x);P.rect(x,y,1,4,B)}
  /* base de la escalera de huevos */
  P.rect(X.pila-4,PL.fondo+1,9,2,V);if(!f.pila.length&&f.abre&&t%50<30)for(let j=0;j<4;j++)P.rect(X.pila-2,PL.fondo-5-j*8,5,1,V);
  if(!f.pagina){P.rect(X.pagina-1,PL.nicho-9,4,6,B);P.rect(X.pagina,PL.nicho-7,2,1,V);P.rect(X.pagina,PL.nicho-5,2,1,V);if(t%60<14)P.p(X.pagina+3,PL.nicho-11,B)}
  if(f.badajo==='sitio'){P.conBorde(BADAJO,X.badajo-2,PL.fondo-12,false);if(t%50<12){P.rect(X.badajo+4,PL.fondo-15,1,3,B);P.rect(X.badajo+3,PL.fondo-14,3,1,B)}}
  for(const h of f.huevos)if(h.est!=='cae'||h.y>=PL.corona+2){const d=h.est==='rueda'?inc(f,h.x):0;h.y+=d;dibujaHuevo(h,t);h.y-=d}
  /* el águila */
  {const x=Math.round(a.x),y=Math.round(a.y);if(a.est==='vuela')P.conBorde(VUELO[(t>>2)%8],x-15,y-15,a.dir<0);else P.conBorde(POSADA,x-15,y-21+(a.est==='pone'&&a.t<30?(a.t>>2)%2:t%170<8?-1:0),a.est==='posa'?t%260<130:a.dir<0)}
  for(const g of f.goonies){if(g.est==='fuera')continue;if(g.est==='tunel'){pintaTunel(g);continue}const d=g.y===PL.viga&&g.est==='suelo'?inc(f,g.x):0;g.y+=d;g.pinta();g.y-=d}
  const d=f.goonies[1];if(d.est==='vuela')P.linea(d.x+3,d.y-15,108,PL.nido+3,B);
  if(f.badajo==='mano'&&d.vivo)P.conBorde(BADAJO,Math.round(d.x)-2,Math.round(d.y)-d.alto-12,false);
  if(f.fin>28)for(let i=0;i<4;i++)for(let j=0;j<Math.round(16*(1-f.boca));j++)P.rect(77+i*4,121+j,3,1,B);
  for(const p of f.pollos)if(p.t>45||p.t%8<5)P.conBorde(CRIA[[0,1,2,1][(p.t>>2)%4]],Math.round(p.x)-5,Math.round(p.y)-4,false);
  for(const p of f.polvo)P.rect(p.x,p.y,1,2,p.c);
  /* flechas si pasa un buen rato sin avanzar */
  if(f.sinAvance>4500&&!f.fin&&t%24<15)for(const [x,y0] of f.falta()){const y=y0+(t%24>>3);P.rect(x-3,y-5,7,10,N);P.rect(x-1,y-5,3,5,B);for(let i=0;i<4;i++)P.rect(x-3+i,y+i,7-2*i,1,B)}
 }
 return {crea,nombre:'EL CARILLÓN',numero:7,paleta:PALETA,verso:['Tres notas, tres colores,','un solo camino;','quien toca y quien salta','comparten destino.'],
  pareja:[['andy','ANDY','Toca, y el ave acude'],['data','DATA','Gancho, y buen saltador']],
  diario:'Escrito tras el telón, con letra de zurda: «El águila pone donde suena. Le devolví su ojo, le canté su canción y subí a su boca por cuatro huevos. No muerde. Inés».',PL,X,D,AZUL,ROJO,INCUBA,PERCHA,HACEN,VAVE,BOCAS,NIDO,carita};
})();
