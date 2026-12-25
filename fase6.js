/* Fase 6: el pueblo vacío. Chunk y Sloth. Homenaje a la pantalla de 1985 de las rocas que ruedan.
   Las rocas bajan de la torre. Colgarse de una cadena abre la trampilla de su piso; la del piso bajo, al revés, tiende
   el puente. Si una roca llega al final del segundo piso toca la campana, y Mama Fratelli sale de casa.
   1) Con Mama fuera y de espaldas, Chunk le quita el pescado. 2) Sloth alza la verja del comedor y Chunk lo echa a la
   olla. 3) Otra campanada: Mama huele la sopa, entra, y Sloth suelta la verja. 4) Una roca guiada hasta el pozo rompe
   el primer tablón. 5) La reja solo se abre mientras alguien tira de la cadena de la casa: Sloth cruza antes el puente
   con otra roca en brazos, y la suelta para calzarla. 6) El último tablón cede con la roca y los dos encima. */
'use strict';
const Fase6=(()=>{
 const P=Pantalla, K=Cueva, D=DIF*1.2;
 const PL={alto:62,medio:100,bajo:138,fondo:184}, TAB=[149,162,176];
 const X={e32:24,e21:138,e10:117,pozo:28,t3:46,t2:106,t1:80,c3:92,c2:126,c1:94,c0:70,c4:147,verja:62,olla:46,puerta:124,pez:137,pagina:150,campana:152,calza:19};
 const VR=.62*D, CADA=Math.round(560/D), AVISO=60, RONDA=Math.round(3400/D), COME=Math.round(860/D), MIRA=Math.round(100/D), VM=.42*D, VMURCI=.85*D, TIRA=110, CAE=220, MEDIO=6;
 const entre=(a,b,v)=>Math.max(a,Math.min(b,v));

 function crea(puntos){
  const f={t:0,fin:0,avisoT:0,aviso:'',hechos:new Set(),dichos:new Set(),ganada:false,leePagina:false,pagina:false,sinAvance:0,
   rocas:[],polvo:[],murcis:[],tRoca:CADA-150,toques:0,badajo:0,verja:0,reja:0,casa:0,crac:0,olla:false,sopa:false,pez:'sitio',calza:false,trampa:{alto:0,medio:0,bajo:0},tab:[true,true,true]};
  const di=(s,ms=170)=>{f.aviso=s;f.avisoT=ms}, unaVez=(id,s,ms=200)=>{if(!f.dichos.has(id)){f.dichos.add(id);di(s,ms)}};
  const no=s=>{if(f.avisoT<=0||f.aviso!==s){Sonido.toca('no');di(s,200)}};
  const suma=(id,n)=>{if(!f.hechos.has(id)){f.hechos.add(id);f.sinAvance=0;puntos(n);Sonido.toca('punto')}};
  const cadena=(id,x,y)=>({id,x,y:y-30,suelo:PL.fondo,de:null});
  const c3=f.c3=cadena('c3',X.c3,PL.alto),c2=f.c2=cadena('c2',X.c2,PL.medio),c1=f.c1=cadena('c1',X.c1,PL.bajo),c0=f.c0=cadena('c0',X.c0,PL.fondo),c4=f.c4=cadena('c4',X.c4,PL.fondo);
  f.agarres=[c3,c2,c1,c0,c4];f.postes=[];f.pisos=[PL.fondo];
  const [chunk,sloth]=f.goonies=[new Goonie('chunk',58,PL.bajo,1),new Goonie('sloth',128,PL.alto,1)];sloth.carga=null;
  const mama=f.mama={x:142,y:PL.fondo,est:'casa',dir:-1,t:0,cuerpo:18,anda:0,pausa:0,alerta:false};
  const tramo=(x0,x1,y)=>({x0,x1,y}), tapa3=tramo(X.t3-MEDIO,X.t3+MEDIO,PL.alto),tapa2=tramo(X.t2-MEDIO,X.t2+MEDIO,PL.medio),puente=tramo(X.t1-MEDIO,X.t1+MEDIO,-99),tablas=TAB.map(y=>tramo(14,31,y));
  f.plataformas=[tramo(14,X.t3-MEDIO,PL.alto),tramo(X.t3+MEDIO,158,PL.alto),tapa3,tramo(14,X.t2-MEDIO,PL.medio),tramo(X.t2+MEDIO,146,PL.medio),tapa2,tramo(26,X.t1-MEDIO,PL.bajo),tramo(X.t1+MEDIO,146,PL.bajo),puente,...tablas];
  const ePozo={x:X.pozo,y0:PL.bajo,y1:TAB[0]};
  f.escaleras=[{x:X.e32,y0:PL.alto,y1:PL.medio},{x:X.e21,y0:PL.medio,y1:PL.bajo},{x:X.e10,y0:PL.bajo,y1:PL.fondo},ePozo];
  di('CHUNK: ¡Es Sloth! ¡Amigo, baja!',240);

  /* ---------- por dónde se puede andar ---------- */
  const abierta=k=>f.trampa[k]>.5, hueco={alto:()=>abierta('alto')&&X.t3,medio:()=>abierta('medio')&&X.t2,bajo:()=>!abierta('bajo')&&X.t1};
  const piso=y=>y<=PL.alto+.01?'alto':y<=PL.medio+.01?'medio':y<=PL.bajo+.01?'bajo':'fondo';
  f.limites=g=>{
   const p=piso(g.y);let a=17,b=p==='alto'?150:144;
   if(p==='fondo'){
    if(g.x<33)return [f.calza&&g.y>TAB[0]+14?26:17,28];
    a=39;b=152;if(f.verja<.7){if(g.x<X.verja)b=56;else a=68}if(f.casa<.5){if(g.x<X.puerta)b=Math.min(b,118);else a=131}}
   /* con la roca en brazos no se salta: los huecos y el pozo son un tope */
   else if(g.carga){const h=hueco[p]();if(h){if(g.x<h)b=Math.min(b,h-9);else a=Math.max(a,h+9)}if(p==='bajo')a=Math.max(a,41)}
   return [a,b]};
  f.choca=g=>{
   if(g.carga){if(hueco[piso(g.y)]?.()||g.y===PL.bajo&&g.x<45)no('Con la roca no salta. Abajo: soltarla');return}
   if(g.y!==PL.fondo||g.x<33)return;
   if(f.verja<.7&&(g.x===56||g.x===68))no(g===sloth?'SLOTH: Verja sube con cadena':'CHUNK: Pesa mucho. ¡Que tire Sloth!');
   else if(f.casa<.5&&g.x===118)no('Mama solo sale si suena la campana')};
  f.cuesta=(d,g)=>g.carga?.72:1;

  const g6=(g,x,d)=>g.est==='suelo'&&g.y===PL.fondo&&Math.abs(g.x-x)<d;

  /* ---------- rocas ---------- */
  const rompe=(r,quiet)=>{r.est='rota';for(let i=0;i<8;i++)f.polvo.push({x:r.x,y:r.y-4,vx:(i-3.5)*.22,vy:-1-(i*7%5)*.22,t:0,c:i%3?R:B});if(!quiet)Sonido.toca('golpe')};
  const cae=(r,a,x,meta)=>{r.est='cae';r.a=a;r.cx=x;r.meta=meta;r.vy=.4};
  function suelta(){const r=sloth.carga;if(!r)return;sloth.carga=null;r.est='rueda';r.piso=piso(sloth.y);r.y=sloth.y;r.dir=sloth.mira;r.x=sloth.x+sloth.mira*8;r.libre=14;Sonido.toca('rueda');
   if(r.piso==='bajo'&&Math.abs(r.x-X.t2)<4){r.est='quieta';r.x=X.t2}else if(r.piso==='fondo')rompe(r)}
  function coge(r){sloth.carga=r;r.est='mano';Sonido.toca('caja');if(!f.dichos.has('fuerte'))unaVez('fuerte','¡Sloth para rocas! Abajo: la suelta',230)}
  function campanada(){f.badajo=90;f.toques++;Sonido.toca('grave');
   if(mama.est==='casa'){mama.est='sale';mama.t=0;f.casa=Math.max(f.casa,.1);Sonido.toca('orden');di('MAMA: ¿Quién toca mi campana?',220)}
   else{Sonido.toca('murcis');f.murcis.push({x:150,y:PL.medio-1,cuerpo:4,t:-45});unaVez('murci','¡La campana despierta murciélagos!')}}
  function mueveRoca(r){
   if(r.libre>0)r.libre--;
   if(r.est==='mano'){r.x=sloth.x;r.y=sloth.y-sloth.alto;return}
   if(r.est==='rueda'){
    r.x+=r.dir*VR;r.giro+=r.dir*VR*.42;const sobre=(k,x)=>(k==='bajo'?!abierta(k):abierta(k))&&Math.abs(r.x-x)<4.5;
    if(r.piso==='alto'){r.y=PL.alto-Math.max(0,r.x-146)*.95;if(sobre('alto',X.t3))cae(r,'medio',X.t3,PL.medio);else if(r.x<13)cae(r,'abismo',7,168);else if(r.x>161)r.dir=-1}
    else if(r.piso==='medio'){if(sobre('medio',X.t2))cae(r,'bajo',X.t2,PL.bajo);else if(r.x<19)r.dir=1;else if(r.x>148)cae(r,'campana',X.campana,112)}
    else{if(sobre('bajo',X.t1))cae(r,'fondo',X.t1,PL.fondo);else if(r.x<30)cae(r,'pozo',X.calza,TAB[f.tab.indexOf(true)]);else if(r.x>148)cae(r,'canal',X.campana,150);
     else if(r.libre<=0&&Math.abs(r.x-X.t2)<VR){r.est='quieta';r.x=X.t2}}
   }else if(r.est==='cae'){
    r.vy+=.13;if(r.a==='pozo')r.meta=TAB.find((y,i)=>f.tab[i]&&y>=r.y-1)??ALTO;r.y+=r.vy;r.x+=(r.cx-r.x)*.16;r.giro+=.12;
    if(r.y<r.meta)return;r.y=r.meta;
    if(r.a==='medio'){r.est='rueda';r.piso='medio';r.dir=1;Sonido.toca('rueda')}
    else if(r.a==='bajo'){if(f.rocas.some(o=>o!==r&&o.est==='quieta')){rompe(r)}else{r.est='quieta';r.x=X.t2;r.piso='bajo';Sonido.toca('cierra');unaVez('bache','Ahí se queda. Solo Sloth puede con ella',230)}}
    else if(r.a==='campana'){campanada();r.a='canal';r.meta=150}
    else if(r.a==='pozo'){const n=TAB.indexOf(r.meta);
     if(n===2&&!f.calza){r.est='calza';r.x=X.calza;f.calza=true;Sonido.toca('cierra');suma('calza',400);di('¡La roca calza la reja! Ya no se cierra',240);return}
     rompe(r);if(n===0){f.tab[0]=false;Sonido.toca('trampilla');suma('tablon',300);di('¡Crac! Un tablón menos en el pozo',220)}
     else di(n===1?'La reja es de hierro: rompe la roca':'Con una roca basta. Faltáis vosotros',230)}
    else rompe(r,r.a==='abismo')}}

  /* ---------- Mama Fratelli ---------- */
  const dentro=()=>mama.x<X.verja-3;
  function mueveMama(){
   const m=mama;m.t++;let meta=null,v=VM;
   /* solo ve lo que tiene delante: de espaldas a su casa, no se entera */
   const ladron=m.est==='ronda'&&m.dir>0&&!m.pausa&&f.goonies.find(g=>g.vivo&&g.y>PL.bajo+20&&g.x>X.puerta);m.alerta=!!ladron;
   switch(m.est){
   case 'casa':meta=m.dir<0?134:151;if(Math.abs(m.x-meta)<1)m.dir=-m.dir;v=VM*.6;break;
   case 'sale':meta=112;if(m.x<=113){m.est='ronda';m.dir=-1;m.t=0}break;
   case 'ronda':
    if(f.olla&&f.verja>.7){m.est='huele';m.t=0;Sonido.toca('eh');di('MAMA: ¡Mmm! ¡Huele a sopa!',190);break}
    if(m.pausa>0){if(--m.pausa===0)m.dir=1;break}
    if(ladron){meta=ladron.x;v=VM*1.5;if(f.t%50===0)Sonido.toca('orden');unaVez('ladron','MAMA: ¡Ladrones en mi casa!')}
    else if(m.t>RONDA&&m.dir>0){meta=140;if(m.x>=138){m.est='casa';m.t=0;di('Mama vuelve a casa y cierra',180)}}
    else{meta=m.dir<0?80:114;if(m.dir<0&&m.x<81){m.pausa=MIRA;if(f.pez==='sitio')unaVez('espalda','CHUNK: Está de espaldas... ¡Ahora!')}else if(m.dir>0&&m.x>113)m.dir=-1}
    break;
   case 'huele':
    if(!dentro()&&f.verja<.7){m.est='ronda';m.dir=1;break}
    meta=53;v=VM*1.25;if(m.x<=54){m.est='come';m.t=0;m.dir=-1}break;
   case 'come':if(m.t===1&&c0.de===sloth)unaVez('ahora','CHUNK: ¡Está dentro! ¡Ahora, Sloth!');if(m.t>COME){f.olla=false;m.est='ronda';m.dir=1;m.t=0;Sonido.toca('no');di('MAMA: ¡Se acabó! ¿Dónde estabais?',200)}break;
   case 'presa':meta=m.dir<0?42:55;if(Math.abs(m.x-meta)<1)m.dir=-m.dir;v=VM*.8;break}
   if(m.est!=='casa'&&m.est!=='presa'&&dentro()&&f.verja<.3){m.est='presa';m.t=0;m.dir=-1;Sonido.toca('orden');suma('presa',300);di('¡Encerrada! Y su casa, vacía...',240)}
   m.anda=0;if(meta!==null&&Math.abs(meta-m.x)>.5){const d=Math.sign(meta-m.x);
    /* la verja cerrada también la para a ella */
    const n=m.x+d*v;if(m.est!=='presa'&&f.verja<.7&&(m.x-X.verja-6)*(n-X.verja-6)<=0&&m.x>X.verja)m.dir=1;else{m.x=n;m.mira=d;m.anda=1}}
   const abre=m.est!=='casa';f.casa=entre(0,1,f.casa+(abre?.05:-.05))}

  f.paso=ent=>{
   f.t++;f.sinAvance++;if(f.avisoT>0)f.avisoT--;
   if(f.fin){f.fin++;for(const g of f.goonies){if(g.est==='fuera')continue;g.est='aire';g.vy=Math.min(4,(g.vy||0)+.12);g.y+=g.vy;if(g.y>222)g.est='fuera'}for(const r of f.rocas)if(r.est==='calza'){r.vy=Math.min(4,(f.fin<2?0:r.vy)+.12);r.y+=r.vy}if(f.fin>130)f.ganada=true}
   else f.goonies.forEach((g,i)=>{
    if(g.est==='muere'){if(++g.tm>90)f.pierde=g;return}
    let e=ent[i];
    if(g.carga){const baja=e.abajo&&!g.bajaba;if(baja||e.saltaP||e.saltoP)suelta();e={...e,abajo:false,arriba:false,saltaP:false,salta:false,saltoP:false}}
    g.bajaba=ent[i].abajo;g.paso(e,f);
    if(g.carga&&g.est!=='suelo'){rompe(g.carga);g.carga=null}});

   /* cadenas: trampillas, puente, verja y reja */
   for(const [k,c] of[['alto',c3],['medio',c2],['bajo',c1]]){const a=f.trampa[k];f.trampa[k]=entre(0,1,a+(c.de?.08:-.06));if((a>.5)!==(f.trampa[k]>.5))Sonido.toca(c.de?'trampilla':'cierra')}
   tapa3.y=abierta('alto')?-99:PL.alto;tapa2.y=abierta('medio')?-99:PL.medio;puente.y=abierta('bajo')?PL.bajo:-99;
   {const a=f.verja;f.verja=entre(0,1,a+(c0.de===sloth?.035:-.11));if(a===0&&f.verja>0)Sonido.toca('ancla');if(a>0&&f.verja===0)Sonido.toca('cierra');if(c0.de===chunk&&f.t%60===1)no('CHUNK: No se mueve. ¡Que tire Sloth!')}
   /* la reja vuelve sola; la frena la roca, o quien esté debajo */
   {const a=f.reja,topa=f.calza||f.goonies.some(g=>g.x<33&&g.y>TAB[1]+1)?.8:0;
    if(c4.de){f.reja=Math.min(1,a+1/TIRA);if(a<1&&f.t%14===0)Sonido.toca('timon')}else if(a>topa){f.reja=Math.max(topa,a-1/CAE);if(f.t%20===0)Sonido.toca('timon');if(!f.calza)unaVez('sola','La reja se cierra sola. ¿Y si se calza?',230)}
    if(a<=.5&&f.reja>.5){Sonido.toca('orden');suma('reja',200);unaVez('abre','¡Se abre la reja del pozo!')}else if(a>.5&&f.reja<=.5)Sonido.toca('cierra');f.tab[1]=f.reja<=.5}
   tablas.forEach((p,i)=>p.y=f.tab[i]?TAB[i]:-99);{const i=f.tab.indexOf(true);ePozo.y1=i<0?PL.fondo:TAB[i]}
   if(f.badajo>0)f.badajo--;

   /* rocas: una cada CADA pasos; antes, la torre retumba */
   f.tRoca++;if(f.tRoca===CADA-AVISO)Sonido.toca('rueda');
   if(f.tRoca>=CADA){f.tRoca=0;f.rocas.push({x:160,y:49,dir:-1,est:'rueda',piso:'alto',giro:0,cuerpo:9,libre:0})}
   for(const r of f.rocas)mueveRoca(r);
   f.rocas=f.rocas.filter(r=>r.est!=='rota');
   for(const p of f.polvo){p.t++;p.x+=p.vx;p.y+=p.vy;p.vy+=.09}f.polvo=f.polvo.filter(p=>p.t<34);
   for(const m of f.murcis){m.t++;if(m.t>0){m.x-=VMURCI;m.y=PL.medio-1+Math.sin(m.t/9)}}f.murcis=f.murcis.filter(m=>m.x>15);
   mueveMama();
   if(f.fin)return;

   for(const g of f.goonies){if(g.est!=='suelo')continue;const p=piso(g.y);[g.x0,g.y0]=p==='alto'||p==='medio'?[31,PL.medio]:[130,PL.bajo]}
   /* el pescado de Mama, y la olla del comedor: las dos cosas, solo Chunk */
   if(f.pez==='sitio'&&g6(chunk,X.pez,6)){f.pez='mano';suma('pez',200);Sonido.toca('llave');di('CHUNK: ¡Un pescado! Y sin catarlo, ¿eh?',220)}
   if(f.pez==='sitio'&&g6(sloth,X.pez,6))unaVez('slpez','SLOTH: Pescado. ¡Chunk cocina!');
   if(!f.olla&&g6(chunk,X.olla,7)&&mama.est!=='come'&&mama.est!=='presa'){
    if(f.pez==='mano'){f.pez='olla';f.sopa=true}
    if(f.sopa){f.olla=true;Sonido.toca('maquina');suma('olla',100);di('CHUNK: ¡Sopa! Esto lo huele cualquiera',220)}
    else unaVez('vacia','CHUNK: Vacía. La comida la tiene Mama',240)}
   if(!f.pagina&&f.goonies.some(g=>g.vivo&&g.y>PL.bajo+20&&Math.abs(g.x-X.pagina)<6)){f.pagina=true;puntos(500);Sonido.toca('pagina');f.leePagina=true}

   /* pistas */
   const cerca=(g,x,y)=>g.est==='suelo'&&g.y===y&&Math.abs(g.x-x)<9&&f.avisoT<=0;
   for(const g of f.goonies){if(cerca(g,X.c3,PL.alto)||cerca(g,X.c2,PL.medio))unaVez('cuelga','Al colgarse, se abre la trampilla');
    if(cerca(g,X.t1-12,PL.bajo)||cerca(g,X.t1+12,PL.bajo))unaVez('puente','Esta cadena, al revés: tiende el puente')}
   if(sloth.y===PL.fondo&&cerca(sloth,X.c0,PL.fondo))unaVez('verja','SLOTH: Sloth levanta verja');

   /* salida: el último tablón cede con el peso de los dos */
   {const en=f.goonies.filter(g=>g.est==='suelo'&&g.y===TAB[2]&&g.x<33);
    if(en.length===1&&f.avisoT<=0)unaVez('uno','Cruje, pero aguanta. Hace falta peso',220);
    if(en.length===2&&!f.calza)unaVez('dos','Ni con los dos. ¿Qué pesa más por aquí?',240);
    if(en.length===2&&f.calza){if(f.crac++%18===0)Sonido.toca('cruje');if(f.crac>54){f.tab[2]=false;f.fin=1;for(const g of f.goonies)g.vy=0;Sonido.toca('trampilla');suma('juntos',200);di('¡CRAAAC! ¡Hey, chicooos!',170);return}}else f.crac=0}

   /* peligros */
   for(const g of f.goonies){if(!g.vivo)continue;
    let mal=false;
    for(const r of f.rocas){
     if(r.est==='rueda'||r.est==='quieta'){
      if(g===sloth&&g.est==='suelo'&&g.y===(r.piso==='alto'?PL.alto:r.y)){const hacia=Math.sign(r.x-g.x)||1,d=Math.abs(r.x-g.x);
       if(r.est==='quieta'){if(!g.carga&&d<=7&&g.mueve&&g.mira===hacia)coge(r);continue}
       /* parado, oye venir la roca y se vuelve; andando, solo la para si va de cara */
       if(d<=8&&r.libre<=0&&r.dir===-hacia&&(g.mira===hacia||!g.mueve)){g.mira=hacia;if(g.carga)rompe(r);else coge(r);continue}}
      if(r.est==='rueda'&&r.libre<=0&&g.est!=='cuelga'&&g.gracia<=0&&Math.abs(r.x-g.x)<5&&g.y<=r.y+3&&g.y>r.y-9)mal=true}
     else if(r.est==='cae'&&g.gracia<=0&&Math.abs(r.x-g.x)<6&&r.y>g.y-g.cuerpo&&r.y-9<g.y&&r.a!=='campana'&&r.a!=='canal'&&r.a!=='abismo')mal=true}
    if(g.gracia>0)continue;
    if(mama.est!=='huele'&&mama.est!=='come'&&g.y>PL.bajo+4&&g.x>33&&tocan(g,mama,6)){mal=true;if(g.vivo)di(g===sloth?'MAMA: ¡Sloth! ¡A tu cuarto!':'MAMA: ¡Te pillé, gordito!',190)}
    if(f.murcis.some(m=>m.t>0&&tocan(g,m,5)))mal=true;
    if(mal){if(g.carga){rompe(g.carga);g.carga=null}g.suelta();g.muere()}}
   f.rocas=f.rocas.filter(r=>r.est!=='rota')};
  /* qué falta, para las flechas de ayuda */
  f.falta=()=>{const roca=f.rocas.some(r=>r.est==='quieta')||sloth.carga&&sloth.y===PL.bajo,l=[],pon=(c,y)=>{if(!c.de)l.push([c.x,y])};
   if(f.calza)l.push([22,130]);
   else if(mama.est!=='presa'){
    if(f.pez==='sitio'){if(mama.est==='casa')pon(c3,26);else l.push([X.pez,162])}
    else if(!f.olla){if(c0.de!==sloth)l.push([X.c0,146]);l.push([X.olla,156])}
    else{if(c0.de!==sloth)l.push([X.c0,146]);if(mama.est==='casa')pon(c3,26);if(mama.est==='come')l.push([X.verja,150])}}
   else if(!roca){pon(c3,26);pon(c2,64)}
   else if(f.tab[0]||sloth.x>74)pon(c1,102);
   else pon(c4,146);
   return l};
  f.pinta=()=>pinta(f);
  return f;
 }

 /* ---------- dibujo ---------- */
 let fondo,masa;
 function pintaFondo(){
  const m=masa=K.roca([[2,157,17,190,{techo:11,izq:4,der:5,pico:9,arco:16,limpio:[[60,120]]}]],6);
  const solido=(x0,x1,y0,y1,s,i=2,d=2,a=0)=>{for(let y=y0;y<y1;y++)for(let x=x0+K.perfil(y,s,i);x<=x1-K.perfil(y,s+3,d);x++)if(y>=y0+K.perfil(x,s+5,a))m[y*ANCHO+x]=1};
  /* muros del pozo, terreno de abajo, rampa y túnel de la torre */
  solido(9,13,66,ALTO,1,1,1);solido(31,36,PL.bajo+3,ALTO,2,0,2);solido(32,ANCHO,PL.fondo,ALTO,3,0,0);solido(0,9,172,ALTO,4,0,0,6);
  for(let x=144;x<ANCHO;x++){const y=PL.alto-Math.max(0,x-146)*.95|0;for(let j=y;j<74-(158-x)*.5;j++)m[j*ANCHO+x]=1;for(let j=16;j<y-15-(158-x)*.2+K.perfil(x,8,3);j++)m[j*ANCHO+x]=1}
  K.pinta(m,6);
  /* casas del pueblo al fondo, en trama azul */
  const casa=(x,y,w,h,s)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)if((x+i+y+j)%2===0&&K.azar(i*3+j*s)>.06)P.p(x+i,y+j,V);for(let j=0;j<9;j++){const a=Math.round(w/2-j*(w/18));for(let i=-a;i<=a;i++)if((x+i+j+s)%2===0)P.p(x+(w>>1)+i,y-j,V)}};
  const ventana=(x,y,w=6,h=9)=>{P.rect(x,y,w,h,N);P.rect(x,y,w,1,V);P.rect(x,y+h-1,w,1,V);P.rect(x,y,1,h,V);P.rect(x+w-1,y,1,h,V);P.rect(x+(w>>1),y,1,h,V)};
  casa(60,40,22,22,1);ventana(66,46);casa(108,36,20,26,2);ventana(111,44);ventana(119,44);
  casa(30,80,14,20,3);ventana(34,85);casa(58,78,26,22,4);ventana(62,84);ventana(73,84);casa(118,80,16,20,5);ventana(122,85);
  casa(40,118,24,20,6);ventana(45,122);ventana(55,122);casa(99,116,14,22,7);ventana(103,122);
  for(const [x,a,b,w,s] of[[20,72,100,3,1],[96,68,100,3,2],[142,104,138,2,3],[70,106,138,3,4],[126,106,138,3,5],[88,142,184,4,6],[108,142,184,3,7],[6,60,150,2,8]])K.columna(m,x,a,b,w,s,V);
  /* suelos: raya blanca y roca colgando por debajo */
  const suelo=(x0,x1,y,s)=>{P.rect(x0,y,x1-x0,1,B);for(let x=x0;x<x1;x++){const h=2+K.perfil(x,s,5,4);for(let j=1;j<=h;j++)P.p(x,y+j,j>1&&K.azar(x*5+j*s)<.1?N:R)}};
  suelo(13,X.t3-MEDIO,PL.alto,1);suelo(X.t3+MEDIO,147,PL.alto,2);suelo(13,X.t2-MEDIO,PL.medio,3);suelo(X.t2+MEDIO,147,PL.medio,4);suelo(32,X.t1-MEDIO,PL.bajo,5);suelo(X.t1+MEDIO,147,PL.bajo,6);
  for(let x=147;x<158;x++)P.p(x,PL.alto-Math.round((x-146)*.95),B);
  /* bache del piso bajo, justo debajo de la segunda trampilla */
  P.rect(X.t2-5,PL.bajo,11,3,N);P.rect(X.t2-4,PL.bajo+2,9,1,B);P.p(X.t2-5,PL.bajo+1,B);P.p(X.t2+5,PL.bajo+1,B);
  K.suelo(37,156,PL.fondo,6,3);
  /* escaleras */
  K.escalera(X.e32,PL.alto-3,PL.medio);K.escalera(X.e21,PL.medio-3,PL.bajo);K.escalera(X.e10,PL.bajo-3,PL.fondo);
  /* comedor: mesa puesta, sillas y lámpara */
  P.rect(X.olla-7,172,15,2,B);P.trama(X.olla-6,174,13,4,R);P.rect(X.olla-6,174,1,10,B);P.rect(X.olla+6,174,1,10,B);for(const x of[X.olla-9,X.olla+9]){P.rect(x,166,1,18,V);P.rect(x<X.olla?x:x-2,176,3,1,V);P.rect(x<X.olla?x+2:x-2,176,1,8,V)}
  /* casa de Mama en corte: tejado, paredes, cama, lámpara y retrato */
  for(let j=0;j<6;j++)P.rect(X.puerta-3+j,150-j,158-X.puerta+3-j,1,j%2?R:R);P.rect(X.puerta-3,151,ANCHO-X.puerta+3,1,B);
  P.rect(X.puerta+2,152,155-X.puerta-1,PL.fondo-152,N);P.ladrillos(155,152,5,32,V);for(let x=X.puerta+4;x<154;x+=2)P.p(x,153,V);
  P.rect(X.pez-5,175,11,2,B);P.rect(X.pez-4,177,1,7,B);P.rect(X.pez+4,177,1,7,B);P.rect(X.pagina-2,178,6,6,R);P.rect(X.pagina-2,178,6,1,B);P.rect(X.pagina,181,2,1,B);P.rect(X.puerta+5,158,6,9,R);P.rect(X.puerta+6,160,4,5,N);P.p(X.puerta+7,161,B);P.p(X.puerta+9,161,B);
  fondo=P.campo.slice()}

 /* canto blanco con vetas azules y grietas que giran con él */
 function dibujaRoca(x,y,giro){x=Math.round(x);y=Math.round(y)-6;const c=Math.cos(giro),s=Math.sin(giro),q=(a,b,m,n,r)=>(a-m)**2+(b-n)**2<r;
  for(let j=-7;j<=5;j++)for(let i=-4;i<=4;i++){const u=i*2,v=j+.5,d=u*u+v*v;if(d>62)continue;if(d>43){P.p(x+i,y+j,N);continue}
   const a=u*c+v*s,b=-u*s+v*c;P.p(x+i,y+j,Math.abs(a-b*.4)<1&&b>-1.5&&b<5||Math.abs(b+1.5-a*.5)<.9&&a>0&&a<5?N:q(a,b,-4,2,4.5)||q(a,b,2,-5,4)?V:u+v*1.2>6?R:B)}}
 const OLLA=['..BBBBBB..','.BRRRRRRB.','BBRRRRRRBB','.BRRRRRRB.','..RRRRRR..'];
 const PEZ=['...BBB...','..BBBBB.B','.BNBBBBBB','BBBBBBBB.','.RBBBBBBB','..BBBBB.B','...BVB...'];
 const MURCI=[['V.......V','VVV...VVV','.VVVBVVV.','...VVV...','....V....'],['.........','...VBV...','.VVVVVVV.','VVV.V.VVV','V.......V']];
 function trampilla(x,y,a){
  /* cerrada: listones rojos y blancos; abierta: dos hojas que cuelgan */
  const h=Math.round(a*9),w=Math.round((1-a)*5);
  for(const l of[-1,1]){const x0=x+l*MEDIO;for(let i=0;i<6;i++){const q=i/5,px=x0-l*(q*5*(1-a)+(l>0?1:0)),py=y+q*h,k=a<.5&&i===0?N:i%4<2?B:R;P.p(px,py,k);P.p(px,py+1,k);if(a<.5)P.p(px,py+2,N)}}}
 function pinta(f){
  if(!fondo)pintaFondo();
  const t=f.t,m=f.mama;P.campo.set(fondo);P.letra.fill(0);
  /* la torre retumba antes de cada roca */
  if(f.tRoca>CADA-AVISO)for(let i=0;i<5;i++)P.p(150+K.azar(i+(t>>2))*8,38+K.azar(i*3+(t>>2))*12,i%2?B:R);
  /* pozo y sus tres tablones */
  K.escalera(X.pozo,PL.bajo-3,f.tab.indexOf(true)<0?ALTO:TAB[f.tab.indexOf(true)]);
  TAB.forEach((y,i)=>{if(!f.tab[i]){if(i!==1){P.rect(13,y+1,3,2,V);P.rect(29,y+1,3,2,V)}return}
   if(i===1){const w=Math.round(18*(1-f.reja));P.rect(13,y,w,1,B);P.rect(13,y+4,w,1,B);for(let x=0;x<w;x+=2)P.rect(13+x,y,1,5,B)}
   else{const c=i===2&&f.crac>0?Math.round(Math.sin(f.crac)*1):0;P.rect(13,y+c,19,3,V);P.rect(13,y+c,19,1,i?R:V);P.rect(13,y,2,3,B);P.rect(30,y,2,3,B);P.rect(16,y+1+c,13,1,i?N:B);if(i===2){P.linea(20,y+c,23,y+2+c,N);P.linea(24,y+2+c,26,y+c,N)}}});
  /* trampillas y puente */
  trampilla(X.t3,PL.alto,f.trampa.alto);trampilla(X.t2,PL.medio,f.trampa.medio);trampilla(X.t1,PL.bajo,1-f.trampa.bajo);
  /* cadenas */
  const tira=c=>c.de?2:0;
  K.trapecio(X.c3,20,PL.alto-31,tira(f.c3));K.trapecio(X.c2,PL.alto+4,PL.medio-31,tira(f.c2));K.trapecio(X.c1,PL.medio+4,PL.bajo-31,tira(f.c1));K.trapecio(X.c0,PL.bajo+4,PL.fondo-31,tira(f.c0));K.trapecio(X.c4,152,PL.fondo-31+1,tira(f.c4));
  for(let x=X.verja+2;x<X.c0;x+=2)P.p(x,PL.bajo+7,B);
  /* campana */
  {const s=f.badajo>0?Math.round(Math.sin(f.badajo/4)*f.badajo/40):0,x=X.campana+s,y=112;P.rect(X.campana,104,1,5,R);P.rect(x-1,y-5,3,2,B);P.rect(x-2,y-3,5,3,B);P.rect(x-3,y,7,4,B);P.rect(x-4,y+4,9,1,B);P.rect(x-2,y+3,5,1,V);P.p(x-s,y+6,R);P.p(x-s,y+5,R)}
  /* olla: tapada, o abierta con su vapor */
  {const x=X.olla,y=172;P.conBorde(OLLA,x-5,y-5,false);if(!f.olla){P.rect(x-4,y-7,9,2,B);P.p(x,y-8,R)}else{P.rect(x-3,y-5,7,1,V);P.rect(x+7,y-1,5,1,B);for(let i=0;i<9;i++){const q=((t+i*13)%80)/80;P.p(x-2+i%3*2+Math.sin(q*7+i)*1.6,y-7-q*20,i%2?B:V)}}}
  /* página sobre la mesa de Mama */
  if(!f.pagina){P.rect(X.pagina-1,173,4,5,B);P.rect(X.pagina,174,2,1,V);P.rect(X.pagina,176,2,1,V);if(t%60<14)P.p(X.pagina+3,170,B)}
  if(m.est==='casa'&&t%200<190)P.p(X.puerta+16,155,B);
  if(f.pez==='sitio')P.conBorde(PEZ,X.pez-4,168,false);
  /* Mama Fratelli */
  pintaPersonaje('mama',m.x,m.y,m.est==='come'?'empuja':m.anda?'anda':'quieto',m.est==='come'?-1:m.mira||m.dir,t);
  if(m.est==='presa'&&t%80<40||m.est==='sale'&&m.t<60||m.alerta&&t%16<11)Letra.escribe('!',Math.round(m.x+5)*2,m.y-27,B);
  /* puerta de la casa y verja del comedor */
  {const x=X.puerta;if(f.casa<.5){P.rect(x-1,152,4,PL.fondo-152,B);P.rect(x,153,2,PL.fondo-154,V);for(let y=158;y<182;y+=8)P.rect(x,y,2,1,B);P.p(x-1,170,R)}else{P.rect(x-1,152,1,4,B);P.rect(x+2,152,1,PL.fondo-152,V);P.rect(x+3,153,1,PL.fondo-154,B)}}
  {const y0=PL.bajo+6,alto=PL.fondo-y0,sube=Math.round(f.verja*(alto-9));for(let k=-2;k<=2;k+=2)P.rect(X.verja+k,y0,1,alto-sube,B);for(let y=y0+4;y<PL.fondo-sube;y+=9)P.rect(X.verja-2,y,5,1,B);for(let k=-2;k<=2;k+=2)P.p(X.verja+k,PL.fondo-sube-1,R)}
  for(const r of f.rocas)if(r.est!=='mano')dibujaRoca(r.x,r.y+(r.est==='quieta'?1:0),r.giro);
  for(const b of f.murcis)if(b.t>0)P.conBorde(MURCI[(t>>3)%2],Math.round(b.x)-4,Math.round(b.y)-5,false);
  for(const g of f.goonies)if(g.est!=='fuera')g.pinta();
  if(f.pez==='mano'&&f.goonies[0].vivo){const c=f.goonies[0];P.conBorde(PEZ,Math.round(c.x)-4,Math.round(c.y)-c.alto-9,c.mira<0)}
  for(const r of f.rocas)if(r.est==='mano')dibujaRoca(r.x,r.y,r.giro);
  for(const p of f.polvo)P.rect(p.x,p.y,1,2,p.c);
  /* flechas si pasa un buen rato sin avanzar */
  if(f.sinAvance>4500&&!f.fin&&t%24<15)for(const [x,y0] of f.falta()){const y=y0+(t%24>>3);P.rect(x-3,y-5,7,10,N);P.rect(x-1,y-5,3,5,B);for(let i=0;i<4;i++)P.rect(x-3+i,y+i,7-2*i,1,B)}
 }
 return {crea,nombre:'EL PUEBLO VACÍO',numero:6,paleta:K.PALETA_85,verso:['Las mesas servidas,','las camas sin hacer;','quien toque la campana','la hará aparecer.'],
  pareja:[['chunk','CHUNK','Su sopa atrae a cualquiera'],['sloth','SLOTH','Para y carga rocas. Alza verjas']],
  diario:'En casa de Mama, el cuaderno del alcalde: «Octubre de 1946. El mar ha entrado en la mina y la isla ya no devuelve la voz. Nos vamos todos. Todos menos uno».',PL,X,D,TAB,VR,CADA,RONDA,COME,MIRA,VM,VMURCI};
})();
