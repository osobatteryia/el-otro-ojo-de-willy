/* Fase 8: el faro. Mikey y Sloth.
   Un horno lanza el rayo en morse: S.O.S. Tres espejos lo llevan a un ojo ciego (azul, rojo o blanco) o a la lente. Cada
   ojo abre lo que tiene su color, solo mientras le da la luz: la trampilla azul, la escotilla roja y la nasa blanca.
   1) Sloth quita la caja que tapa el ojo azul y la deja en la placa, que abre el muelle. 2) Con Mikey en una punta del
   tablón, Sloth salta en la otra. 3) Sloth gira el primer espejo: la luz sube. Francis la desvía con su bastón y, sin
   querer, da en el ojo blanco. 4) Sloth se sube al bote de la grúa. 5) Mikey abre la escotilla con el segundo espejo,
   vuelve a girarlo y sube antes de que se cierre. 6) Francis lo sigue hasta la nasa, una trampa de langostas gigante:
   Mikey cabe entre las varas y él no. Su peso sube el bote. 7) Sloth frena el reloj y Mikey gira el tercer espejo. 8) Otra
   vez la escotilla; Sloth alza la de arriba. 9) Los dos se cuelgan a la vez y el párpado del faro se abre. */
'use strict';
const Fase8=(()=>{
 const P=Pantalla, K=Cueva, D=DIF*1.2;
 /* noche de faro: crema, azul de mar y rojo de baliza */
 const PALETA=[[4,4,10],[255,246,208],[44,100,180],[190,44,38]];
 const PL={luz:58,alta:100,media:142,baja:184}, RAYO={baja:149,media:107,lente:36};
 const X={horno:26,placa:34,e1:54,e2:46,col:54,roja:64,azul:76,centro:88,punta:100,repisa:112,e3:104,nasa:30,sube:112,p1:90,p2:120,alza:129,freno:138,muelle:143,bote:150,puerta:119,pagina:113,eng0:84,eng1:100};
 const VF=.34*D, VG=.75*D, VA=.7*D, CIERRA={azul:Math.round(300/D),roja:Math.round(800/D)}, SUBE=Math.round(270/D), LARGO=26;
 /* S.O.S.: 1 mientras el rayo quema. Entre señal y señal hay una pausa de casi tres segundos */
 const MORSE=(()=>{const o=[];for(const c of'...---...')o.push(...Array(c==='.'?12:34).fill(1),...Array(20).fill(0));return [...o,...Array(150).fill(0)]})();
 const entre=(a,b,v)=>Math.max(a,Math.min(b,v)), azar=(a,b)=>a+Math.random()*(b-a);

 function crea(puntos){
  const f={t:0,fin:0,avisoT:0,aviso:'',hechos:new Set(),dichos:new Set(),ganada:false,leePagina:false,pagina:false,sinAvance:0,solo:-1,
   /* espejos: 0 y 1; giro es el ángulo que se ve */
   e:[0,1,1],giro:[0,1,1],ojo:{azul:0,roja:0,blanca:0},azul:0,roja:0,reja:0,alza:0,parpado:0,vel:1,rueda:0,bal:-1,
   caja:{x:X.repisa,y:160,est:'repisa',vy:0,libre:0},nasa:{q:0,v:0,est:'arriba',puerta:0},ascuas:[],tAscua:-200,polvo:[],
   gav:{est:'fuera',x:170,y:0,n:300,cuerpo:5,piso:PL.baja}};
  const di=(s,ms=170)=>{f.aviso=s;f.avisoT=ms}, unaVez=(id,s,ms=210)=>{if(!f.dichos.has(id)){f.dichos.add(id);di(s,ms)}};
  const no=s=>{if(f.avisoT<=0||f.aviso!==s){Sonido.toca('no');di(s,200)}};
  const suma=(id,n)=>{if(!f.hechos.has(id)){f.hechos.add(id);f.sinAvance=0;puntos(n);Sonido.toca('punto')}};
  const cadena=(id,x,y)=>({id,x,y:y-30,suelo:PL.baja,de:null});
  const cs=f.cs={e1:cadena('e1',X.e1,PL.baja),e2:cadena('e2',X.e2,PL.media),e3:cadena('e3',X.e3,PL.media),p1:cadena('p1',X.p1,PL.luz),p2:cadena('p2',X.p2,PL.luz),alza:cadena('alza',X.alza,PL.luz),freno:cadena('freno',X.freno,PL.luz)};
  f.agarres=Object.values(cs);f.postes=[];f.pisos=[PL.baja];
  const [m,s]=f.goonies=[new Goonie('mikey',62,PL.baja,1),new Goonie('sloth',88,PL.baja,1)];s.carga=null;
  const fr=f.fr={x:90,y:PL.alta,est:'ronda',dir:-1,mira:-1,t:0,n:0,cuerpo:19,anda:0}, ja=f.nasa, caja=f.caja;
  const tramo=(x0,x1,y)=>({x0,x1,y}), trampa=tramo(70,82,PL.media), piso=tramo(22,38,PL.alta), techo=tramo(22,38,PL.alta-LARGO), pal=f.pal=tramo(X.muelle+1,X.bote+6,PL.baja), punta=tramo(94,106,PL.baja-9);
  f.plataformas=[tramo(13,70,PL.media),tramo(82,116,PL.media),trampa,tramo(13,22,PL.alta),tramo(38,116,PL.alta),piso,techo,tramo(84,X.muelle,PL.luz),pal,punta];
  const eRoja={x:X.roja,y0:PL.alta,y1:PL.media,tope:RAYO.media,sube:()=>f.roja>.15,baja:()=>f.roja>.15}, eAlza={x:X.sube,y0:PL.luz,y1:PL.alta,sube:()=>f.alza>.5,baja:()=>f.alza>.5};
  f.escaleras=[eRoja,eAlza];
  di('SLOTH: Caja tapa ojo azul',240);

  /* ---------- por dónde se puede andar ---------- */
  const nivel=y=>y<=PL.luz+.01?'luz':y<=PL.alta+.01?'alta':y<=PL.media+.01?'media':'baja';
  const preso=()=>fr.est==='preso', arriba=()=>ja.est==='abajo';
  f.limites=g=>{
   if(g.x>X.muelle+.5)return ja.est==='baja'?[X.bote-3,X.bote+3]:[g.y>PL.media?121:86,X.bote+4];
   switch(nivel(g.y)){
   case'luz':return [86,arriba()?X.bote+4:X.muelle-2];
   case'alta':return [g===s?46:15,114];
   case'media':return [15,g===s?78:114];
   default:{const libre=f.reja>.6,b=ja.est==='arriba'?X.bote+4:X.muelle-2;if(g.x>X.puerta)return [libre?30:122,b];return [30,libre?b:111]}}};
  f.choca=g=>{if(g.x===111&&nivel(g.y)==='baja'&&f.reja<.6)no('Cerrada. ¿Y la placa junto al horno?')};
  f.cuesta=(d,g)=>g.carga?.78:1;
  f.hueco=g=>g===m&&g.y===PL.media&&g.x>X.eng0&&g.x<X.eng1;
  f.cerrada=(q,g)=>{};

  /* ---------- la luz ---------- */
  const mano=()=>s.carga&&s.y>PL.media+20;
  function alumbra(){
   const l=[],seg=(x0,y0,x1,y1)=>l.push([x0,y0,x1,y1]);let da=null;const c=X.e1,y=RAYO.baja,z=RAYO.media;
   /* la caja en alto corta el rayo: en la repisa o en brazos de Sloth */
   const corta=caja.est==='repisa'?107:mano()?s.x-5:999;
   if(corta<c)seg(X.horno,y,Math.max(X.horno,corta),y);
   else{seg(X.horno,y,c,y);
    if(!f.e[0]){seg(c,y,Math.min(116,corta),y);if(corta>116)da='azul'}
    else{seg(c,y,c,z);if(!f.e[1]){seg(c,z,14,z);da='roja'}else{seg(c,z,X.e3,z);if(!f.e[2]){seg(X.e3,z,116,z);da='blanca'}else{seg(X.e3,z,X.e3,RAYO.lente);da='lente'}}}}
   f.rayo=l;f.da=da;f.quema=!!MORSE[f.t%MORSE.length]}
  const enRayo=g=>f.rayo.some(([a,b,c,d])=>b===d?g.x>Math.min(a,c)-2&&g.x<Math.max(a,c)+2&&g.y>=b-1&&g.y-g.cuerpo<=b+1:Math.abs(g.x-a)<3.2&&g.y>=Math.min(b,d)&&g.y-g.cuerpo<=Math.max(b,d));
  const gira=i=>{f.e[i]=1-f.e[i];Sonido.toca('timon')};

  /* ---------- la caja ---------- */
  function suelta(){s.carga=null;caja.est='cae';caja.vy=0;caja.x=entre(X.placa-1,108,s.x+s.mira*9);caja.y=s.y-s.alto;caja.libre=26;Sonido.toca('caja')}
  function mueveCaja(){
   if(caja.libre>0)caja.libre--;
   if(caja.est==='mano'){caja.x=s.x;caja.y=s.y-s.alto;return}
   if(caja.est==='cae'){caja.vy+=.13;caja.y+=caja.vy;if(caja.y<PL.baja)return;caja.y=PL.baja;caja.est='suelo';Sonido.toca('cierra');
    if(Math.abs(caja.x-X.placa)<=9){caja.est='placa';caja.x=X.placa;suma('placa',200);di('¡La placa abre la puerta del muelle!',220)}else unaVez('placa','Hay una placa junto al horno',230);return}
   if((caja.est==='repisa'||caja.est==='suelo')&&caja.libre<=0&&s.est==='suelo'&&s.y===PL.baja&&s.mueve&&!s.carga){const d=caja.x-s.x;
    if(Math.abs(d)<=7&&Math.sign(d)===s.mira){caja.est='mano';s.carga=caja;Sonido.toca('caja');if(!f.hechos.has('caja')){suma('caja',100);di('Pesa. Abajo: Sloth suelta la caja',220)}}}}

  /* ---------- el balancín ---------- */
  function balancin(){
   const enPunta=s.est==='suelo'&&s.y===punta.y&&Math.abs(s.x-X.punta)<8;
   if(enPunta&&f.bal<0){
    f.bal=1;f.balV=1;s.y=PL.baja;Sonido.toca('golpe');
    if(m.est==='suelo'&&m.y===PL.baja&&Math.abs(m.x-X.azul)<8){m.est='aire';m.vuelo=1;m.x=X.azul;m.vx=0;m.vy=-3.25;m.suelo=m.y;m.mira=-1;Sonido.toca('bota')}
    else unaVez('nadie','SLOTH: Sloth pesa. ¿Quién vuela?')}
   else if(f.bal>0&&!(s.y===PL.baja&&s.est!=='aire'&&Math.abs(s.x-X.punta)<10))f.bal=-1;
   punta.y=f.bal<0?PL.baja-9:-99;
   f.balV=(f.balV??-1)+(f.bal-(f.balV??-1))*.3;
   if(m.vuelo){
    if(m.est!=='aire'){m.vuelo=0;if(m.y===PL.media){suma('arriba',300);di('MIKEY: ¡Arriba! Ahora falta la luz',210)}}
    else{if(m.vy<0&&m.y-m.alto<=PL.media+4&&m.y>PL.media&&f.azul<=.5){m.vy=.2;m.y=PL.media+4+m.alto;Sonido.toca('golpe');di('¡Ay! La trampilla azul está cerrada',210)}
     m.vx=m.y<PL.media?-.36:0}}}

  /* ---------- Francis ---------- */
  function mueveFrancis(){
   const q=fr;q.t++;q.anda=0;let meta=null,v=VF*.8;
   if(q.est==='preso'){q.x+=(X.nasa-q.x)*.2;q.y=PL.alta+42*ja.q;if(q.t%150===0)q.mira=-q.mira;return}
   const alli=m.vivo&&m.y<=PL.alta&&m.y>PL.luz+8&&(m.est==='suelo'||m.est==='aire'), escondido=m.x<40&&ja.puerta<.5;
   if(alli&&!escondido&&q.est!=='corre'&&q.est!=='ve'&&q.est!=='mareado'){q.est='ve';q.t=0;Sonido.toca('eh');di('FRANCIS: ¡Un crío en mi faro!',190)}
   switch(q.est){
   case'ronda':
    if(f.da==='lente'){q.est='espejo';q.t=0;Sonido.toca('orden');break}
    if(q.n>0){q.n--;break}
    meta=q.dir<0?74:98;if(Math.abs(q.x-meta)<1){q.n=q.dir<0?Math.round(50/D):Math.round(210/D);q.dir=-q.dir}break;
   case've':q.mira=Math.sign(m.x-q.x)||1;if(q.t>Math.round(30/D)){q.est='corre';q.t=0}break;
   case'corre':
    if(!alli){q.est='ronda';q.n=40;break}
    if(escondido){meta=44;if(q.x<=45){if(q.n++===0){Sonido.toca('orden');di('FRANCIS: ¡Sal de ahí, canijo!',200)}if(q.n>220){q.est='ronda';q.n=0;q.dir=1}}}
    else{q.n=0;meta=m.x<38?X.nasa:m.x;v=VF}
    if(ja.puerta>.5&&q.x<=X.nasa+2&&(m.x<X.nasa-7||m.x>X.nasa+9))encierra();
    break;
   case'espejo':meta=100;v=VF;if(Math.abs(q.x-100)<1){meta=null;q.mira=1;if(q.t>1e4)q.t=1e4;q.n=(q.n>0?q.n:0)+1;if(q.n===26&&f.e[2])gira(2);if(q.n>60){q.est='ronda';q.dir=-1;q.n=0}}else q.n=0;
    if(q.n===1)di('FRANCIS: ¡Nadie enciende mi faro!',210);if(q.n<20&&f.da!=='lente'){q.est='ronda';q.n=0}break;
   case'mareado':if(q.t>Math.round(170/D)){q.est='ronda';q.n=0;q.dir=1}break}
   if(meta!==null&&Math.abs(meta-q.x)>.5){const d=Math.sign(meta-q.x);q.x+=d*v;if(d<0&&ja.puerta<=.5)q.x=Math.max(q.x,43);q.mira=d;q.anda=1}}
  function encierra(){
   fr.est='preso';fr.t=0;Sonido.toca('cierra');
   if(s.vivo&&s.x>X.muelle+.5&&s.y>PL.baja-16){ja.est='baja';s.est='suelo';s.y=PL.baja;s.vx=s.vy=0;Sonido.toca('ancla');suma('preso',500);di('¡Francis pesa más que Sloth y el bote!',240)}
   else{ja.est='cae';ja.v=.002;Sonido.toca('trampilla')}}
  function mueveNasa(){
   const y0=techo.y;
   ja.puerta=entre(0,1,ja.puerta+(f.da==='blanca'&&ja.est==='arriba'&&!preso()?.06:-.12));
   if(ja.est==='baja'){ja.q=Math.min(1,ja.q+1/SUBE);if(f.t%22===0)Sonido.toca('timon');if(ja.q===1){ja.est='abajo';Sonido.toca('golpe');unaVez('gal','SLOTH: ¡Sloth arriba! Bonito mar',220)}}
   else if(ja.est==='cae'){ja.v+=.0035;ja.q+=ja.v;if(ja.q>=1){ja.q=1;ja.est='bota';Sonido.toca('bota');di('¡Boing! Falta peso en el bote',250)}}
   else if(ja.est==='bota'){ja.q=Math.max(0,ja.q-.016);if(ja.q===0){ja.est='arriba';fr.est='mareado';fr.t=0;fr.x=50;fr.y=PL.alta;fr.mira=1}}
   piso.y=ja.q<.02?PL.alta:-99;techo.y=PL.alta+42*ja.q-LARGO;
   const yp=ja.q===0?PL.baja:ja.q===1?PL.luz:PL.baja-(PL.baja-PL.luz)*ja.q;pal.y=yp;
   if(ja.est==='baja'||ja.est==='abajo'&&s.y>PL.luz){s.y=yp;s.x+=(X.bote-s.x)*.1}
   for(const g of[m])if(g.est==='suelo'&&g.y===y0)g.y=techo.y}

  /* ---------- gaviota: solo fuera, en el muelle o en la galería ---------- */
  function mueveGaviota(){const g=f.gav;
   if(g.est==='fuera'){const quien=f.goonies.find((o,i)=>o.vivo&&o.x>(o.y<=PL.luz?112:122)&&o.x<=X.muelle+1&&(f.solo<0||f.solo===i)&&ja.est!=='baja');if(!quien)return;
    if(--g.n<=0){g.est='grita';g.n=0;g.piso=quien.y<=PL.luz+8?PL.luz:PL.baja;g.x=157;g.y=g.piso-26;Sonido.toca('gaviota')}return}
   g.n++;
   if(g.est==='grita'){g.y=g.piso-26+Math.sin(g.n/7)*2;if(g.n>54){g.est='pica';g.n=0}}
   else if(g.est==='pica'){g.x-=VG;g.y+=(g.piso-4-g.y)*.12;if(g.x<(g.piso===PL.luz?118:125))g.est='huye'}
   else{g.x-=VG*.2;g.y-=1.3;if(g.y<g.piso-60){g.est='fuera';g.x=170;g.n=Math.round(azar(420,900)/D)}}}

  /* ---------- ascuas del horno, hasta que la caja le hace de tope ---------- */
  function mueveAscuas(){
   if(caja.est!=='placa'){f.tAscua++;if(f.tAscua===0)Sonido.toca('mecha');if(f.tAscua>=60){f.tAscua=-Math.round(azar(330,620)/D);const n=1+(Math.random()*3|0);for(let i=0;i<n;i++)f.ascuas.push({x:26-i*7,y:PL.baja,n:i*9,cuerpo:4})}}
   for(const a of f.ascuas){a.n++;a.x+=VA;a.y=PL.baja-Math.abs(Math.sin(a.n/9))*4;if(caja.est==='placa'&&a.x>28)a.x=99}
   f.ascuas=f.ascuas.filter(a=>a.x<58)}

  f.paso=ent=>{
   f.t++;f.sinAvance++;if(f.avisoT>0)f.avisoT--;
   if(f.fin){f.fin++;f.parpado=Math.min(1,f.parpado+.03);if(f.fin>330)f.ganada=true;for(const g of f.goonies){g.t++;g.gracia=0}return}
   f.goonies.forEach((g,i)=>{
    if(g.est==='muere'){if(++g.tm>90)f.pierde=g;return}
    let e=ent[i];const nada={x:0,arriba:false,abajo:false,saltaP:false,xP:false};
    if(g===s&&ja.est==='baja')e=nada;
    if(g.carga){const baja=e.abajo&&!g.bajaba;if(baja||e.saltaP||e.saltoP)suelta();e={...e,abajo:false,arriba:false,saltaP:false,salta:false,saltoP:false}}
    g.bajaba=ent[i].abajo;const antes=g.est==='cuelga'?g.ref:null;g.paso(e,f);
    if(g.est==='cuelga'&&g.ref!==antes)tira(g.ref,g);
    if(g.carga&&g.est!=='suelo')suelta()});

   alumbra();
   /* ojos y lo que abre cada uno: se abre deprisa y se cierra despacio */
   for(const k in f.ojo){const a=f.ojo[k];f.ojo[k]=entre(0,1,a+(f.da===k?.07:-.07));if(a<.5&&f.ojo[k]>=.5)Sonido.toca('llave')}
   const puerta=(k,vel,topa)=>{const a=f[k];if(f.da===k)f[k]=Math.min(1,a+vel);else if(!topa||a>.5)f[k]=Math.max(topa?Math.min(a,.5):0,a-1/CIERRA[k]);if(a>.5&&f[k]<=.5)Sonido.toca('cierra');if(a<=.5&&f[k]>.5)Sonido.toca('trampilla')};
   puerta('azul',.05);puerta('roja',.05,m.est==='escalera'&&m.ref===eRoja&&m.y<PL.alta+LARGO-2);
   trampa.y=f.azul>.5?-99:PL.media;
   if(f.da!=='roja'&&f.roja>.6&&f.roja<.97&&f.avisoT<=0)unaVez('lenta','La escotilla se cierra despacio...',200);
   if(f.da==='azul')unaVez('azul','El ojo azul abre la trampilla azul',220);
   if(f.da==='roja')unaVez('roja','El ojo rojo abre la escotilla roja',220);
   if(f.da==='blanca'&&!preso()&&f.avisoT<=0)unaVez('blanca','El ojo blanco abre la trampa de langosta',240);
   if(f.e[0])suma('luz',200);
   {const a=f.reja;f.reja=entre(0,1,a+(caja.est==='placa'?.02:-.02));if(a===0&&f.reja>0)Sonido.toca('ancla')}
   {const a=f.alza,topa=m.est==='escalera'&&m.ref===eAlza&&m.y<PL.luz+LARGO;f.alza=entre(topa&&a>.5?.55:0,1,a+(cs.alza.de===s?.05:-.05));if(a===0&&f.alza>0)Sonido.toca('trampilla');if(a>0&&f.alza===0)Sonido.toca('cierra')}
   {const a=f.vel;f.vel=entre(0,1,a+(cs.freno.de?-.03:.016));f.rueda+=f.vel*.045*D;if(a>0&&f.vel===0)Sonido.toca('cruje');if(f.vel>.5&&m.y===PL.media&&m.x>66&&f.t%34===0)Sonido.toca('rueda')}
   mueveCaja();balancin();mueveFrancis();mueveNasa();mueveGaviota();mueveAscuas();
   for(const p of f.polvo){p.t++;p.x+=p.vx;p.y+=p.vy;p.vy+=.09}f.polvo=f.polvo.filter(p=>p.t<34);
   if(MORSE[f.t%MORSE.length]&&!MORSE[(f.t-1)%MORSE.length])Sonido.toca(MORSE[(f.t+20)%MORSE.length]?'raya':'punto1');

   for(const g of f.goonies){if(g.est!=='suelo'&&g.est!=='gatea')continue;const n=nivel(g.y);
    [g.x0,g.y0]=g===m?n==='baja'?[62,PL.baja]:n==='luz'?[116,PL.luz]:n==='alta'&&preso()&&ja.est!=='cae'&&ja.est!=='bota'?[74,PL.alta]:g.x>X.eng1&&n==='media'?[113,PL.media]:[68,PL.media]:n==='luz'?[126,PL.luz]:g.x>X.puerta?[128,PL.baja]:[88,PL.baja]}
   if(!f.pagina&&m.vivo&&m.y===PL.media&&Math.abs(m.x-X.pagina)<4){f.pagina=true;puntos(500);Sonido.toca('pagina');f.leePagina=true}

   /* pistas */
   const quieto=(g,x,y,d=8)=>g.est==='suelo'&&g.y===y&&Math.abs(g.x-x)<d&&f.avisoT<=0;
   if(quieto(m,X.azul,PL.baja)&&caja.est!=='repisa')unaVez('bal','MIKEY: ¿Y si alguien cae al otro lado?',230);
   if(quieto(s,X.bote,PL.baja,5)&&!preso())unaVez('bote','SLOTH: ¿Qué hay al otro lado del cabo?',230);
   if(quieto(m,X.eng0-3,PL.media,6)&&f.vel>.5)unaVez('eng','MIKEY: Me aplastarían. ¿Quién los frena?',230);
   if(m.est==='escalera'&&m.ref===eAlza&&f.alza<.5&&m.y<PL.luz+24)unaVez('pesa','MIKEY: ¡Pesa! Sloth, tira del salvavidas',230);
   if(cs.freno.de&&f.vel===0)unaVez('freno','SLOTH: ¡Sloth frena! ¡Mikey pasa!',210);
   if(cs.alza.de===m&&f.t%60===1)no('MIKEY: No se mueve. Que tire Sloth');
   if(f.da==='lente'&&preso()&&ja.est==='abajo'){suma('lente',300);unaVez('lente','La luz ya llega arriba, bajo el párpado',240)}

   /* los dos a la vez en las cadenas de la lente */
   {const n=(cs.p1.de?1:0)+(cs.p2.de?1:0);f.parpado=entre(0,1,f.parpado+Math.sign(n/2-f.parpado)*Math.min(.02,Math.abs(n/2-f.parpado)));
    if(n===1)unaVez('uno','Pesa. Hay que tirar de las dos a la vez',230);
    if(n===2&&f.parpado>.95){if(f.da==='lente'){f.fin=1;suma('juntos',300);Sonido.toca('tapa');di('¡El faro mira al mar!',330);return}if(f.t%90===0)no('Se abre... pero aquí no llega la luz')}}

   /* peligros; con un jugador, la luz, la gaviota y las ascuas solo dan a quien se maneja, o a quien va por el aire */
   f.goonies.forEach((g,i)=>{if(!g.vivo)return;const mio=f.solo<0||f.solo===i;let mal=g===m&&f.vel>.3&&f.hueco(g)&&g.x>X.eng0+2&&g.x<X.eng1-2;if(g.gracia>0&&!mal)return;
    if(f.quema&&(mio||g.vuelo)&&enRayo(g)&&!(g===s&&ja.est==='baja')){mal=true;Sonido.toca('quema');unaVez('quema','¡Quema! Cruza cuando la luz calla',220)}
    if(mio&&f.ascuas.some(a=>tocan(g,a,4)))mal=true;
    if(mio&&f.gav.est==='pica'&&g.est!=='cuelga'&&g.x<=X.muelle+1&&tocan(g,f.gav,5))mal=true;
    if(g===m&&(fr.est==='corre'||fr.est==='ronda'||fr.est==='espejo'||fr.est==='ve')&&tocan(g,fr,5)){mal=true;di('FRANCIS: ¡Te tengo!',170)}
    if(mal){g.gracia=0;g.vuelo=0;if(g.carga)suelta();g.suelta();g.muere()}})};

  function tira(a,g){
   if(a.id==='e1'){gira(0);if(f.e[0])unaVez('e1','La luz sube por el hueco. ¡No la toques!',230)}
   if(a.id==='e2')gira(1);
   if(a.id==='e3')gira(2);
   if(a.id==='freno'||a.id==='alza')Sonido.toca('gancho');
   if(a.id==='p1'||a.id==='p2')Sonido.toca('ancla')}

  /* qué falta, para las flechas de ayuda */
  f.falta=()=>{const l=[],pon=(c,y)=>{if(!c.de)l.push([c.x,y])};
   if(caja.est!=='placa')l.push(caja.est==='mano'?[X.placa,164]:[caja.x,caja.est==='repisa'?138:162]);
   else if(m.y>PL.media){if(f.e[0])pon(cs.e1,146);else{l.push([X.azul,160],[X.punta,158])}}
   else if(!preso()){
    if(!f.e[0]&&s.y>PL.media)pon(cs.e1,146);
    else if(s.x<X.muelle)l.push([X.bote,152]);
    else if(m.y>PL.alta){if(f.da==='roja'||f.roja<.3)pon(cs.e2,104);else l.push([X.roja,118])}
    else l.push([X.nasa,64])}
   else if(!f.e[2]){pon(cs.freno,22);if(m.y>PL.alta)pon(cs.e3,104)}
   else if(m.y>PL.alta){if(f.da==='roja'||f.roja<.3)pon(cs.e2,104);else l.push([X.roja,118])}
   else if(m.y>PL.luz){pon(cs.alza,22);l.push([X.sube,72])}
   else{pon(cs.p1,22);pon(cs.p2,22)}
   return l};
  alumbra();
  f.pinta=()=>pinta(f);
  return f;
 }


 /* ---------- dibujo: torre de franjas, madera de barco, mar y luna ---------- */
 let fondo;
 const ELIPSE=(cx,cy,rx,ry,c)=>{for(let y=-ry;y<=ry;y++){const w=Math.round(rx*Math.sqrt(1-(y/(ry+.3))**2));P.rect(cx-w,cy+y,w*2+1,1,c)}};
 function pintaFondo(){
  const C=P.campo;C.fill(N);
  /* noche, estrellas y luna */
  for(let i=0;i<46;i++){const x=K.azar(i+3)*160|0,y=17+K.azar(i+60)*(x>121?92:40)|0;P.p(x,y,K.azar(i+9)<.25?V:B)}
  P.disco(56,36,7,13,B);for(const [x,y,a,b] of[[53,31,1,3],[58,40,2,3],[54,43,1,1],[60,32,1,1]])P.disco(x,y,a,b,V);P.disco(61,33,0,0,B);
  /* paredes de la torre: franjas rojas y blancas con junta de piedra */
  const pared=(x0,w,y0,y1)=>{for(let y=y0;y<y1;y++){const banda=((y-y0)/21|0)%2;for(let x=x0;x<x0+w;x++){const f=(y-y0)%7,q=(x+((y-y0)/7|0)*3)%6;P.p(x,y,f===6||q===0&&w>5?banda?V:N:banda?B:R)}}};
  P.rect(4,60,118,132,N);pared(4,9,60,ALTO);pared(117,5,60,ALTO);
  /* piedra del interior, solo insinuada */
  for(let i=0;i<54;i++){const x=16+K.azar(i*3+1)*96|0,n=K.azar(i+200)*3|0,y=[66,109,152][n]+(K.azar(i+31)*4|0)*7;if(y>[92,134,176][n])continue;P.rect(x,y,5,1,V);P.p(x+(i%2?0:4),y+1,V);P.p(x+(i%2?0:4),y+2,V)}
  /* suelos de tablas */
  const tablas=(x0,x1,y)=>{P.rect(x0,y,x1-x0,1,B);P.rect(x0,y+1,x1-x0,3,R);for(let x=x0+3;x<x1;x+=9)P.rect(x,y+1,1,3,N);P.rect(x0,y+3,x1-x0,1,N);for(let x=x0;x<x1;x+=2)P.p(x,y+3,R)};
  tablas(13,117,PL.media);tablas(13,22,PL.alta);tablas(38,117,PL.alta);tablas(3,X.muelle,PL.luz);
  /* rejillas por donde sube la luz */
  for(const [x,y] of[[X.e1,PL.media],[X.e3,PL.alta],[X.e3,PL.luz]]){P.rect(x-3,y,7,4,N);for(let k=-3;k<=3;k+=2)P.rect(x+k,y,1,2,V)}
  /* suelo de abajo, rocas y muelle */
  P.rect(4,PL.baja,118,8,N);P.rect(13,PL.baja,109,1,B);for(let y=0;y<7;y++)for(let x=0;x<122;x++)if((x+(y>>1)*4)%9!==0&&y%4!==3)P.p(x,PL.baja+1+y,R);
  /* barandilla de la azotea y tejadillo de la galería, que sigue en el brazo de la grúa */
  for(let x=5;x<82;x+=8)P.rect(x,49,1,9,V);P.rect(4,49,80,1,V);
  P.rect(83,17,73,2,R);P.rect(83,16,73,1,B);P.rect(84,19,1,39,B);
  for(let x=123;x<143;x+=6)if(x<143)P.rect(x,49,1,9,V);P.rect(122,49,21,1,V);
  /* cuarto de la lente */
  P.rect(95,19,19,39,N);for(const x of[95,113])P.rect(x,19,1,39,V);P.rect(95,50,19,1,V);
  /* escaleras */
  K.escalera(X.roja,PL.alta,PL.media);K.escalera(X.sube,PL.luz,PL.alta);
  /* horno: puerta de hierro abajo y proyector encima */
  P.rect(13,157,13,27,R);for(let y=160;y<184;y+=6)P.rect(13,y,13,1,N);P.rect(13,157,13,1,B);P.rect(15,167,10,15,N);P.rect(15,166,10,1,B);P.rect(14,167,1,15,B);P.rect(25,167,1,15,B);
  P.rect(14,144,8,11,V);P.rect(14,143,8,1,B);P.rect(22,143,3,13,B);P.rect(17,155,3,2,B);P.rect(23,146,3,7,N);
  /* repisa del ojo azul */
  P.rect(106,160,11,1,B);P.rect(107,161,10,1,R);P.linea(115,162,111,166,R);
  /* placa junto al horno: tiene pintada una caja */
  P.rect(X.placa-6,PL.baja,13,1,V);P.rect(X.placa-5,PL.baja-1,11,1,V);
  /* reloj del faro: mueble, y túnel por debajo */
  P.rect(83,109,19,25,N);P.rect(83,109,19,1,B);P.rect(83,109,1,24,B);P.rect(101,109,1,24,B);P.rect(83,132,19,1,B);P.rect(83,133,19,1,R);
  /* alguien vive aquí: hamaca, taza que humea y calendario de 1946 */
  for(let i=0;i<=22;i++){const y=74+Math.round(9*Math.sin(i/22*Math.PI));P.rect(72+i,y,1,2,V);if(i%3===1)P.p(72+i,y+2,V)}P.rect(71,68,1,8,V);P.rect(95,68,1,8,V);
  /* muelle de colchón bajo la nasa: se dibuja aparte. Rejas del muelle: carril */
  P.rect(117,157,5,27,N);P.rect(117,156,5,1,B);
  fondo=C.slice()}

 const GAVIOTA=[['BB.....BB','.BBB.BBB.','...BBB...','..RBBBV..','....B....'],['.........','...BBB...','.BBBBBBB.','BBRBBB.BV','B...B...B']];
 /* salvavidas: aro rojo y blanco del que colgarse */
 function salvavidas(x,y,tira){y+=tira;const F=['..RBR..','.BRRRB.','RB...BR','RR...RR','RR...RR','RB...BR','.BRRRB.','..RBR..'];P.dibujo(F,x-3,y-1)}
 const cabo=(x0,y0,x1,y1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));for(let i=0;i<=n;i++)if(i%3<2)P.p(Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),B)};
 function engranaje(cx,cy,rad,n,a,c,hub){for(let y=-rad-2;y<=rad+2;y++)for(let x=-(rad>>1)-1;x<=(rad>>1)+1;x++){const u=x*2,d=Math.hypot(u,y),q=Math.cos(Math.atan2(y,u)*n-a*n);if(d>rad+(q>.1?1.8:-.4))continue;P.p(cx+x,cy+y,d<2?N:d<rad*.45?hub:d>rad-1.5?B:c)}}
 function espejo(x,y,g){P.disco(x,y,3,5,V);P.disco(x,y,2,3,N);const a=g*Math.PI/4,c=Math.cos(a),s=Math.sin(a);for(let i=-7;i<=7;i++){const u=Math.round(x+c*i*.55),v=Math.round(y-s*i);P.p(u,v,B);P.p(u,v+1,Math.abs(i)<6?B:R)}}
 /* ojo ciego: párpado cerrado; con luz se abre y mira */
 function ojo(x,y,c,a){const h=Math.round(a*3);P.rect(x-4,y-4,9,9,N);
  for(let i=-4;i<=4;i++){const w=Math.round(h*Math.sqrt(1-(i/4.6)**2));P.p(x+i,y-w,B);P.p(x+i,y+w,B);if(h>0)for(let k=-w+1;k<w;k++)P.p(x+i,y+k,Math.abs(i)<=1?N:Math.abs(i)<=2?c:B)}
  if(h<2)for(const i of[-3,-1,1,3])P.rect(x+i,y+1,1,2,c);else P.p(x-1,y-1,B)}
 function caja(x,y){x=Math.round(x);y=Math.round(y);P.rect(x-5,y-13,11,13,N);P.rect(x-4,y-12,9,12,R);P.rect(x-4,y-12,9,1,B);P.rect(x-4,y-1,9,1,B);P.rect(x-4,y-12,1,12,B);P.rect(x+4,y-12,1,12,B);P.rect(x-3,y-8,7,1,N);P.rect(x-3,y-4,7,1,N);P.linea(x-2,y-3,x+2,y-10,B)}
 function muelleB(x,y,h){for(let k=0;k<h;k++)P.rect(x-4+(k%4===0?1:0),y-1-k,k%2?9:7,1,k%2?N:B);for(let k=0;k<h;k+=2)P.linea(x-4,y-1-k,x+4,y-2-k,B);P.rect(x-5,y-h-1,11,1,V)}
 /* trampa de langostas: varas y red, con una boca que sube a la derecha */
 function nasa(x,y,a,delante){x=Math.round(x);y=Math.round(y);const h=LARGO;
  if(!delante){for(let j=1;j<h-1;j++){const w=j<7?Math.round(8*Math.sqrt(1-((7-j)/7)**2)):8;for(let i=-w;i<=w;i++)if((i+j)%4===0||(i-j+40)%4===0)P.p(x+i,y-h+j,V)}return}
  for(let i=-8;i<=8;i++){const j=Math.round(7-7*Math.sqrt(1-(i/8.4)**2));P.p(x+i,y-h+j,B);P.p(x+i,y-h+j+1,R)}
  for(const i of[-8,-3,3]){const j=Math.round(7-7*Math.sqrt(1-(i/8.4)**2));P.rect(x+i,y-h+j,1,h-j,B)}
  P.rect(x-8,y-2,17,2,R);P.rect(x-8,y-2,17,1,B);P.rect(x-8,y-h+13,12,1,R);
  const sube=Math.round(a*14);P.rect(x+7,y-19-sube*0,2,3,B);if(a<1){P.rect(x+7,y-18,2,16-sube,B);for(let k=y-16;k<y-3-sube;k+=3)P.p(x+7,k,R)}
  P.rect(x-1,y-h-3,3,3,B);P.p(x,y-h-2,N)}
 function bote(x,y,delante){x=Math.round(x);y=Math.round(y);
  if(!delante){P.linea(x,y-32,x-7,y-7,B);P.linea(x,y-32,x+7,y-7,B);P.rect(x-1,y-34,3,3,B);return}
  for(let j=0;j<8;j++){const w=j<2?8:8-Math.round((j-1)*.55);P.rect(x-w,y-7+j,w*2+1,1,j===0?B:j===3?B:j===7?N:R)}P.rect(x-8,y-8,2,2,B);P.rect(x+7,y-8,2,2,B);P.p(x-4,y-5,N);P.p(x+4,y-5,N)}
 /* tablón sobre un barril */
 function tablon(b){const cx=X.centro,y=PL.baja;for(let j=0;j<11;j++){const w=j<2||j>8?3:4;P.rect(cx-w,y-11+j,w*2+1,1,j===2||j===8?B:R)}P.rect(cx,y-9,1,6,N);
  for(let i=-18;i<=18;i++){const k=Math.round(y-7+b*i*.36-(1-Math.abs(b))*1);P.rect(cx+i,k,1,1,B);P.rect(cx+i,k+1,1,1,V);P.p(cx+i,k+2,i%6===0?N:V);if(Math.abs(i)>14)P.p(cx+i,k+1,B)}}
 function mar(t,luz){
  P.rect(122,112,38,80,V);P.rect(122,112,38,1,B);
  for(let y=115;y<ALTO;y+=5){const q=(y-112)/80,n=2+Math.round(q*3);for(let i=0;i<4;i++){const x=122+(((i*13+y*7+Math.sin(t/60+y/9+i)*(3+q*6)+t*(.02+q*.05))%44)+44)%44-3;for(let k=0;k<n;k++){const X1=Math.round(x+k);if(X1>=122)P.p(X1,y+(k===0||k===n-1?0:-1),i%3===0?B:N)}}}}
 function mapa(k){/* lo que dibuja la luz sobre el mar: la isla, sus galerías y una cruz */
  const cx=141,cy=147,n=110,m=Math.min(n,k*1.1|0);ELIPSE(cx,cy,17,28,B);ELIPSE(cx,cy,16,26,V);
  for(let i=0;i<m;i++){const a=i/n*Math.PI*2,q=1+.16*Math.sin(a*3+1)+.09*Math.sin(a*7),x=cx+Math.cos(a)*12*q,y=cy+Math.sin(a)*18*q;P.rect(x,y,1,1,B)}
  const RUTA=[[132,140],[137,136],[139,144],[134,152],[140,158],[146,153],[144,145],[150,140]];
  for(let i=0;i<(k-60)/16&&i<RUTA.length-1;i++)cabo(...RUTA[i],...RUTA[i+1]);
  if(k>185&&k%30<22){P.linea(148,137,152,143,R);P.linea(152,137,148,143,R);P.linea(149,137,153,143,R);P.linea(153,137,149,143,R)}}
 function rayo(f){const t=f.t,on=f.quema;
  for(const [a,b,c,d] of f.rayo){
   if(b===d){const x0=Math.min(a,c)+(Math.min(a,c)<20?8:0),x1=Math.max(a,c)-(Math.max(a,c)>112?6:0),dir=c>a?1:-1;
    for(let x=x0;x<=x1;x++){if(on){P.p(x,b,B);P.p(x,b+1,B);if((x+t)%2===0)P.p(x,b-1,B);else P.p(x,b+2,B)}else if((((x*dir-(t>>1))%7)+7)%7===0)P.p(x,b,V)}}
   else{const y0=Math.min(b,d),y1=Math.max(b,d);for(let y=y0;y<=y1;y++){if(on){P.rect(a,y,1,1,B);P.p(a+((y+t)%2?1:-1),y,B)}else if((((y+(t>>1))%7)+7)%7===0)P.p(a,y,V)}}}}

 function pinta(f){
  if(!fondo)pintaFondo();
  const t=f.t,C=X,cs=f.cs,ja=f.nasa,[m,s]=f.goonies,fr=f.fr;P.campo.set(fondo);P.letra.fill(0);
  f.giro=f.giro.map((g,i)=>g+(f.e[i]-g)*.25);
  mar(t);if(f.fin>70)mapa(f.fin-70);
  /* muelle de madera */
  P.rect(122,PL.baja,21,1,B);P.rect(122,PL.baja+1,21,2,R);for(let x=124;x<143;x+=5)P.rect(x,PL.baja+1,1,2,N);for(const x of[125,139]){P.rect(x,PL.baja+3,2,5,R)}
  /* cabo de la nasa al bote, por las poleas */
  const yn=PL.alta+42*ja.q,yb=f.pal.y;cabo(C.nasa,18,C.nasa,yn-LARGO-3);cabo(C.nasa,18,C.bote,18);cabo(C.bote,19,C.bote,yb-34);
  P.rect(C.nasa-1,20,3,38,N);for(let y=20+(Math.round(ja.q*84)%3);y<yn-LARGO-3;y+=3)P.rect(C.nasa,y,1,2,B);
  P.rect(C.nasa-4,21,1,37,R);P.rect(C.nasa-4,20,6,1,R);for(const x of[C.nasa,C.bote]){P.disco(x,19,2,3,B);P.p(x,19,N)}
  /* hueco de la azotea por donde baja el cabo, y luces del horno */
  P.rect(C.nasa-1,PL.luz,3,4,N);for(let y=PL.luz;y<yn-LARGO-3;y+=3)P.rect(C.nasa,y+(Math.round(ja.q*42)%3),1,2,B);
  {const avisa=f.tAscua>0;for(let i=0;i<6;i++){const h=3+Math.round((avisa?5:3)*Math.abs(Math.sin(t/(7+i)+i*2)));P.rect(16+i*1.5|0,182-h,1,h,i%2?B:R);P.p(16+i*1.5|0,181,B)}if(avisa&&t%8<5)P.rect(25,176,2,6,B)}
  /* hueco de la nasa: listones, y muelle en el piso de abajo */
  {const h=ja.q>.72?Math.max(3,Math.round(12-(ja.q-.72)/.28*9)):12;muelleB(C.nasa,PL.media,h)}
  /* reloj: ruedas y mazos */
  engranaje(89,120,8,9,f.rueda,R,V);engranaje(96,125,6,7,-f.rueda*1.3+.4,V,B);
  for(const [x,q] of[[88,0],[93,2.1],[98,4.2]]){const h=Math.round(f.vel*8*Math.abs(Math.sin(f.rueda*3+q)));P.rect(x-1,134,2,h,V);P.rect(x-2,133+h,4,2,B)}
  /* trampilla azul y escotillas */
  {const w=Math.round((1-f.azul)*5);P.rect(71,PL.media,11,4,N);P.rect(70,PL.media,1,4,B);P.rect(82,PL.media,1,4,B);P.rect(71,PL.media,w,1,B);P.rect(82-w,PL.media,w,1,B);P.rect(71,PL.media+1,w,3,V);P.rect(82-w,PL.media+1,w,3,V);if(f.azul>.5){P.rect(71,PL.media+1,1,6,V);P.rect(81,PL.media+1,1,6,V)}}
  const escotilla=(x,y,a,c)=>{const w=Math.round((1-a)*8);if(w>0){P.rect(x-4,y,w,1,B);P.rect(x-4,y+1,w,3,c);P.rect(x-4,y+4,w,1,N);if(w>5){P.rect(x-1,y+2,2,1,B)}}if(a>.3){P.rect(x-5,y-Math.round(a*7),1,Math.round(a*7),c)}};
  escotilla(C.roja,PL.alta,f.roja,R);escotilla(C.sube,PL.luz,f.alza,V);
  /* puerta del muelle: rastrillo */
  {const h=Math.round((1-f.reja)*26);if(h>0){P.rect(118,158,1,h,V);P.rect(120,158,1,h,V);for(let y=160;y<158+h;y+=5)P.rect(117,y,5,1,B)}}
  /* ojos, repisa y espejos */
  ojo(112,RAYO.baja,V,f.ojo.azul);ojo(17,RAYO.media,R,f.ojo.roja);ojo(112,RAYO.media,B,f.ojo.blanca);
  /* cabos y salvavidas */
  const tira=c=>c.de?2:0;
  P.rect(C.e2,103,1,8,B);P.rect(C.e2,103,6,1,B);
  for(const k of['p1','p2'])cabo(cs[k].x,19,cs[k].x,26+tira(cs[k]));cabo(C.p1,21,97,21);cabo(C.p2,21,111,21);
  cabo(C.alza,19,C.alza,26+tira(cs.alza));cabo(C.freno,19,C.freno,26+tira(cs.freno));
  P.rect(C.freno-4,18,9,8,N);engranaje(C.freno,21,4,5,f.rueda,B,N);P.rect(C.alza-3,19,7,5,N);P.rect(C.alza-3,19,7,1,B);P.rect(C.alza-3,20,7,2,V);P.rect(C.alza-3,19,1,6,B);P.rect(C.alza+3,19,1,6,B);
  /* lente: un ojo enorme con el párpado echado */
  {const x=C.e3,y=RAYO.lente,a=f.parpado,viva=f.da==='lente'&&f.quema||f.fin;ELIPSE(x,y,8,14,B);ELIPSE(x,y,7,12,viva?B:N);ELIPSE(x,y,5,10,V);ELIPSE(x,y,4,7,viva?B:N);ELIPSE(x,y,2,4,V);ELIPSE(x,y,1,2,N);P.p(x-1,y-2,B);P.rect(x-4,y-6,1,3,B);
   const h=Math.round(14*(1-a));for(let k=0;k<h;k++)for(const q of[-1,1]){const yy=y+q*(14-k),w=Math.round(8*Math.sqrt(Math.max(0,1-((14-k)/14.3)**2)));P.rect(x-w,yy,w*2+1,1,k===h-1?B:k%4===3?N:R)}
   if(h>=14){P.rect(x-8,y,17,1,B);for(let i=-6;i<=6;i+=3)P.rect(x+i,y+1,1,3,B)}}
  rayo(f);
  espejo(C.e1,RAYO.baja,f.giro[0]);espejo(C.col,RAYO.media,f.giro[1]*2-1);espejo(C.e3,RAYO.media,f.giro[2]);
  for(const k in cs)salvavidas(cs[k].x,cs[k].y,tira(cs[k]));
  if(caja0(f))caja(f.caja.x,f.caja.y);
  if(!f.pagina){P.rect(X.pagina-1,PL.media-7,4,5,B);P.rect(X.pagina,PL.media-6,2,1,V);P.rect(X.pagina,PL.media-4,2,1,V);if(t%60<14)P.p(X.pagina+3,PL.media-10,B)}
  tablon(f.balV??-1);
  /* taza que humea */
  for(let i=0;i<4;i++){const q=((t+i*17)%68)/68;P.p(50+Math.sin(q*6+i)*1.3,91-q*12,V)}P.rect(48,93,4,4,B);P.p(52,94,B);P.p(52,95,B);P.rect(46,97,9,1,R);P.rect(47,98,1,2,R);P.rect(53,98,1,2,R);
  /* nasa, Francis y los Goonies */
  nasa(C.nasa,yn,ja.puerta,false);if(fr.est!=='preso')P.conBorde(LANGOSTA,C.nasa-4,yn-9+(t%90<8?1:0),t%240<120);
  pintaPersonaje('francis',fr.x,fr.y+(fr.est==='preso'?-2:0),fr.est==='mareado'?'quieto':fr.anda?'anda':fr.est==='preso'&&t%90<30?'salto':'quieto',fr.mira,t);
  if(fr.est==='ve'||fr.est==='corre'&&t%20<12)Letra.escribe('!',Math.round(fr.x)*2-3,fr.y-29,B);
  if(fr.est==='mareado')for(let i=0;i<3;i++)P.p(fr.x+Math.cos(t/9+i*2.1)*5,fr.y-24+Math.sin(t/9+i*2.1)*2,B);
  if(fr.est==='espejo'&&fr.n>0){const k=fr.n<26?Math.min(1,fr.n/16):Math.max(0,1-(fr.n-26)/16);P.linea(fr.x+4,fr.y-9,fr.x+6,fr.y-9+Math.round(k*13),B)}
  bote(C.bote,yb,false);
  for(const g of f.goonies)if(g.est!=='fuera')g.pinta();
  nasa(C.nasa,yn,ja.puerta,true);bote(C.bote,yb,true);
  if(f.caja.est==='mano')caja(f.caja.x,f.caja.y);
  for(const a of f.ascuas)if(a.x>25){P.rect(a.x-1,a.y-4,2,3,B);P.rect(a.x-1,a.y-2,2,2,R);P.p(a.x-3,a.y-3,R)}
  {const g=f.gav;if(g.est!=='fuera')P.conBorde(GAVIOTA[(t>>(g.est==='pica'?3:2))%2],Math.round(g.x)-4,Math.round(g.y)-6,false)}
  /* final: el haz barre el mar */
  if(f.fin>24){const k=Math.min(1,(f.fin-24)/50);for(let x=115;x<160;x++){const q=(x-115)/45;if(q>k)break;const a=36+q*66,b=40+q*150;for(let y=a|0;y<b&&y<ALTO;y++)if((x+y+(t>>2))%4===0&&(y<110||f.fin<96))P.p(x,y,B)}}
  /* flechas si pasa un buen rato sin avanzar */
  if(f.sinAvance>4500&&!f.fin&&t%24<15)for(const [x,y0] of f.falta()){const y=y0+(t%24>>3);P.rect(x-3,y-5,7,10,N);P.rect(x-1,y-5,3,5,B);for(let i=0;i<4;i++)P.rect(x-3+i,y+i,7-2*i,1,B)}
 }
 const LANGOSTA=['R.......R','RR.R.R.RR','.R.RRR.R.','..RRBRR..','...RRR...','..R.R.R..'];
 const caja0=f=>f.caja.est!=='mano';
 return {crea,nombre:'EL FARO',numero:8,paleta:PALETA,verso:['Da luz a los ojos','que no pueden ver,','y el mar te dirá','lo que hay que saber.'],
  pareja:[['mikey','MIKEY','Cabe entre barrotes y engranajes'],['sloth','SLOTH','Carga, pesa, frena y lanza']],
  diario:'Bajo el ojo blanco, la última nota de Inés: «Willy me pidió un ojo que nunca se cerrase. Lo tallé y lo escondí donde todos miran y nadie ve».',PL,X,D,MORSE,RAYO,VF,VG,CIERRA,SUBE};
})();
