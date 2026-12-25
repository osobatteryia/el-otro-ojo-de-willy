/* Fase 1: el museo de Astoria. Mikey y Chunk.
   Chunk hace palomitas y Jake deja su puesto; Mikey se cuelga del timón y abre la trampilla;
   Chunk baja y tira de la cadena para mantenerla abierta; Mikey baja y salen juntos. */
'use strict';
const Fase1=(()=>{
 const P=Pantalla, PL={alta:68,media:108,baja:148,sotano:186};
 const X={maquina:40,poste:62,esc1:82,esc2:22,retrato:113,timon:119,cuerda:141,trampilla:111,cadena:50,carbon:24,reja:143,muro0:100,muro1:107};
 const DUR_PALOMITAS=Math.round(60*18/DIF), RECARGA=60*4, HUESOS=[46,84,64], CICLO=Math.round(150/DIF), TIEMBLA=Math.round(45/DIF);

 function crea(puntos){
  const f={t:0,palomitas:0,recarga:0,trampa:0,reja:0,hueso:null,nHueso:0,pagina:null,paginaCogida:false,timonT:0,hechos:new Set(),avisoT:0,aviso:'',mota:[],ganada:false};
  f.agarres=[{id:'timon',x:X.timon,y:42,suelo:PL.alta,de:null},{id:'cadena',x:X.cadena,y:160,suelo:PL.sotano,de:null}];
  const abierta=()=>f.trampa>=12;
  f.escaleras=[
   {x:X.esc1,y0:PL.media,y1:PL.baja},{x:X.esc2,y0:PL.alta,y1:PL.media},
   {x:X.trampilla,y0:PL.baja,y1:PL.sotano,baja:abierta,sube:abierta,id:'trampilla'},
   {x:X.carbon,y0:PL.baja,y1:PL.sotano,baja:()=>false,id:'carbon'}];
  f.postes=[{x:X.poste,y0:PL.media,y1:PL.baja,poste:true},{x:X.cuerda,y0:PL.alta,y1:PL.baja,poste:true}];
  f.goonies=[new Goonie('mikey',34,PL.baja),new Goonie('chunk',22,PL.baja)];
  f.jake={x:112,y:PL.baja,mira:-1,est:'guardia',t:0,cuerpo:18,espera:0,mueve:false};
  f.rata={x:40,y:PL.sotano,mira:1,espera:0,cuerpo:4,t:0};
  const di=(s,ms=150)=>{f.aviso=s;f.avisoT=ms};
  const suma=(id,n)=>{if(!f.hechos.has(id)){f.hechos.add(id);puntos(n);Sonido.toca('punto')}};

  f.limites=g=>{
   if(g.y>PL.baja+20)return [19,f.reja>=20?170:X.reja-4];
   if(g.y<=PL.alta&&g.y>PL.alta-20&&g.nombre!=='mikey')return g.x<X.muro0?[19,X.muro0-5]:[X.muro1+5,145];
   if(g.y<=PL.alta&&g.est==='aire')return g.x<X.muro0?[19,X.muro0-5]:[X.muro1+5,145];
   return [19,144]};
  f.hueco=g=>g.nombre==='mikey'&&g.y===PL.alta&&g.x>X.muro0-5&&g.x<X.muro1+5;
  f.choca=g=>{if(g.nombre==='chunk'&&g.y===PL.alta&&g.x>90&&g.x<X.muro0&&f.avisoT<=0)di('CHUNK: ¡Por ahí yo no quepo!')};
  f.cerrada=q=>{const s=q.id==='trampilla'?(f.trampa>0?'Cerrada aún: espera a que se abra':'Cerrada. ¿Y ese timón de arriba?'):'Cerrada. Por aquí solo se sube';
   if(f.avisoT<=0||f.aviso!==s){Sonido.toca('no');di(s,200)}};
  f.usa=g=>{
   if(g.y!==PL.media)return false;
   if(Math.abs(g.x-X.maquina)<=8){
    if(g.nombre!=='chunk'){di('MIKEY: Esto es cosa de Chunk');Sonido.toca('no');return true}
    if(f.palomitas>0)return true;
    if(f.recarga>0){di('CHUNK: Queda poco maíz: espera');Sonido.toca('no');return true}
    f.palomitas=DUR_PALOMITAS;Sonido.toca('maquina');suma('palomitas',200);di('CHUNK: ¡Con mantequilla!');return true}
   if(g.nombre==='mikey'&&Math.abs(g.x-X.retrato)<=7&&!f.pagina&&!f.paginaCogida){f.pagina={x:X.retrato+7,y:84};Sonido.toca('hueso')}
   return false};

  function jake(){
   const j=f.jake,v=.45*DIF;j.t++;j.mueve=false;
   const va=x=>{const d=x-j.x;if(Math.abs(d)<=v){j.x=x;return true}j.mira=Math.sign(d);j.x+=j.mira*v;j.mueve=true;return false};
   const trepa=y=>{const d=y-j.y;if(Math.abs(d)<=.42*DIF){j.y=y;return true}j.y+=Math.sign(d)*.42*DIF;j.mueve=true;return false};
   switch(j.est){
   case 'guardia':if(f.palomitas>0){j.est='oye';j.t=0;Sonido.toca('eh');break}
    if(j.espera>0){j.espera--;break}if(va(j.dest??94)){j.dest=j.x<110?129:94;j.espera=Math.round(35/DIF)}break;
   case 'oye':if(j.t>50)j.est='va1';break;
   case 'va1':if(va(X.esc1))j.est='sube';break;
   case 'sube':if(trepa(PL.media))j.est='va2';break;
   case 'va2':if(va(X.maquina+11)){j.est='come';j.mira=-1}break;
   case 'come':if(f.palomitas<=0){j.est='harto';j.t=0}break;
   case 'harto':if(j.t>40)j.est='vuelve1';break;
   case 'vuelve1':if(va(X.esc1))j.est='baja';break;
   case 'baja':if(trepa(PL.baja)){j.est='guardia';j.dest=112;j.espera=0}break}
  }

  f.paso=ent=>{
   f.t++;if(f.avisoT>0)f.avisoT--;
   if(f.palomitas>0){f.palomitas--;if(f.t%7===0){Sonido.toca('pop');f.mota.push({x:X.maquina+Math.sin(f.t)*4,y:92,vx:Math.sin(f.t*1.7)*.35,vy:-.9-Math.abs(Math.sin(f.t*.7))*.5})}if(f.palomitas===0)f.recarga=RECARGA}
   else if(f.recarga>0)f.recarga--;
   for(const m of f.mota){m.x+=m.vx;m.y+=m.vy;m.vy+=.06}f.mota=f.mota.filter(m=>m.y<PL.media);

   f.goonies.forEach((g,i)=>{
    if(g.est==='muere'){if(++g.tm>90){f.pierde=g}return}
    if(g.est==='fuera')return;
    g.paso(ent[i],f);
    if(g.x>157&&g.y===PL.sotano){g.est='fuera';f.sale=g}});

   /* trampilla: abierta mientras alguien sujete el timón o la cadena */
   const [timon,cadena]=f.agarres,sujeta=timon.de||cadena.de,ocupada=f.goonies.some(g=>g.ref?.id==='trampilla'&&g.y<PL.baja+24);
   if(timon.de){f.timonT++;if(f.timonT%14===0&&f.trampa<12)Sonido.toca('timon');suma('timon',300)}
   if(cadena.de)suma('cadena',200);
   if(sujeta){if(f.trampa===0){Sonido.toca('trampilla');di(timon.de?'¡Clac! Se abre la trampilla de abajo':'¡La cadena abre la trampilla!',200)}if(f.trampa<12)f.trampa+=.5}
   else if(f.trampa>0&&!ocupada){if(f.trampa===12){Sonido.toca('cierra');di('La trampilla se ha cerrado')}f.trampa=Math.max(0,f.trampa-1.5)}

   /* la reja solo se abre con los dos en el sótano */
   const abajo=f.goonies.filter(g=>g.est==='fuera'||g.vivo&&g.y>172);
   if(abajo.length===2){if(f.reja===0)Sonido.toca('trampilla');if(f.reja<20)f.reja++;if(f.reja===20)suma('reja',300)}
   else if(abajo.length===1&&abajo[0].est!=='fuera'&&abajo[0].x>X.reja-6&&f.avisoT<=0)di('La reja espera a dos Goonies');

   jake();
   /* huesos de la ballena: siempre con el mismo ritmo y un aviso */
   const c=f.t%CICLO;if(c===0)f.hueso={x:HUESOS[f.nHueso++%HUESOS.length],y:46,vy:0,est:'tiembla',cuerpo:4};
   const h=f.hueso;if(h){if(h.est==='tiembla'){if(c>TIEMBLA){h.est='cae';Sonido.toca('hueso')}}
    else if(h.est==='cae'){h.vy+=.05;h.y+=h.vy;if(h.y>=PL.alta){h.y=PL.alta;h.est='suelo';Sonido.toca('golpe')}}}
   /* rata del sótano */
   const r=f.rata;if(r.espera>0)r.espera--;else{r.t++;r.x+=r.mira*.7*DIF;if(r.x>133||r.x<30){r.mira*=-1;r.espera=Math.round(50/DIF);r.x+=r.mira}}

   if(f.pagina&&f.pagina.y<PL.media){f.pagina.y+=.5;f.pagina.x+=Math.sin(f.t/8)*.25}
   for(const g of f.goonies){if(!g.vivo)continue;
    if(f.pagina&&Math.abs(g.x-f.pagina.x)<6&&g.y===PL.media&&f.pagina.y>100){f.pagina=null;f.paginaCogida=true;puntos(500);Sonido.toca('pagina');f.leePagina=true}
    if(tocan(g,f.jake)||tocan(g,r,6)||(h&&h.est==='cae'&&tocan(g,h,4))){if(g.gracia<=0){g.suelta();g.muere()}}}
   if(f.goonies.every(g=>g.est==='fuera'))f.ganada=true;
  };
  f.pinta=()=>pinta(f);
  return f;
 }

 /* ---------- dibujo ---------- */
 let fondo;
 const escalera=(x,y0,y1)=>{P.rect(x-4,y0,1,y1-y0,B);P.rect(x+3,y0,1,y1-y0,B);for(let y=y1-4;y>y0;y-=6)P.rect(x-3,y,6,1,B)};
 const losa=(x,y,w)=>{P.rect(x,y,w,1,B);P.rect(x,y+1,w,2,R);P.rect(x,y+3,w,1,B)};
 function pintaFondo(){
  P.limpia();
  /* cielo, luna y estrellas */
  P.rect(0,16,160,132,V);for(let i=0;i<60;i++){const q=n=>{const s=Math.sin(n*127.1+3)*43758.5;return s-Math.floor(s)};P.p(q(i)*160,18+q(i+500)*110,B)}
  P.disco(154,30,3,6,B);P.disco(156,28,3,5,V);
  /* colina y tierra */
  for(let x=0;x<160;x++){const y=138+Math.round(3*Math.sin(x/9)+(x>150?2:0));P.rect(x,y,1,192-y,N);P.p(x,y,R)}
  P.trama(0,146,160,46,R,3);
  /* tejado con mansarda */
  for(let y=18;y<33;y++){const a=Math.max(0,(33-y)*1.1|0);P.rect(6+a,y,148-2*a,1,y%3===0?N:R)}
  P.linea(5,33,22,18,B);P.linea(154,33,137,18,B);P.rect(22,17,116,1,B);P.rect(4,33,152,1,B);
  for(let x=26;x<136;x+=5){P.rect(x,14,1,3,B)}
  P.rect(30,16,1,1,B);
  for(const x of[50,104]){P.rect(x,21,8,9,B);P.rect(x+1,22,6,8,N);P.rect(x+1,25,6,1,V)}
  /* cuerpo del edificio */
  P.rect(12,34,136,154,N);
  P.ladrillos(11,34,5,156,B,R);P.ladrillos(146,34,5,156,B,R);
  /* sótano: piedra */
  for(let y=153;y<186;y+=6)for(let x=16;x<146;x+=9){const d=(y/6|0)%2*4;if((x*7+y*3)%5<2)P.trama(x+d,y,6,4,V)}
  losa(16,PL.alta,130);losa(16,PL.media,130);losa(16,PL.baja,130);P.rect(0,PL.sotano,160,1,B);P.rect(0,PL.sotano+1,160,2,R);P.trama(0,PL.sotano+3,160,3,R);

  /* planta alta: esqueleto de ballena */
  P.linea(36,34,36,40,R);P.linea(88,34,88,40,R);
  for(let x=30;x<94;x++){const y=41-Math.round(2*Math.sin((x-30)/64*Math.PI));P.p(x,y,B);if(x%2)P.p(x,y-1,B)}
  for(let x=38;x<80;x+=6){const l=5+Math.round(4*Math.sin((x-34)/50*Math.PI));P.linea(x,41,x-2,40+l,B)}
  P.rect(82,36,6,6,B);P.rect(88,37,5,3,B);P.rect(93,38,4,2,B);P.linea(84,43,96,45,B);P.linea(83,42,85,44,B);P.rect(84,38,2,2,N);P.linea(30,41,26,37,B);P.linea(30,41,25,43,B);
  /* muro con conducto */
  P.ladrillos(X.muro0,34,8,34,V,B);P.rect(X.muro0,58,8,10,N);P.rect(X.muro0-1,57,10,1,B);P.rect(X.muro0-1,57,1,11,B);P.rect(X.muro1+1,57,1,11,B);
  /* maqueta del Infierno */
  P.rect(126,58,11,10,R);P.rect(125,57,13,1,B);P.trama(127,60,9,7,N,3);
  P.linea(126,51,129,55,B);P.rect(128,54,8,2,R);P.rect(129,56,6,1,R);P.linea(135,54,138,50,R);P.rect(130,41,1,13,B);P.rect(134,44,1,10,B);P.rect(128,43,5,3,B);P.rect(128,48,6,4,B);P.rect(133,46,4,5,V);P.p(130,40,V);P.p(131,40,V);
  
  escalera(X.esc2,PL.alta-7,PL.media);
  /* planta media */
  P.rect(33,86,15,2,R);for(let x=33;x<48;x+=2)P.p(x,86,B);P.rect(32,88,17,1,B);P.rect(33,89,1,11,B);P.rect(47,89,1,11,B);P.rect(32,100,17,1,B);P.rect(33,101,15,4,R);P.disco(36,105,2,2,V);P.disco(44,105,2,2,V);P.p(36,105,B);P.p(44,105,B);
  P.rect(X.poste-4,PL.media,9,4,N);P.rect(X.poste-5,PL.media,1,4,B);P.rect(X.poste+4,PL.media,1,4,B);P.rect(X.poste,76,1,PL.baja-76,B);P.rect(X.poste-2,76,5,1,B);
  P.rect(88,80,13,15,B);P.rect(89,81,11,13,V);P.rect(94,81,1,13,B);P.rect(89,87,11,1,B);P.disco(91,84,1,2,B);
  P.rect(107,76,13,19,B);P.rect(108,77,11,17,R);P.rect(109,78,9,15,V);P.rect(111,80,5,2,N);P.rect(110,82,7,1,N);P.rect(112,83,3,4,B);P.p(112,84,N);P.p(113,84,N);P.p(114,84,B);P.rect(111,87,5,2,N);P.rect(110,89,7,4,R);P.p(113,90,B);P.rect(109,96,9,2,R);
  P.rect(126,92,9,1,B);P.rect(126,93,1,15,B);P.rect(134,93,1,15,B);P.linea(128,103,132,95,B);P.linea(129,103,133,97,B);P.rect(127,102,3,1,R);P.rect(127,105,7,3,R);
  escalera(X.esc1,PL.media-7,PL.baja);
  /* cuerda que atraviesa los pisos */
  P.rect(X.cuerda-3,PL.alta,7,4,N);P.rect(X.cuerda-3,PL.media,7,4,N);for(let y=36;y<PL.baja-2;y++)P.p(X.cuerda+(y>>1)%2,y,y%4<2?B:R);P.rect(X.cuerda-1,35,4,1,B);P.disco(X.cuerda,146,2,2,R);
  /* planta baja */
  P.rect(16,126,1,22,B);P.rect(12,126,4,22,N);P.rect(12,125,5,1,B);P.trama(12,128,3,18,R);
  P.rect(38,136,14,12,R);P.rect(37,135,16,1,B);P.trama(39,138,12,9,N,3);P.rect(42,130,5,5,B);P.rect(43,131,3,3,V);
  Letra.escribe('MUSEO',52,115,B);
  P.rect(94,116,28,17,B);P.rect(95,117,26,15,N);P.trama(95,117,26,15,V);P.linea(100,117,104,122,B);P.linea(104,122,102,127,B);P.linea(102,127,107,131,B);P.rect(115,122,1,1,R);P.linea(105,124,114,123,R);
  P.disco(134,124,4,5,B);P.disco(134,124,2,3,N);P.trama(132,122,5,5,V);P.rect(129,130,11,8,R);P.rect(131,130,7,1,B);P.rect(130,138,4,8,R);P.rect(135,138,4,8,R);P.rect(129,146,5,2,B);P.rect(135,146,5,2,B);P.rect(133,133,3,2,B);
  /* sótano */
  escalera(X.carbon,PL.baja+4,PL.sotano);escalera(X.trampilla,PL.baja+4,PL.sotano);
  P.rect(X.carbon-5,PL.baja,11,4,B);P.trama(X.carbon-4,PL.baja+1,9,2,R);
  for(const [x,y] of[[66,176],[76,176],[71,166]]){P.rect(x,y,9,10,R);P.rect(x,y,9,1,B);P.rect(x,y,1,10,B);P.linea(x+1,y+9,x+8,y+1,B)}
  for(const x of[90,127]){P.rect(x,174,8,12,R);P.rect(x,176,8,1,B);P.rect(x,182,8,1,B);P.rect(x+1,173,6,1,B)}
  P.rect(X.cadena-6,152,13,2,B);P.rect(X.cadena+5,152,1,18,R);P.rect(X.cadena+3,170,6,7,V);P.rect(X.cadena+3,170,6,1,B);
  /* túnel de salida */
  P.rect(146,162,14,24,N);P.rect(150,162,10,24,N);for(let y=158;y<164;y++)P.rect(146,y,14,1,(y%2)?R:N);P.trama(152,164,8,3,R);P.rect(142,160,5,2,B);
  fondo=P.campo.slice();fondoLetra=P.letra.slice();
 }
 let fondoLetra;
 function pinta(f){
  if(!fondo)pintaFondo();
  P.campo.set(fondo);P.letra.set(fondoLetra);
  /* palomitas */
  const lleno=f.palomitas>0?Math.min(8,(DUR_PALOMITAS-f.palomitas)/50|0):f.recarga>0?2:4;
  for(let j=0;j<lleno;j++)for(let i=0;i<13;i++)if((i*5+j*3)%4)P.p(34+i,99-j,(i+j)%5?B:R);
  for(const m of f.mota)P.p(m.x,m.y,B);
  /* timón */
  const a=f.agarres[0].de?f.timonT/9:0,cx=X.timon,cy=41;  for(let i=0;i<4;i++){const q=a+i*Math.PI/4,c=Math.cos(q),s=Math.sin(q);P.linea(cx-c*6,cy-s*10,cx+c*6,cy+s*10,R)}for(let i=0;i<48;i++){const q=i/48*6.283;P.p(cx+Math.round(Math.cos(q)*4),cy+Math.round(Math.sin(q)*7),B)}P.rect(cx-1,cy-1,3,3,B);
  /* trampilla y cadena */
  const k=f.trampa/12;
  if(k>0){const w=Math.round(5*k);P.rect(X.trampilla-w,PL.baja,w*2,4,N);escalera(X.trampilla,PL.baja,PL.baja+6);P.rect(X.trampilla-6,PL.baja-Math.round(6*k),1,Math.round(6*k),B);P.rect(X.trampilla+5,PL.baja-Math.round(6*k),1,Math.round(6*k),B)}
  else{P.rect(X.trampilla-5,PL.baja,10,4,B);P.rect(X.trampilla-4,PL.baja+1,8,2,V);P.p(X.trampilla,PL.baja+1,B)}
  const cad=f.agarres[1].de?2:0;for(let y=153;y<160+cad;y++)P.p(X.cadena+(y%2),y,B);P.rect(X.cadena-2,160+cad-1,5,2,B);
  /* reja */
  const alto=Math.round(22*(1-f.reja/20));for(let x=0;x<4;x+=2)P.rect(X.reja+x-1,163,1,alto,B);if(alto>10){P.rect(X.reja-1,170,4,1,B);P.rect(X.reja-1,178,4,1,B)}
  if(f.reja>=20&&f.t%40<24)Letra.escribe('>',300,150,B);
  /* pistas visuales: brillo del retrato */
  if(!f.paginaCogida&&!f.pagina&&f.t%110<10){P.p(119,92,B);P.p(120,91,B);P.p(121,92,B);P.p(120,93,B)}
  if(f.pagina){P.rect(f.pagina.x-2,f.pagina.y-5,5,5,B);P.rect(f.pagina.x-1,f.pagina.y-4,3,1,V);P.rect(f.pagina.x-1,f.pagina.y-2,3,1,V)}
  /* huesos */
  const h=f.hueso;if(h){const x=h.x+(h.est==='tiembla'&&f.t%6<3?1:0);if(h.est!=='suelo'||f.t%CICLO<CICLO*.73){P.rect(x-2,h.y-3,5,2,B);P.rect(x-3,h.y-4,1,4,B);P.rect(x+3,h.y-4,1,4,B)}}
  /* rata */
  const r=f.rata,rx=Math.round(r.x);P.rect(rx-5,180,11,6,N);P.rect(rx-3,182,6,3,B);P.p(rx+r.mira*4,183,B);P.p(rx+r.mira*3,181,B);P.p(rx+r.mira*2,182,R);P.p(rx-r.mira*4,182,B);P.p(rx-r.mira*5,181,B);if(r.t%8<4){P.p(rx-2,185,B);P.p(rx+2,185,B)}else{P.p(rx-1,185,B);P.p(rx+1,185,B)}
  /* Jake */
  const j=f.jake,pose=j.est==='sube'||j.est==='baja'?'sube':j.mueve?'anda':'quieto';pintaPersonaje('jake',j.x,j.y,pose,j.mira,j.t);
  if(j.est==='oye'){P.rect(j.x-1,j.y-29,2,5,B);P.rect(j.x-1,j.y-23,2,1,B)}
  if(j.est==='come'&&j.t%20<10)P.rect(j.x-5,j.y-12,2,2,B);
  for(const g of f.goonies)g.pinta();
 }
 return {crea,CICLO,nombre:'EL MUSEO DE ASTORIA',numero:1,verso:['Quien vigila con hambre,','vigila muy mal;','gira el timón','y se abre el umbral.'],
  pareja:[['mikey','MIKEY','Cabe por huecos estrechos'],['chunk','CHUNK','Hace palomitas']],
  diario:'Inés firmaba sus mapas con la mano izquierda y una gota de tinta. En este retrato la mancha cae justo sobre un faro. No es un descuido: es una dirección.',PL,X};
})();
