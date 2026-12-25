/* Fase 2: el Infierno encallado. Brand y Stef.
   Brand acciona la bomba y el agua de la bodega baja mientras no la suelte; Stef bucea hasta la llave del
   cabrestante y suelta el ancla; el barco se inclina y un barril rueda hasta servir de peldaño a Brand.
   Con los dos al timón, el Infierno zarpa. */
'use strict';
const Fase2=(()=>{
 const P=Pantalla, PL={toldilla:40,barril:52,cubierta:62,medio:102,fondo:186};
 const X={cabrestante:27,barril0:40,escalera:54,mastil:84,barril1:111,escala:122,timon:138,bomba:24,canon:88,escotilla:112,cofre:28,mamparo0:76,mamparo1:82,medusa:98};
 const LLENO=104, BAJO=142, MAMPARO=162;              // nivel del agua y canto inferior del mamparo
 /* HONDO: desde este nivel queda aire sobre el agua en toda la bodega. Ida y vuelta sin respirar con la bomba en marcha:
    unos 410 pasos nadando perfecto y hasta 470 con torpeza. Con la bodega llena, Stef no cruza el mamparo. */
 const AIRE=Math.round(600/DIF), HONDO=118, PENDULO=Math.round(200/DIF), MEDUSA=Math.round(220/DIF);

 /* el gancho cuelga de la cruceta: en los extremos pasa por encima de las cabezas */
 const gancho=t=>{const s=Math.sin(t/PENDULO*6.2832);return {x:X.mastil+16*s,y:57-28*s*s,cuerpo:7}};
 function crea(puntos){
  const f={t:0,nivel:LLENO,aire:AIRE,llave:false,ancla:0,zarpa:0,tilt:0,canon:0,pagina:null,paginaCogida:false,avisoT:0,aviso:'',hechos:new Set(),dichos:new Set(),burbujas:[],bombaT:0,senala:0,ganada:false};
  const di=(s,ms=170)=>{f.aviso=s;f.avisoT=ms}, unaVez=(id,s,ms)=>{if(!f.dichos.has(id)){f.dichos.add(id);di(s,ms)}};
  const no=s=>{if(f.avisoT<=0||f.aviso!==s){Sonido.toca('no');di(s,200)}};
  const suma=(id,n)=>{if(!f.hechos.has(id)){f.hechos.add(id);puntos(n);Sonido.toca('punto')}};
  const bomba={id:'bomba',de:null}, soloStef=g=>g.nombre==='stef';
  f.bomba=bomba;f.agarres=[];f.postes=[];f.pisos=[PL.cubierta,PL.medio];
  f.escaleras=[{x:X.escalera,y0:PL.cubierta,y1:PL.medio},
   {x:X.escotilla,y0:PL.medio,y1:PL.fondo,puede:soloStef,id:'escotilla'},
   {x:X.escala,y0:PL.toldilla,y1:PL.cubierta,puede:soloStef,id:'escala'}];
  f.goonies=[new Goonie('brand',138,PL.medio,-1),new Goonie('stef',126,PL.medio,-1)];
  f.barril={x:X.barril0,y:PL.cubierta,vx:0,est:'quieto',cuerpo:9,giro:0};
  f.cangrejos=[{x:70,y:PL.medio,a:62,b:100,v:.5,mira:1,espera:0,cuerpo:5,t:0},{x:60,y:PL.fondo,a:42,b:100,v:.45,mira:-1,espera:0,cuerpo:5,t:0}];
  f.medusa={x:X.medusa,y:150,cuerpo:8};f.gancho=gancho(0);
  const peldano={x0:106,x1:116,y:PL.barril}, toldilla={x0:117,x1:147,y:PL.toldilla};
  f.plataformas=[toldilla];

  f.limites=g=>g.y>PL.cubierta+.01?[19,142]:g.y>PL.toldilla?[19,X.escala]:[19,146];
  f.cerrada=(q,g)=>no(q.id==='escala'?'BRAND: Esa escala no aguanta mi peso':'BRAND: ¿Bucear yo? Ni hablar');
  f.usa=g=>{
   if(g.y===PL.medio){
    if(Math.abs(g.x-X.bomba-8)<=8){
     if(g.nombre!=='brand'){no('STEF: ¡Durísima! Esto es cosa de Brand');return true}
     if(!bomba.de){g.est='agarra';g.ref=bomba;bomba.de=g;g.x=X.bomba+10;g.mira=-1;suma('bomba',200);di('BRAND: ¡Aguanto! El agua baja')}
     return true}
    if(Math.abs(g.x-X.canon)<=8&&g.nombre==='brand'&&!f.canon){f.canon=1;Sonido.toca('trampilla');f.pagina={x:X.canon-10,y:84};return true}
    return false}
   if(g.y===PL.cubierta&&Math.abs(g.x-X.cabrestante-3)<=8&&!f.ancla){
    if(f.llave&&g.nombre==='stef'){f.ancla=1;Sonido.toca('ancla');suma('ancla',300);di('¡El ancla cae! El barco se inclina',220)}
    else no(f.llave?'BRAND: La llave la tiene Stef':'El cabrestante está cerrado con llave');
    return true}
   if(g.y===PL.toldilla&&Math.abs(g.x-X.timon)<=8&&!f.ancla){no('El timón no gira: el ancla lo sujeta');return true}
   return false};

  /* ---------- agua ---------- */
  const enHueco=x=>Math.abs(x-X.escotilla)<=6;
  f.respira=g=>g.y<=f.nivel+9&&(enHueco(g.x)||f.nivel>=HONDO);
  f.nada=(g,x,y)=>{
   const a=X.mamparo0-5,b=X.mamparo1+5;x=Math.max(23,Math.min(136,x));
   if(f.nivel<HONDO&&g.x>=b&&x<b){x=b;g.vx=0;if(g.y-7>=MAMPARO-4){f.senala=260;no('STEF: Así no llego. ¡Brand, la bomba!')}}
   if(x>a&&x<b&&g.y-7<MAMPARO){x=g.x<=a?a:b;g.vx=0}
   /* perdona la esquina del mamparo al subir pegado a él */
   if(y<MAMPARO+7&&g.vy<0){if(x>b-4&&x<b)x=b;else if(x<a+4&&x>a)x=a}
   let arriba=Math.max(f.nivel+5,enHueco(x)?0:113);if(x>a&&x<b)arriba=Math.max(arriba,MAMPARO+7);
   g.x=x;g.y=Math.max(arriba,Math.min(PL.fondo-1,y))};
  f.mojado=g=>{if(g.ref?.id!=='escotilla'||g.y<=f.nivel+11)return false;
   g.est='nada';g.ref=null;g.vx=g.vy=0;g.y=Math.max(f.nivel+5,g.y-4);Sonido.toca('agua');
   if(f.nivel<HONDO&&!bomba.de){f.senala=260;di('STEF: ¡Llena hasta arriba! ¿Y la bomba?',220)}return true};
  f.saleDelAgua=g=>{if(enHueco(g.x)&&g.y<=f.nivel+7){g.est='escalera';g.ref=f.escaleras[1];g.x=X.escotilla;g.y=f.nivel+8;Sonido.toca('agua')}};

  const patrulla=c=>{if(c.espera>0){c.espera--;return}c.t++;c.x+=c.mira*c.v*DIF;if(c.x>c.b||c.x<c.a){c.x=Math.max(c.a,Math.min(c.b,c.x));c.mira*=-1;c.espera=Math.round(45/DIF)}};
  const quieto={x:0,arriba:false,abajo:false,saltaP:false,xP:false};

  f.paso=ent=>{
   f.t++;if(f.avisoT>0)f.avisoT--;if(f.senala>0)f.senala--;
   const stef=f.goonies[1], bombeaba=bomba.de, antes=f.nivel;
   f.goonies.forEach((g,i)=>{if(g.est==='muere'){if(++g.tm>90)f.pierde=g;return}g.paso(f.zarpa?quieto:ent[i],f)});

   /* bomba y marea */
   if(bomba.de){f.bombaT++;if(f.bombaT%30===1)Sonido.toca('bomba');f.nivel=Math.min(BAJO,f.nivel+.12);if(antes<BAJO&&f.nivel===BAJO&&!f.llave)di('El agua ha bajado: ¡ahora, Stef!')}
   else{f.nivel=Math.max(LLENO,f.nivel-.07*DIF);if(bombeaba&&stef.est==='nada')di('¡El agua vuelve a subir! Sal, Stef')}

   /* aire de Stef */
   if(stef.est==='nada'&&!f.respira(stef)){f.aire--;
    if(f.t%22===0){f.burbujas.push({x:stef.x+stef.mira*6,y:stef.y-6});Sonido.toca('burbuja')}
    if(f.aire===Math.round(AIRE*.45))di(f.nivel<HONDO?'¡Vuelve a la escotilla, Stef!':'¡Sube a respirar, Stef!');
    if(f.aire<130&&f.aire%26===0)Sonido.toca('aire');
    if(f.aire<=0&&stef.vivo){stef.gracia=0;stef.muere();di(f.nivel<HONDO?'¡Se quedó sin aire en la bodega llena!':'¡Sin aire! Sobre el agua se respira',220)}}
   else if(f.aire<AIRE){if(f.aire<AIRE-60&&stef.est==='nada'){Sonido.toca('respira');if(f.nivel>=HONDO)unaVez('respira','STEF: ¡Aquí arriba se respira!')}f.aire=stef.est==='nada'?Math.min(AIRE,f.aire+12):AIRE}
   for(const b of f.burbujas){b.y-=.7;b.x+=Math.sin(b.y/3)*.3}f.burbujas=f.burbujas.filter(b=>b.y>Math.max(f.nivel+1,106));

   /* llave */
   if(!f.llave&&stef.est==='nada'&&Math.abs(stef.x-X.cofre)<7&&stef.y>172){f.llave=true;Sonido.toca('llave');suma('llave',300);di('STEF: ¡La llave del cabrestante!')}

   /* el ancla suelta inclina el barco y el barril rueda */
   const b=f.barril;
   if(f.ancla){if(f.ancla<400)f.ancla++;
    if(b.est==='quieto'&&f.ancla>45){b.est='rueda';Sonido.toca('cruje')}
    if(b.est==='rueda'){b.vx=Math.min(1.25*DIF,b.vx+.022*DIF);b.x+=b.vx;b.giro+=b.vx;if(f.t%6===0)Sonido.toca('rueda');
     if(b.x>=X.barril1){b.x=X.barril1;b.est='fin';f.plataformas.push(peldano);Sonido.toca('golpe');di('El barril sirve de peldaño')}}
    f.tilt=b.est==='fin'?Math.max(0,f.tilt-.05):Math.min(3,f.tilt+.07)}

   /* peligros */
   f.cangrejos.forEach(patrulla);
   const lo=Math.max(f.nivel+12,118);f.medusa.y=lo+(180-lo)*(.5-.5*Math.cos(f.t/MEDUSA*6.2832));
   f.gancho=gancho(f.t);
   if(f.canon&&f.canon<16)f.canon++;
   if(f.pagina&&f.pagina.y<PL.medio){f.pagina.y+=.5;f.pagina.x+=Math.sin(f.t/8)*.25}

   for(const g of f.goonies){if(!g.vivo||f.zarpa)continue;
    if(f.pagina&&Math.abs(g.x-f.pagina.x)<6&&g.y===PL.medio&&f.pagina.y>100){f.pagina=null;f.paginaCogida=true;puntos(500);Sonido.toca('pagina');f.leePagina=true}
    const mal=f.cangrejos.some(c=>tocan(g,c,6))||tocan(g,f.gancho,5)||g.est==='nada'&&tocan(g,f.medusa,7)||b.est==='rueda'&&tocan(g,b,7);
    if(mal&&g.gracia<=0){const mojada=g.est==='nada';g.suelta();g.muere();if(mojada)pierdeLlave()}}
   if(stef.est==='muere'&&f.aire<=0)pierdeLlave();
   if(stef.est==='muere')f.aire=AIRE;

   /* los dos al timón */
   const arriba=f.goonies.filter(g=>g.vivo&&g.y===PL.toldilla&&g.est==='suelo'&&g.x>=126);
   if(f.zarpa){if(++f.zarpa>150)f.ganada=true}
   else if(f.ancla&&b.est==='fin'&&arriba.length===2){f.zarpa=1;suma('zarpa',200);Sonido.toca('timon');di('¡El Infierno zarpa!',400);arriba.forEach(g=>g.mira=1)}
   else if(f.ancla&&arriba.length===1&&arriba[0].x>132&&f.avisoT<=0)di('Hacen falta los dos al timón');
  };
  /* si se ahoga o la atrapan bajo el agua, la llave vuelve al cofre */
  function pierdeLlave(){if(f.llave&&!f.ancla){f.llave=false;di(f.goonies[1].est==='muere'&&f.aire<=0?'Sin aire: la llave vuelve al cofre':'La llave vuelve al cofre',200)}}
  f.pinta=()=>pinta(f);
  f.medidor=()=>f.aire<AIRE?f.aire/AIRE:null;
  return f;
 }

 /* ---------- dibujo ---------- */
 let fondo,fondoLetra;
 const izq=y=>y<150?16:16+Math.round(((y-150)/36)**2*5), der=y=>159-izq(y);
 const escalera=(x,y0,y1)=>{P.rect(x-4,y0,1,y1-y0,B);P.rect(x+3,y0,1,y1-y0,B);for(let y=y1-4;y>y0;y-=6)P.rect(x-3,y,6,1,B)};
 const losa=(x,y,w)=>{P.rect(x,y,w,1,B);P.rect(x,y+1,w,2,R);P.rect(x,y+3,w,1,B)};
 const tonel=(x,y)=>{P.rect(x,y,8,12,R);P.rect(x,y+2,8,1,B);P.rect(x,y+8,8,1,B);P.rect(x+1,y-1,6,1,B)};
 const ventana=(x,y)=>{P.rect(x,y,7,8,B);P.rect(x+1,y+1,5,6,V);P.rect(x+3,y+1,1,6,B)};
 function pintaFondo(){
  P.limpia();
  P.rect(0,16,160,140,V);for(let i=0;i<70;i++){const q=n=>{const s=Math.sin(n*91.7+8)*43758.5;return s-Math.floor(s)};P.p(q(i)*160,18+q(i+300)*120,B)}
  P.disco(18,30,4,7,B);P.disco(20,28,4,6,V);
  /* rocas de la cala y arena */
  for(let x=0;x<160;x++){const y=146+Math.round(3*Math.sin(x/6)+4*Math.cos(x/17));P.rect(x,y,1,192-y,N);P.p(x,y,R);P.trama(x,y+1,1,191-y,R,3)}
  /* mástil, verga y jarcias */
  P.linea(84,16,14,60,R);P.linea(84,16,112,40,R);
  P.rect(83,16,3,PL.cubierta-16,R);P.rect(83,16,1,PL.cubierta-16,B);P.rect(80,28,9,2,B);
  /* casco */
  for(let y=PL.cubierta;y<192;y++){const a=izq(Math.min(y,186)),b=der(Math.min(y,186));P.rect(a-5,y,b-a+11,1,N);
   if(y<189){P.rect(a-5,y,4,1,y%5===4?N:R);P.rect(b+2,y,4,1,y%5===4?N:R);P.p(a-1,y,B);P.p(b+1,y,B);if(y%5===1&&(y/5|0)%2){P.p(a-4,y,B);P.p(b+4,y,B)}}}
  P.rect(18,PL.fondo,124,1,B);P.rect(18,PL.fondo+1,124,2,R);P.rect(20,189,120,1,B);
  /* boquete por donde entran */
  P.rect(143,82,7,20,N);for(let i=0;i<20;i+=3){P.p(149-(i%2),82+i,B);P.p(148,83+i,R)}P.linea(143,81,150,79,B);
  /* costillas de la bodega */
  for(const x of[36,52,66,92,128])for(let y=108;y<PL.fondo;y++){const k=Math.round(((y-147)/39)**2*3);P.p(x+(x<80?-k:k),y,R)}
  /* bodega: trastos hundidos */
  tonel(122,174);tonel(131,174);P.rect(126,162,9,11,R);P.rect(126,162,9,1,B);P.rect(126,162,1,11,B);P.linea(127,172,134,163,B);
  P.rect(52,180,12,6,R);P.rect(52,180,12,1,B);P.linea(53,185,63,181,B);
  losa(16,PL.cubierta,128);losa(16,PL.medio,128);P.rect(12,PL.cubierta,4,1,B);P.rect(144,PL.cubierta,4,1,B);
  /* borda */
  for(let x=13;x<20;x+=3)P.rect(x,54,1,8,B);P.rect(12,53,8,1,B);
  /* castillo de popa: camarote y toldilla */
  P.rect(126,44,24,18,N);P.rect(126,44,1,18,B);P.rect(149,44,1,18,B);for(let x=128;x<149;x+=4)P.rect(x,44,1,18,R);ventana(130,48);ventana(140,48);
  losa(117,PL.toldilla,33);P.rect(148,28,1,12,B);P.rect(143,31,1,9,B);P.rect(143,30,8,1,B);P.rect(149,22,4,5,B);P.rect(150,23,2,3,R);P.rect(150,27,1,3,B);
  /* escala de cuerda: solo para Stef */
  for(let y=PL.toldilla+4;y<PL.cubierta;y++){P.p(119,y,y%2?B:R);P.p(125,y,y%2?B:R)}for(let y=46;y<61;y+=5)P.linea(119,y,125,y+1,B);
  /* tope del barril */
  P.rect(116,59,2,3,B);
  /* entrepuente: ojos de buey, hamaca, farol, cañones */
  for(const x of[40,72,102,132]){P.disco(x,78,3,5,B);P.disco(x,78,2,4,V)}
  P.linea(60,74,66,80,B);P.linea(66,80,72,81,B);P.linea(72,81,80,74,B);P.trama(64,80,12,3,R);
  P.rect(116,66,1,6,B);P.rect(114,72,5,7,B);P.rect(115,73,3,5,R);
  /* cofre de la bodega */
  P.rect(X.cofre-5,176,11,10,R);P.rect(X.cofre-5,176,11,1,B);P.rect(X.cofre-5,180,11,1,B);P.rect(X.cofre-1,179,3,4,B);P.p(X.cofre,181,N);
  /* escaleras */
  P.rect(X.escalera-4,PL.cubierta,9,4,N);escalera(X.escalera,PL.cubierta-5,PL.medio);
  P.rect(X.escotilla-5,PL.medio,11,4,N);P.rect(X.escotilla-6,PL.medio,1,4,B);P.rect(X.escotilla+6,PL.medio,1,4,B);escalera(X.escotilla,PL.medio,PL.fondo);
  /* mamparo */
  for(let y=106;y<MAMPARO;y++){P.rect(X.mamparo0,y,7,1,y%7===6?N:R);P.p(X.mamparo0,y,B);P.p(X.mamparo1,y,B)}P.rect(X.mamparo0,MAMPARO-1,7,1,B);
  fondo=P.campo.slice();fondoLetra=P.letra.slice();
 }
 const CANGREJO=[['..B.....B..','.BB.B.B.BB.','.B..RRR..B.','..RRRRRRR..','..RRRRRRR..','.B.B...B.B.'],['...........','.B..B.B..B.','BB..RRR..BB','.BRRRRRRRB.','..RRRRRRR..','..B.B.B.B..']];
 const MEDUSA_=[['..BBBBB..','.BBBBBBB.','BBBRBRBBB','.R.R.R.R.','.R.R.R.R.','..R.R.R..','..R...R..'],['...BBB...','.BBBBBBB.','.BRBRBRB.','.R.R.R.R.','..R.R.R..','..R.R.R..','.R..R..R.']];
 function pinta(f){
  if(!fondo)pintaFondo();
  P.campo.set(fondo);P.letra.set(fondoLetra);const t=f.t,L=Math.round(f.nivel);
  /* agua: tiñe lo negro de la bodega */
  for(let y=Math.max(L,106);y<PL.fondo;y++){const a=izq(y),b=der(y);for(let x=a;x<=b;x++){const i=y*ANCHO+x;if(P.campo[i]===N)P.campo[i]=V}}
  if(L>106)for(let x=17;x<143;x++)if((x<X.mamparo0||x>X.mamparo1)&&(x+(t>>3))%7<5)P.p(x,L+((x+(t>>4))%14<7?0:1),B);
  if(L<=108)for(let x=X.escotilla-4;x<=X.escotilla+4;x++)P.p(x,104+((x+(t>>4))%4<2?0:1),(x+(t>>3))%5?V:B);
  for(let y=112;y<184;y+=9)for(let i=0;i<4;i++){const x=20+((i*37+y*5+(t>>4))%118);if(y>L+5&&P.campo[y*ANCHO+x]===V)P.rect(x,y,3,1,N)}
  /* bomba: palanca que gira con Brand */
  const q=f.bomba.de?f.bombaT/8:.6;P.rect(X.bomba-5,88,9,14,R);P.rect(X.bomba-5,88,9,1,B);P.rect(X.bomba-5,88,1,14,B);P.rect(X.bomba+3,88,1,14,B);P.rect(X.bomba-6,100,11,2,B);P.rect(17,84,2,18,B);P.rect(17,84,6,2,B);
  P.disco(X.bomba-1,94,2,3,B);P.linea(X.bomba-1,94,X.bomba-1+Math.cos(q)*6,94+Math.sin(q)*7,B);P.rect(X.bomba-2+Math.cos(q)*6,93+Math.sin(q)*7,3,3,B);
  if(f.senala>0&&!f.bomba.de&&t%24<15){const y=74+(t%24>>3);P.rect(X.bomba-2,y-5,3,5,B);for(let i=0;i<4;i++)P.rect(X.bomba-4+i,y+i,7-2*i,1,B)}
  if(f.bomba.de)for(let i=0;i<3;i++)P.rect(8-((t>>2)+i*3)%8,84+((t>>1)+i*5)%16,2,2,B);
  /* cañón que Brand puede empujar */
  const cx=X.canon+Math.round(f.canon*.4);P.disco(cx-4,99,2,3,R);P.disco(cx+5,99,2,3,R);P.rect(cx-6,92,14,5,B);P.rect(cx-8,93,3,3,B);P.rect(cx+8,91,2,7,B);P.rect(cx-5,93,12,2,N);P.rect(cx-6,97,14,1,R);
  if(!f.canon&&t%110<10){P.p(77,88,B);P.p(78,87,B);P.p(79,88,B);P.p(78,89,B)}
  if(f.pagina){P.rect(f.pagina.x-2,f.pagina.y-5,5,5,B);P.rect(f.pagina.x-1,f.pagina.y-4,3,1,V);P.rect(f.pagina.x-1,f.pagina.y-2,3,1,V)}
  /* cabrestante, cadena y ancla */
  const k=X.cabrestante;P.rect(k-4,51,9,11,R);P.rect(k-5,50,11,2,B);P.rect(k-5,60,11,2,B);for(let i=0;i<3;i++)P.rect(k-3+((i*3+(f.ancla&&f.ancla<120?t>>1:0))%8),52,1,8,B);
  if(!f.ancla){P.rect(k-1,45,3,4,B);P.p(k,47,N)}
  const cae=f.ancla*1.6|0;for(let y=60;y<150;y+=2)if(y>=60+cae)P.p(8+(y>>1)%2,y,B);
  if(cae<90)for(const [c,d] of[[N,1],[B,0]]){const y=148+(cae>>2);P.rect(8-d,y,1+2*d,13,c);P.rect(6-d,y+2,5+2*d,1,c);P.linea(4,y+8+d,8,y+13+d,c);P.linea(12,y+8+d,8,y+13+d,c)}
  /* llave */
  const pintaLlave=(x,y)=>{P.rect(x-2,y,2,3,B);P.rect(x,y+1,4,1,B);P.p(x+3,y+2,B)};
  if(!f.llave&&t%50<38)pintaLlave(X.cofre,170);
  /* vela y verga */
  const v=Math.max(0,Math.min(1,(f.zarpa-20)/70));
  if(v>0)for(let y=0;y<34*v;y++){const c=Math.round(3*Math.sin(y/34*3.14)),a=y%9===8;for(let x=-20;x<=20;x++)P.p(84+x+c,20+y,a?R:B)}
  else{for(let x=-20;x<=20;x++)P.rect(84+x,20,1,3+((x+21)%7<4?2:0),(x+21)%7===6?R:B)}
  P.rect(62,18,45,1,R);P.rect(62,19,45,1,B);
  /* gancho que se balancea */
  if(!f.zarpa){const g=f.gancho;P.linea(84,29,g.x,g.y-7,B);P.rect(g.x-3,g.y-7,7,8,N);P.rect(g.x-2,g.y-7,5,6,R);P.rect(g.x-2,g.y-7,5,1,B);P.rect(g.x-2,g.y-4,5,1,B);P.p(g.x,g.y-1,B);P.p(g.x+1,g.y,B);P.p(g.x-1,g.y,B)}
  /* timón */
  const r=f.zarpa?f.zarpa/10:f.ancla?Math.sin(t/40)*.3:0;for(let i=0;i<4;i++){const w=r+i*Math.PI/4,c=Math.cos(w),s=Math.sin(w);P.linea(X.timon-c*5,31-s*8,X.timon+c*5,31+s*8,R)}for(let i=0;i<40;i++){const w=i/40*6.283;P.p(X.timon+Math.round(Math.cos(w)*3),31+Math.round(Math.sin(w)*5),B)}P.rect(X.timon,36,1,4,B);
  /* barril */
  const b=f.barril,bx=Math.round(b.x);P.disco(bx,56,5,6,N);P.disco(bx,57,4,5,R);for(let i=0;i<30;i++){const w=i/30*6.283;P.p(bx+Math.round(Math.cos(w)*4),57+Math.round(Math.sin(w)*4.6),B)}
  {const w=b.giro/4,c=Math.cos(w),s=Math.sin(w);P.linea(bx-c*2.4,57-s*3.4,bx+c*2.4,57+s*3.4,B);P.p(bx-s*2,57+c*3,N);P.p(bx+s*2,57-c*3,N)}
  if(b.est==='quieto'){P.linea(bx-7,61,bx-3,53,B);P.linea(bx+3,53,bx+7,61,B)}
  /* medusa y cangrejos */
  P.conBorde(MEDUSA_[(t>>4)%2],f.medusa.x-4,Math.round(f.medusa.y)-7,false);
  for(const c of f.cangrejos)P.conBorde(CANGREJO[c.espera>0?(t>>3)%2:(c.t>>3)%2],Math.round(c.x)-5,c.y-6,false);
  for(const o of f.burbujas){P.p(o.x,o.y,B);P.p(o.x+1,o.y,B);P.p(o.x,o.y-1,B)}
  for(const g of f.goonies)g.pinta();
  if(f.llave&&!f.ancla){const g=f.goonies[1];if(g.vivo)pintaLlave(Math.round(g.x-g.mira*8),Math.round(g.y-(g.est==='nada'?5:9)))}
  /* el barco se inclina: cada columna sube o baja un poco */
  const w=f.zarpa?Math.sin(f.zarpa/14)*1.4:f.tilt;
  if(Math.abs(w)>=.5){const o=P.campo.slice();for(let x=0;x<ANCHO;x++){const d=Math.round((x-80)/80*w);if(d)for(let y=16;y<ALTO;y++){const s=y-d;P.campo[y*ANCHO+x]=s>=16&&s<ALTO?o[s*ANCHO+x]:N}}}
 }
 return {crea,gancho,nombre:'EL INFIERNO ENCALLADO',numero:2,verso:['Uno da vueltas','y el agua se va;','quien baje después','la llave traerá.'],
  pareja:[['brand','BRAND','Mueve lo que nadie puede'],['stef','STEF','Bucea sin miedo']],
  diario:'En la cámara del capitán hay dos camas y dos tazas. El cuaderno de a bordo está corregido con letra zurda. Willy no navegaba solo: el rumbo lo marcaba Inés.',PL,X,AIRE};
})();
