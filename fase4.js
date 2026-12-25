/* Fase 4: la batería de cañones. Andy y Brand.
   El portón tiene tres cerrojos y cada uno cede con su melodía: tres campanas, grandes o chicas, que la bala toca al caer.
   Brand empuja las balas y sostiene la rampa con la manivela. Andy lee la partitura y mueve con una palanca dos
   compuertas a la vez: si una se abre, la otra se cierra. Con la bala dentro se enciende la mecha.
   El acertijo pide 9 decisiones (la fase 3, 7) y todo va un 20 % más rápido. Al final salen los dos juntos. */
'use strict';
const Fase4=(()=>{
 const P=Pantalla, D=DIF*1.2;
 const PL={alta:58,media:102,baja:144,suelo:186};
 const X={manivela:12,empuja:24,bala:33,c1:69,c3:89,borde:122,rampa:50,hueco:41,izq:14,palanca:24,partitura:28,caja:110,mecha:80,portal:138,l12:100,l23:62,l34:52};
 /* G: campana grande. A: campana chica. Un tramo por planta */
 const MELODIAS=['AGA','GAG','AAG'], BALAS=6;
 const CAMPANAS=[{x:X.c1,y:PL.alta,n:'G'},{x:X.borde,y:PL.alta,n:'A'},{x:X.hueco,y:PL.media,n:'G'},{x:X.izq,y:PL.media,n:'A'},{x:X.borde,y:PL.baja,n:'G'},{x:X.c3,y:PL.baja,n:'A'}];
 const VEL=.8*D, MECHA=Math.round(95/D), AVISO=Math.round(60/D), DESCANSO=Math.round(400/D), VUELO=Math.round(95/D);
 const PIEDRAS=[76,64,52,42,100,112];
 /* la solución de cada melodía: palanca al empezar, rampa y palanca al final. Palanca 0: abierta la de arriba; 1: la de abajo */
 const CLAVE=m=>({antes:m[0]==='G'?0:1,rampa:m[1]==='A',luego:m[2]==='A'?1:0});

 function crea(puntos){
  const f={t:0,fin:0,avisoT:0,aviso:'',hechos:new Set(),dichos:new Set(),ganada:false,leido:0,pagina:false,fallos:0,
   cerrojo:0,notas:0,balas:BALAS,palanca:0,quieta:0,a1:1,a3:0,rampa:0,cargado:false,mecha:0,tiro:null,abierto:0,sacude:0,rompe:[],piedras:[],bandada:null,usoPalanca:false,usoBala:false};
  const di=(s,ms=170)=>{f.aviso=s;f.avisoT=ms}, unaVez=(id,s,ms)=>{if(!f.dichos.has(id)){f.dichos.add(id);di(s,ms)}};
  const no=s=>{if(f.avisoT<=0||f.aviso!==s){Sonido.toca('no');di(s,200)}};
  const suma=(id,n)=>{if(!f.hechos.has(id)){f.hechos.add(id);puntos(n);Sonido.toca('punto')}};
  f.agarres=[];f.postes=[];f.pisos=[PL.suelo];
  const FIJAS=[{x0:4,x1:63,y:PL.alta},{x0:75,x1:116,y:PL.alta},{x0:22,x1:35,y:PL.media},{x0:47,x1:128,y:PL.media},{x0:4,x1:83,y:PL.baja},{x0:95,x1:116,y:PL.baja}],
   T1={x0:63,x1:75,y:PL.alta},T3={x0:83,x1:95,y:PL.baja};
  f.escaleras=[{x:X.l12,y0:PL.alta,y1:PL.media},{x:X.l23,y0:PL.media,y1:PL.baja},{x:X.l34,y0:PL.baja,y1:PL.suelo}];
  f.goonies=[new Goonie('andy',14,PL.suelo,1),new Goonie('brand',38,PL.suelo,1)];
  const [andy,brand]=f.goonies,manivela=f.manivela={id:'manivela',de:null};
  const abierta=k=>(k===1?f.a1:f.a3)>.5, planta=()=>{f.plataformas=[...FIJAS];if(!abierta(1))f.plataformas.push(T1);if(!abierta(3))f.plataformas.push(T3)};planta();
  f.campanas=CAMPANAS.map(c=>({...c,t:0}));
  f.murcis=[{y:PL.suelo,xa:110,xb:46,t:Math.round(DESCANSO*.35),ida:true},{y:PL.media,xa:112,xb:43,t:0,ida:true}];
  const nueva=()=>({est:'llega',x:X.bala,y:26,vy:0,dir:1,tramo:0,giro:0,sono:true,k:0});
  f.bala=nueva();
  di('ANDY: ¡Campanas! El portón oye música',260);

  f.limites=g=>g.y>PL.baja+.01?[8,f.abierto>50?(f.fin?158:150):126]:[7,126];
  f.choca=g=>{if(g.y===PL.suelo&&g.x>=126&&!f.abierto)no('Cerrado: tres cerrojos, tres melodías')};
  f.usa=g=>{
   const cerca=(x,y,r)=>g.y===y&&Math.abs(g.x-x)<=r;
   if(cerca(X.manivela,PL.alta,5)){
    if(g!==brand){no('ANDY: ¡Durísima! Que la gire Brand');return true}
    g.est='agarra';g.ref=manivela;manivela.de=g;g.x=X.manivela;g.mira=-1;Sonido.toca('timon');unaVez('rampa','BRAND: ¡Aguanto la rampa!',170);return true}
   if(cerca(X.empuja+2,PL.alta,7)&&f.bala.est==='lista'){
    if(g!==brand){no('ANDY: ¡Pesa muchísimo! Esto es de Brand');return true}
    if(f.cargado||f.mecha||f.tiro){no('Primero hay que disparar el cañón');return true}
    g.x=Math.min(g.x,X.empuja+1);g.mira=1;Object.assign(f.bala,{est:'rueda',dir:1,tramo:0,k:0});f.notas=0;f.usoBala=true;Sonido.toca('trampilla');suma('bala',200);return true}
   if(cerca(X.palanca,PL.suelo,6)){
    if(g!==andy){no('BRAND: Suena a órgano. Que la toque Andy');return true}
    if(f.quieta<=0){f.palanca=1-f.palanca;f.quieta=14;f.usoPalanca=true;Sonido.toca('orden');unaVez('palanca','ANDY: ¡Una se abre y la otra se cierra!',240)}
    return true}
   if(cerca(X.partitura,PL.baja,7)){
    if(g!==andy){no('BRAND: Son notas. Yo no sé música');return true}
    if(!f.leido){suma('partitura',200)}f.leido=1;f.fallos=0;di('Grande o chica: tres notas por cerrojo',300);return true}
   if(cerca(X.caja,PL.alta,6)&&!f.pagina){
    if(g!==andy){no('BRAND: Una caja de música. ¿Andy?');return true}
    f.pagina=true;puntos(500);Sonido.toca('pagina');f.leePagina=true;return true}
   if(cerca(X.mecha,PL.suelo,7)&&f.cargado&&!f.mecha){f.mecha=MECHA;Sonido.toca('mecha');di('¡Mecha encendida! ¡Lejos del cañón!',MECHA);return true}
   return false};

  /* ---------- la bala ---------- */
  const rompe=(x,y)=>{f.rompe.push({x,y,t:0});Sonido.toca('trampilla')};
  function gasta(){f.balas--;
   if(f.balas<=0&&f.cerrojo<3){f.balas=3-f.cerrojo+3;const g=brand.vivo?brand:andy;g.suelta();g.gracia=0;g.muere();di('¡Sin balas! Traer más cuesta una vida',260)}}
  function suena(b){
   const n=b.nota,i=CAMPANAS.findIndex(c=>c.x===b.x&&c.y===b.y0),c=f.campanas[i];c.t=70;Sonido.toca(n==='G'?'grave':'aguda');
   if(MELODIAS[f.cerrojo][b.tramo]===n){f.notas=b.tramo+1;return}
   /* nota equivocada: la bala se rompe y salen los murciélagos */
   b.est='rota';b.k=80;f.notas=0;f.fallos++;rompe(b.x,b.y);Sonido.toca('murcis');f.bandada={x:Math.max(48,b.x),y:b.y,t:0};
   di(f.leido?`¡No! La ${['primera','segunda','tercera'][b.tramo]} nota era ${n==='G'?'chica':'grande'}`:'¡Desafina! Busca la partitura',230);gasta()}
  function cae(b,x,nota,y1){Object.assign(b,{est:'cae',x,y0:b.y,y1,vy:0,nota,sono:false})}
  function mueveBala(){
   /* pesa: arranca despacio, y eso da tiempo a llegar a la manivela */
   const b=f.bala,v=VEL*(1+.08*f.cerrojo)*(b.tramo===0&&b.est==='rueda'?Math.min(1,.2+b.k++/75):1);
   switch(b.est){
   case 'llega':b.vy+=.1;b.y+=b.vy;if(b.y>=PL.alta){b.y=PL.alta;b.est='lista';Sonido.toca('golpe')}break;
   case 'rueda':
    b.x+=b.dir*v;b.giro+=b.dir;if(f.t%9===0)Sonido.toca('rueda');
    if(b.y===PL.alta){if(Math.abs(b.x-X.c1)<=4&&abierta(1))cae(b,X.c1,'G',PL.media);else if(b.x>=X.borde-2)cae(b,X.borde,'A',PL.media)}
    else if(b.y===PL.media){
     if(b.x<=X.rampa&&b.x>X.hueco+4&&f.rampa>.7){b.est='salta';b.k=0;Sonido.toca('salto')}
     else if(b.x<=X.hueco+2&&b.x>X.hueco-4)cae(b,X.hueco,'G',PL.baja);
     else if(b.x<=X.izq+2)cae(b,X.izq,'A',PL.baja)}
    else if(b.y===PL.baja){if(Math.abs(b.x-X.c3)<=4&&abierta(3))cae(b,X.c3,'A',PL.suelo-15);else if(b.x>=X.borde-2)cae(b,X.borde,'G',PL.suelo)}
    else if(b.x<=116){b.est='dentro';f.cargado=true}
    break;
   case 'salta':{const q=Math.min(1,++b.k/18);b.giro--;b.x=X.rampa-20*q;b.y=PL.media-5*(1-q)-9*Math.sin(q*Math.PI);if(q===1){b.y=PL.media;b.est='rueda'}break}
   case 'cae':
    b.vy+=.1;b.y+=b.vy;
    if(!b.sono&&b.y>=b.y0+20){b.sono=true;suena(b);if(b.est==='rota')break}
    if(b.y>=b.y1){b.y=b.y1;Sonido.toca('golpe');b.tramo++;
     if(b.tramo<3){b.est='rueda';b.dir=b.tramo===1?-1:1}else if(b.nota==='A'){b.est='dentro';f.cargado=true}else{b.est='rueda';b.dir=-1}}
    break;
   case 'rota':if(--b.k<=0&&f.cerrojo<3)f.bala=nueva();break}
   if(f.cargado&&!f.dichos.has('carga'+f.cerrojo)){f.dichos.add('carga'+f.cerrojo);Sonido.toca('tapa');di('¡Cargado! Alguien a encender la mecha',260)}
  }
  function dispara(){
   f.cargado=false;f.tiro={t:0,n:f.cerrojo};f.sacude=26;Sonido.toca('canon');f.cerrojo++;f.notas=0;puntos(300);f.balas--;
   PIEDRAS.forEach((x,i)=>f.piedras.push({x,espera:12+i*13,aviso:AVISO,y:PL.baja+8,vy:0,cuerpo:6}));
   if(f.cerrojo<3){f.bala={...f.bala,est:'rota',k:70};di(f.cerrojo===1?'¡Primer cerrojo! Quedan dos':'¡Segundo cerrojo! Solo queda uno',220)}
   else{f.abierto=1;f.bala.est='nada';di('¡Cae el portón!',150)}
  }

  /* ---------- murciélagos ---------- */
  function mueveMurci(m){
   m.t++;const v=m.t-DESCANSO;m.alerta=v>-AVISO&&v<=0;if(v===-AVISO+4&&f.t>200)Sonido.toca('murci');
   if(v<=0){m.vuela=false;m.x=m.ida?m.xa:m.xb;m.yy=m.y-31;return}
   const q=v/VUELO/((Math.abs(m.xa-m.xb))/80);m.vuela=true;if(q>=1){m.t=0;m.ida=!m.ida;m.vuela=false;return}
   m.x=(m.ida?m.xa+(m.xb-m.xa)*q:m.xb+(m.xa-m.xb)*q);m.yy=m.y-2-29*Math.max(0,(Math.abs(2*q-1)-.68)/.32)}
  const deBandada=(b,i)=>{const u=b.t/170,s=Math.sin(i*2.4+u*9);return {x:Math.max(46,b.x+(96-b.x)*u+s*26*Math.min(1,u*4)),y:b.y+(16-b.y)*u**1.4+Math.cos(i*1.7+u*11)*14*Math.min(1,u*4),cuerpo:5}};
  f.deBandada=deBandada;

  f.paso=ent=>{
   f.t++;if(f.avisoT>0)f.avisoT--;if(f.quieta>0)f.quieta--;if(f.sacude>0)f.sacude--;
   const salir={x:1,arriba:false,abajo:false,saltaP:false,xP:false};
   f.goonies.forEach((g,i)=>{if(g.est==='muere'){if(++g.tm>90)f.pierde=g;return}g.paso(f.fin?salir:ent[i],f)});
   /* mecanismos */
   const hacia=(v,m,p)=>v<m?Math.min(m,v+p):Math.max(m,v-p);
   f.a1=hacia(f.a1,f.palanca?0:1,.1);f.a3=hacia(f.a3,f.palanca?1:0,.1);f.rampa=hacia(f.rampa,manivela.de?1:0,.08);planta();
   for(const c of f.campanas)if(c.t>0)c.t--;
   for(const r of f.rompe)r.t++;f.rompe=f.rompe.filter(r=>r.t<40);
   if(f.leido&&f.leido<200){f.leido++;const k=f.leido-10,i=k/16|0;if(k>=0&&k%16===0&&i<11&&i%4<3)Sonido.toca(MELODIAS[i/4|0][i%4]==='G'?'grave':'aguda')}
   if(f.tiro&&++f.tiro.t>70)f.tiro=null;
   if(f.fin){if(++f.fin>170)f.ganada=true;return}
   mueveBala();
   if(f.mecha>0){if(f.mecha%8===0)Sonido.toca('chispas');if(--f.mecha===0)dispara()}
   f.murcis.forEach(mueveMurci);if(f.bandada&&++f.bandada.t>170)f.bandada=null;
   for(const p of f.piedras){if(p.espera>0){p.espera--;continue}if(p.aviso>0){p.aviso--;continue}p.vy+=.12;p.y+=p.vy;if(p.y>=PL.suelo){p.fuera=true;f.rompe.push({x:p.x,y:PL.suelo,t:14});Sonido.toca('golpe')}}
   f.piedras=f.piedras.filter(p=>!p.fuera);

   /* pistas la primera vez que hacen falta */
   if(brand.y===PL.alta&&Math.abs(brand.x-X.empuja)<9&&f.bala.est==='lista'&&!f.cargado)unaVez('empuja','BRAND: Con arriba empujo la bala',200);
   if(andy.y===PL.suelo&&Math.abs(andy.x-X.palanca)<=6&&f.avisoT<=0)unaVez('toca','ANDY: Con arriba muevo la palanca',190);
   if(brand.y===PL.alta&&brand.x<16&&brand.est==='suelo'&&f.avisoT<=0)unaVez('manivela','BRAND: Con arriba levanto la rampa',190);

   /* portón abierto: salen juntos */
   if(f.abierto){f.abierto++;const en=f.goonies.filter(g=>g.vivo&&g.y===PL.suelo&&g.est==='suelo'&&g.x>=X.portal-1);
    if(f.abierto===150)di('¡Paso libre! Los dos, al portón',300);
    if(en.length===1&&f.avisoT<=0)unaVez('uno','Falta uno: los dos juntos o ninguno',220);
    if(en.length===2){f.fin=1;f.bandada=null;f.piedras=[];suma('juntos',200);di('¡A la isla!',170);return}}

   /* peligros */
   const b=f.bala,mata=b.est==='rueda'||b.est==='salta'||b.est==='cae';
   for(const g of f.goonies){if(!g.vivo||g.gracia>0)continue;
    const enEscala=g.est==='escalera',toca=mata&&!(enEscala&&g.y>b.y+4)&&tocan(g,{x:b.x,y:b.y,cuerpo:7},5),
     bicho=!enEscala&&(f.murcis.some(m=>m.vuela&&tocan(g,{x:m.x,y:m.yy,cuerpo:5},5))||f.bandada&&g.x>40&&[0,1,2,3,4,5].some(i=>tocan(g,deBandada(f.bandada,i),4))),
     piedra=f.piedras.some(p=>p.vy>0&&tocan(g,p,5));
    if(toca||bicho||piedra){g.suelta();g.muere();if(toca)unaVez('salta','¡La bala se salta, como las olas!',200)}}
  };
  f.pinta=()=>pinta(f);
  return f;
 }

 /* ---------- dibujo ---------- */
 let fondo;
 const azar=i=>{const s=Math.sin(i*77.3+5)*43758.5;return s-Math.floor(s)};
 const losa=(x,y,w)=>{P.rect(x,y,w,1,B);P.rect(x,y+1,w,2,R);P.rect(x,y+3,w,1,B)};
 const escalera=(x,y0,y1)=>{P.rect(x-4,y0,1,y1-y0,B);P.rect(x+3,y0,1,y1-y0,B);for(let y=y1-4;y>y0;y-=6)P.rect(x-3,y,6,1,B)};
 const cadena=(x0,y0,x1,y1,c=V)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));for(let i=0;i<=n;i+=2)P.p(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,c)};
 const roca=(x,y,w,h)=>{P.rect(x,y,w,h,N);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const a=(x+i)*3+(y+j)*7+((y+j)>>3)*5;if(a%5===0||(a%11===3))P.p(x+i,y+j,R)}};
 function pintaFondo(){
  P.campo.fill(N);
  /* cielo y luna sobre la batería */
  for(let i=0;i<34;i++)P.p(azar(i)*128,16+azar(i+40)*34,B);
  P.disco(92,30,5,10,B);P.disco(95,28,5,9,N);
  /* interior de piedra: unos pocos sillares */
  for(const [y0,y1] of[[PL.alta+6,PL.media-4],[PL.media+6,PL.baja-4],[PL.baja+6,PL.suelo-4]])for(let i=0;i<9;i++){const x=8+((i*37+y0*5)%112),y=y0+((i*23)%(y1-y0-4));P.rect(x,y,4,1,V);P.rect(x+3,y+3,4,1,V)}
  /* roca a los lados y bajo el suelo */
  roca(0,40,4,152);for(let y=34;y<192;y++){const w=y<60?Math.round((60-y)/3):0;roca(130+w,y,30-w,1)}
  P.rect(4,PL.alta,1,PL.suelo-PL.alta,B);P.rect(129,60,1,PL.baja-2-60,B);
  roca(4,PL.suelo+4,156,2);
  /* plantas */
  losa(4,PL.alta,60);losa(75,PL.alta,42);P.rect(116,PL.alta,1,4,B);
  losa(22,PL.media,14);P.rect(22,PL.media,1,4,B);P.rect(35,PL.media,1,4,B);losa(55,PL.media,74);
  losa(4,PL.baja,80);losa(95,PL.baja,22);P.rect(116,PL.baja,1,4,B);
  losa(4,PL.suelo,156);
  /* almenas de la batería */
  for(let x=78;x<116;x+=9)P.rect(x,PL.alta-2,5,2,R);
  /* cuñas que cambian el rumbo de la bala */
  for(const [x,y,s] of[[128,PL.media,-1],[74,PL.media,-1],[5,PL.baja,1],[36,PL.baja,1],[131,PL.suelo,-1]])for(let i=0;i<5;i++)P.rect(s<0?x-i:x+i,y-5+i,1,5-i,V);
  for(const [x,a,b] of[[X.l12,PL.alta,PL.media],[X.l23,PL.media,PL.baja],[X.l34,PL.baja,PL.suelo]]){P.rect(x-5,a,11,4,N);escalera(x,a-4,b)}
  /* estante de las balas */
  losa(38,30,34);P.rect(71,26,1,8,B);P.linea(38,30,35,32,B);P.linea(38,33,36,34,R);
  /* cadenas: manivela y rampa; palanca y compuertas */
  cadena(14,64,48,64);cadena(48,64,48,92);cadena(24,170,24,150);cadena(24,150,82,150);cadena(79,64,79,140);
  /* partitura */
  P.rect(21,117,14,15,R);P.rect(21,117,14,1,B);P.rect(21,131,14,1,B);for(let y=120;y<130;y+=3)P.rect(22,y,12,1,N);
  /* caja de música en su nicho */
  P.rect(105,40,11,10,N);P.rect(105,50,11,1,B);P.rect(105,40,1,10,V);P.rect(115,40,1,10,V);P.rect(105,39,11,1,V);
  fondo=P.campo.slice();
 }
 const GRANDE=['...BBB...','..BVVVB..','..BVVVB..','.BVVVVVB.','.BVVVVVB.','.BVVVVVB.','BVVVVVVVB','BBBBBBBBB'],CHICA=['..B..','.BRB.','.BRB.','BRRRB','BBBBB'];
 /* las mismas campanas, en pequeño, para los cerrojos */
 const NG=['.BBB.','.BVB.','BVVVB','BVVVB','BBBBB','..B..'],NA=['.....','.....','..B..','.BRB.','.BBB.','.....'],HECHA=l=>l.map(f=>f.replace(/B/g,'N'));
 function campana(c){const s=c.t>0?Math.round(Math.sin(c.t/4)*3*(c.t/70)):0,g=c.n==='G',y=c.y+(g?11:13);P.linea(c.x,c.y+4,c.x+s,y,B);
  P.conBorde(g?GRANDE:CHICA,c.x-(g?4:2)+s,y,false);P.rect(c.x-(c.t>0?s:0)-(g?1:0),y+(g?8:5),g?3:1,g?2:1,B)}
 const BOLA=['..BB..','.BVVB.','.BVVB.','BVVVVB','BVVVVB','BVVVVB','BVVVVB','.BVVB.','.BVVB.','..BB..'];
 function bola(x,y,giro=0){x=Math.round(x);y=Math.round(y);P.conBorde(BOLA,x-3,y-10,false);const a=giro*.22-2.2;P.p(x+(Math.cos(a)>0?0:-1),y-5+Math.round(Math.sin(a)*2),B)}
 const ALAS=[['B.......B','BB..B..BB','.BBBBBBB.','..BBRBB..','....B....'],['.........','...B.B...','.BBBBBBB.','BBBBRBBBB','B...B...B']];
 const murci=(x,y,t)=>P.conBorde(ALAS[(t>>2)%2],Math.round(x)-4,Math.round(y)-5,false);
 const flecha=(x,y,t)=>{if(t%24<15){y+=t%24>>3;P.rect(x-1,y-5,3,5,B);for(let i=0;i<4;i++)P.rect(x-3+i,y+i,7-2*i,1,B)}};
 /* compuerta con dos hojas que cuelgan al abrirse */
 const compuerta=(x0,x1,y,a)=>{const h=Math.round(a*7),w=Math.round((x1-x0)/2*(1-a));P.rect(x0,y,w,1,B);P.rect(x1-w,y,w,1,B);P.rect(x0,y+1,w,2,V);P.rect(x1-w,y+1,w,2,V);if(h){P.rect(x0,y,1,h+2,B);P.rect(x1-1,y,1,h+2,B);P.rect(x0+1,y+1,1,h,V);P.rect(x1-2,y+1,1,h,V)}};
 function porton(f){
  const ALTO_=46,y0=PL.suelo-ALTO_,cae=f.abierto?Math.min(1,f.abierto/50):0;
  P.rect(132,y0-4,28,4,B);P.rect(132,y0-3,28,2,V);P.rect(132,y0,2,ALTO_,B);P.rect(158,y0,2,ALTO_,B);P.rect(134,y0,24,ALTO_,N);
  /* detrás, el bosque */
  if(cae>0){for(let i=0;i<12;i++)P.p(135+azar(i+7)*22,y0+2+azar(i+90)*16,B);for(const [x,h] of[[137,26],[144,32],[151,24],[156,30]]){P.rect(x,PL.suelo-h,1,h,R);for(let j=0;j<h-8;j+=1){const w=1+(j%6>>1);P.rect(x-w,PL.suelo-h+j,w*2+1,1,V)}}}
  const d=Math.round(cae*cae*ALTO_);
  for(let y=y0+d;y<PL.suelo;y++)for(let x=134;x<158;x++){const yy=y-d;P.p(x,y,(x-134)%6===5?N:(yy-y0)%15===13?B:R)}
  if(cae>0){for(let i=0;i<8;i++)if(cae<1)P.rect(134+(i*11+f.t*3)%24,PL.suelo-3-(i*5+f.t)%9,2,1,i%2?B:R);return}
  for(let i=0;i<3;i++){const y=y0+3+i*15;
   if(i<f.cerrojo){P.disco(146,y+5,7,5,N);for(let k=0;k<8;k++)P.p(146+Math.cos(k*.8)*8,y+5+Math.sin(k*.8)*6,B);continue}
   const ya=i===f.cerrojo;P.rect(135,y-1,22,12,N);if(ya){P.rect(135,y-1,22,1,B);P.rect(135,y+10,22,1,B);P.rect(135,y-1,1,12,B);P.rect(156,y-1,1,12,B)}
   for(let k=0;k<3;k++){const x=137+k*7,ve=f.leido>10+(i*4+k)*16,hecha=ya&&k<f.notas;
    if(hecha)P.rect(x-1,y,7,10,B);
    const d=MELODIAS[i][k]==='G'?NG:NA;if(ve)P.dibujo(hecha?HECHA(d):d,x,y+2,false);else{P.rect(x+1,y+3,3,1,hecha?N:B);P.p(x+3,y+4,hecha?N:B);P.p(x+2,y+5,hecha?N:B);P.p(x+2,y+7,hecha?N:B)}}}
 }
 function canon(f){
  const n=Math.min(2,f.tiro?f.tiro.n:f.cerrojo),r=f.tiro?Math.max(0,8-f.tiro.t/4):0,x0=88-r,a=[-.27,-.1,.05][n],c=Math.cos(a),s=Math.sin(a)*1.7,y0=174;
  for(let i=0;i<27;i+=.5)for(let j=-5;j<=5;j++){const w=i<3?3.5:i>23?4.6:4;if(Math.abs(j)>w+.4)continue;P.p(x0+i*c-j*s*.12,y0+i*s+j,Math.abs(j)>w-.6||i<.6||i>26||(i>7&&i<8)?B:N)}
  P.rect(x0-2,y0-1,2,3,B);
  P.rect(x0+2,y0+5,16,4,R);P.rect(x0+2,y0+5,16,1,B);for(const x of[x0+4,x0+16]){P.disco(x,PL.suelo-5,3,5,B);P.disco(x,PL.suelo-5,2,3,R);P.p(x,PL.suelo-5,B)}
  if(f.cargado&&!f.mecha)P.rect(x0,y0-7,1,4,B);
  if(f.mecha){const k=Math.round(f.mecha/MECHA*6);P.rect(x0,y0-5-k,1,k+1,B);for(let i=0;i<5;i++)P.p(x0+((i*7+f.t)%5)-2,y0-6-k-((i*3+f.t)%4),i%2?R:B)}
  if(f.tiro){const t=f.tiro.t,q=Math.min(1,t/7),xb=x0+28*c,yb=y0+28*s,yf=PL.suelo-46+8+f.tiro.n*15;
   if(t<9){for(let i=0;i<10;i++){const w=i*.63,l=3+t+((i*5)%4);P.linea(xb,yb,xb+Math.abs(Math.cos(w))*l,yb+Math.sin(w)*l*1.4,i%2?B:R)}bola(xb+(146-xb)*q,yb+(yf-yb)*q)}
   for(let i=0;i<14;i++){const k=t-(i%5);if(k>0&&k<46)P.disco(xb+4+azar(i)*16+k*.25,yb-2-k*.5-azar(i+9)*8,Math.max(1,3-(k>>4)),Math.max(1,4-(k>>4)),i%3?B:V)}
   if(t>6&&t<40)for(let i=0;i<9;i++)P.rect(146-(t-6)*(azar(i)*.9),yf+Math.sin(i*2)*7+(t-6)**2*.02,2,1,i%2?R:B)}
 }
 function pinta(f){
  if(!fondo)pintaFondo();
  const t=f.t;P.campo.set(fondo);P.letra.fill(0);
  if(f.leido)for(let i=0;i<9;i++)if(f.leido>10+((i/3|0)*4+i%3)*16)P.dibujo(MELODIAS[i/3|0][i%3]==='G'?['VV','VV','V.']:['..','BB','B.'],23+i%3*4,118+(i/3|0)*4,false);
  if(!f.leido)for(const [x,y] of[[23,119],[27,122],[31,118],[24,125],[29,126],[32,123]]){P.rect(x,y,2,2,B);P.rect(x+1,y-3,1,3,B)}
  if(!f.pagina){P.rect(107,45,7,5,R);P.rect(107,44,7,1,B);P.rect(107,47,7,1,B);P.p(110,46,B);if(t%70<30)P.p(110+(t%70>>3),42-(t%70>>3),B)}
  else{P.rect(107,46,7,4,R);P.linea(107,45,111,41,B)}
  porton(f);
  compuerta(64,75,PL.alta,f.a1);compuerta(84,95,PL.baja,f.a3);
  /* contrapeso entre las dos compuertas */
  P.rect(77,Math.round(76+f.a3*46),5,7,R);P.rect(77,Math.round(76+f.a3*46),5,1,B);P.rect(77,Math.round(82+f.a3*46),5,1,B);
  /* rampa de la planta media */
  {const h=Math.round(f.rampa*9);for(let i=0;i<8;i++){const y=PL.media-Math.round(h*(7-i)/7);P.rect(47+i,y,1,1,B);P.rect(47+i,y+1,1,2,R);P.rect(47+i,y+3,1,Math.max(1,PL.media-y+1),i%3?N:R)}P.rect(47,PL.media-h,1,h+4,B);P.rect(48,64,1,Math.max(1,PL.media-h-64),N);cadena(48,64,48,PL.media-h-1,B)}
  f.campanas.forEach(campana);
  /* manivela */
  {const w=f.rampa*7,cx=8,cy=47;P.rect(cx-1,cy,2,11,R);P.disco(cx,cy,3,5,B);P.disco(cx,cy,2,4,N);P.linea(cx,cy,cx+Math.cos(w)*3,cy+Math.sin(w)*6,B);P.rect(cx+Math.cos(w)*3-1,cy+Math.sin(w)*6-1,2,3,B)}
  /* palanca de órgano */
  {const s=f.palanca?1:-1,k=f.quieta/14,x=X.palanca;P.rect(x-5,PL.suelo-4,11,4,R);P.rect(x-5,PL.suelo-4,11,1,B);const q=s*(1-2*k)*5;P.linea(x,PL.suelo-4,x+q,PL.suelo-15,B);P.linea(x+1,PL.suelo-4,x+1+q,PL.suelo-15,B);P.disco(x+q,PL.suelo-16,2,3,V);P.p(x+q,PL.suelo-17,B);}
  /* balas de reserva */
  {const n=f.balas-(f.bala.est==='rota'||f.bala.est==='nada'?0:1);for(let i=0;i<n;i++)bola(41+i*7,29)}
  const b=f.bala;canon(f);if(['llega','lista','rueda','salta','cae'].includes(b.est))bola(b.x,b.y,b.giro);
  for(const r of f.rompe)for(let i=0;i<7;i++)P.rect(r.x+Math.cos(i*1.3)*r.t*.4,r.y-3-Math.abs(Math.sin(i*2.1))*r.t*.5+r.t*r.t*.012,2,1,i%2?V:B);
  for(const g of f.goonies)g.pinta();
  /* piedras: primero cae polvo */
  for(const p of f.piedras){if(p.espera>0)continue;if(p.aviso>0){for(let i=0;i<4;i++)P.p(p.x-2+(i*3+t)%5,PL.baja+5+((t+i*7)%16),i%2?B:R);continue}P.disco(p.x,p.y-3,3,4,B);P.disco(p.x,p.y-3,2,3,R)}
  /* murciélagos: duermen colgados, abren los ojos y vuelan */
  for(const m of f.murcis){if(m.vuela)murci(m.x,m.yy,t);else{const x=Math.round(m.x),y=m.y-38;P.rect(x-1,y,3,5,V);P.rect(x-2,y+1,1,3,V);P.rect(x+2,y+1,1,3,V);P.p(x,y+5,V);if(m.alerta&&t%10<7){P.p(x-1,y+4,B);P.p(x+1,y+4,B);if(t%10<4)murci(x,y+7,t)}}}
  if(f.bandada)for(let i=0;i<6;i++){const q=f.deBandada(f.bandada,i);murci(q.x,q.y,t+i*3)}
  /* flechas de ayuda */
  if(f.abierto>50&&!f.fin)flecha(146,150,t);
  else if(!f.abierto){if(f.cargado&&!f.mecha)flecha(X.mecha,158,t);else if(!f.usoPalanca)flecha(X.palanca,164,t);else if(f.fallos&&!f.leido)flecha(X.partitura,112,t);if(!f.usoBala&&f.bala.est==='lista')flecha(X.bala,42,t)}
  if(f.sacude>0&&f.sacude%4<2){const o=P.campo.slice();for(let y=16;y<ALTO;y++)for(let x=1;x<ANCHO;x++)P.campo[y*ANCHO+x]=o[y*ANCHO+x-1]}
 }
 return {crea,nombre:'LA BATERÍA DE CAÑONES',numero:4,verso:['Tres veces retumba,','tres veces caerá;','la bala que canta','la puerta abrirá.'],
  pareja:[['andy','ANDY','Lee música y mueve la palanca'],['brand','BRAND','Empuja balas y alza la rampa']],vidas:3,
  diario:'En la caja, una nota de Inés: «Willy pidió cañones. Yo les puse campanas. En una isla sin eco, solo así sabré quién llama a mi puerta».',CLAVE,MELODIAS,CAMPANAS,PL,X,D,VEL,BALAS,MECHA,AVISO,DESCANSO,VUELO,PIEDRAS};
})();
