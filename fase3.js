/* Fase 3: la tormenta. Data y Mouth.
   El Infierno solo obedece a la voz de Willy: Mouth la imita al timón e inclina el barco a un lado o al otro.
   Data sube a la verga con el gancho y suelta tres tapas (estrella, sol y luna), que resbalan hacia donde se incline
   el barco y caen de planta en planta. Cada vía de agua solo admite la suya: lo dice el letrero que lee Mouth.
   Con las tres tapadas, los dos se reúnen en la proa y encienden el farol. Un 10 % más difícil que las anteriores. */
'use strict';
const Fase3=(()=>{
 const P=Pantalla, D=DIF*1.1;
 const PL={verga:34,toldilla:50,proa:54,cubierta:66,medio:106,baja:146,fondo:186};
 const X={gancho:36,cajas:[45,56,104],borde0:64,borde1:90,palo:77,escalera:94,escala:123,timon:141,letrero:50};
 const RAYO=Math.round(560/D), AVISO=Math.round(80/D), OLA=Math.round(330/D), ASOMA=Math.round(75/D);
 const SECO=178, HUNDIDO=108, AGUANTA=150, ENTRA=(SECO-HUNDIDO)/(3*AGUANTA*60)*D;   // segundos con las tres vías abiertas, a dificultad 1
 const TAPAS=['estrella','sol','luna'];                              // de izquierda a derecha en la verga
 const POSA=30;                                                      // al caer, una tapa se asienta medio segundo antes de resbalar
 const MAXIMO=5, GIRO=.1;                                                    // píxeles que sube o baja cada costado
 /* por dónde se mueve una caja en cada planta, y dónde está el agujero por el que cae a la siguiente */
 const PLANTAS={[PL.cubierta]:{a:33,b:113,h0:72,h1:82,sig:PL.medio},[PL.medio]:{a:23,b:126,h0:111,h1:126,sig:PL.baja},[PL.baja]:{a:22,b:135,h0:22,h1:33,sig:PL.fondo},[PL.fondo]:{a:27,b:130,h0:1,h1:0}};

 /* la solución: hacia dónde inclinar para llevar cada tapa a su vía, según por dónde vaya */
 const CAMINO=c=>{const y=c.est==='cae'?c.sig:c.y;return y===PL.cubierta?(c.x<X.palo?1:-1):c.tapa==='estrella'||c.tapa==='sol'&&y===PL.baja?-1:1};

 function crea(puntos){
  const f={t:0,nivel:SECO,tilt:0,hunde:0,fin:0,avisoT:0,aviso:'',hechos:new Set(),dichos:new Set(),ganada:false,leido:false,fallo:false,tapado:0,usoTimon:false,usoGancho:false,rompe:[]};
  const di=(s,ms=170)=>{f.aviso=s;f.avisoT=ms}, unaVez=(id,s,ms)=>{if(!f.dichos.has(id)){f.dichos.add(id);di(s,ms)}};
  const no=s=>{if(f.avisoT<=0||f.aviso!==s){Sonido.toca('no');di(s,200)}};
  const suma=(id,n)=>{if(!f.hechos.has(id)){f.hechos.add(id);puntos(n);Sonido.toca('punto')}};
  f.agarres=[];f.postes=[];f.pisos=[PL.medio];
  f.plataformas=[{x0:28,x1:69,y:PL.cubierta},{x0:85,x1:128,y:PL.cubierta},{x0:12,x1:27,y:PL.proa},{x0:119,x1:148,y:PL.toldilla},
   {x0:30,x1:X.borde0,y:PL.verga},{x0:X.borde1,x1:116,y:PL.verga}];
  f.escaleras=[{x:X.escalera,y0:PL.cubierta,y1:PL.medio},{x:X.escala,y0:PL.toldilla,y1:PL.cubierta}];
  f.goonies=[new Goonie('data',126,PL.toldilla,-1),new Goonie('mouth',132,PL.toldilla,1)];
  const [data,mouth]=f.goonies;
  f.cajas=X.cajas.map((x,i)=>({x,x0:x,tapa:TAPAS[i],probada:false,y:PL.verga+13,vx:0,vy:0,est:'cuelga',cuerpo:8,t:0}));
  f.vias=[{x:23,y:PL.medio,lado:-1,caja:null,pide:'estrella'},{x:135,y:PL.baja,lado:1,caja:null,pide:'luna'},{x:130,y:PL.fondo,lado:1,caja:null,pide:'sol'}];
  const abiertas=()=>f.vias.filter(v=>!v.caja).length;
  const timon=f.timon={id:'timon',de:null,rumbo:0,gira(r){if(this.rumbo===r)return;this.rumbo=r;Sonido.toca('orden');di(r<0?'MOUTH: ¡Todo a la izquierda, bribones!':r>0?'MOUTH: ¡Todo a la derecha, bribones!':'MOUTH: ¡Timón al medio!',110)}};
  di('MOUTH: ¡Tres vías de agua y tres tapas!',260);

  f.limites=g=>g.y>PL.cubierta+.01?[19,105]:g.y>PL.proa+.01?[30,126]:g.y>PL.toldilla+.01?[14,126]:[14,146];
  f.choca=g=>{if(g.y===PL.medio&&g.x>=105)no('Por ese hueco solo cabe la carga')};
  f.cuesta=dx=>1+.2*dx*f.tilt/MAXIMO;
  f.usa=(g,e)=>{
   if(g.y===PL.verga){
    const c=f.cajas.find(c=>c.est==='cuelga'&&Math.abs(c.x-g.x)<=4.5);
    if(c){c.est='cae';c.sig=PL.cubierta;c.vy=0;c.vx=0;Sonido.toca('trampilla');if(Math.abs(f.tilt)<1.2)di('Ahí se queda hasta que inclines el barco',220);return true}
    const de=g.x>=X.borde0-4&&g.x<=X.borde0+3?[X.borde0,X.borde1]:g.x<=X.borde1+4&&g.x>=X.borde1-3?[X.borde1,X.borde0]:null;
    if(de){g.est='vuela';g.k=0;g.mira=Math.sign(de[1]-de[0]);g.ref={x0:g.x,x1:de[1],y:PL.verga,dura:44};Sonido.toca('gancho');return true}
    return false}
   if(g.y===PL.toldilla&&g.x>=X.timon-15&&g.x<=X.timon+3){
    if(g!==mouth){no('DATA: Solo obedece a la voz de Willy');return true}
    if(!timon.de){g.est='agarra';g.ref=timon;timon.de=g;g.x=X.timon-7;g.mira=1;f.usoTimon=true;suma('timon',200);Sonido.toca('orden');di('Izquierda y derecha inclinan el barco',240)}
    return true}
   /* camino de la proa manda el salto; y sin nada que soltar, el gancho no hace falta */
   if(g.y===PL.cubierta&&Math.abs(g.x-X.gancho)<=5&&!f.tapado&&!(e&&e.x<0)){
    if(g!==data){if(f.avisoT<=0)di('MOUTH: Sin el gancho de Data, ni hablar',200);return false}
    g.est='gancho';g.k=0;g.x=X.gancho;g.ref={y0:PL.verga};f.usoGancho=true;Sonido.toca('gancho');suma('gancho',200);return true}
   if(g.y===PL.medio&&Math.abs(g.x-X.letrero)<=6){
    if(g!==mouth){no('DATA: Letra antigua. Que la lea Mouth');return true}
    if(!f.leido){f.leido=true;puntos(500)}Sonido.toca('pagina');f.leePagina=true;di('Mouth marca cada vía con su tapa',260);return true}
   return false};

  /* abajo, en la verga: se deja caer a cubierta */
  f.descuelga=g=>{if(g.y!==PL.verga)return false;g.est='aire';g.y+=3;g.vx=g.vy=0;Sonido.toca('gancho');return true};

  /* ---------- cajas ---------- */
  const pesa=c=>c.est==='suelo'||c.est==='tapa';
  function mueveCaja(c){
   if(c.est==='rota'){if(--c.t<=0){c.est='cuelga';c.x=c.x0;c.y=PL.verga+13;c.vx=c.vy=0;c.probada=false}return}
   if(c.est==='cae'){
    c.vy+=.1;c.y+=c.vy;c.x=Math.max(23,Math.min(135,c.x+c.vx));
    if(c.y>=c.sig){c.y=c.sig;c.vy=c.vx=0;c.est='suelo';c.posa=POSA;Sonido.toca('golpe');
     /* si cae sobre otra, queda al lado que tenga sitio */
     const q=PLANTAS[c.y];c.x=Math.max(q.a,Math.min(q.b,c.x));const ocupa=x=>f.cajas.some(o=>o!==c&&pesa(o)&&o.y===c.y&&Math.abs(o.x-x)<9.9);
     if(ocupa(c.x))for(let k=1;k<40;k++){const x=[c.x-k,c.x+k].find(x=>x>=q.a&&x<=q.b&&!ocupa(x));if(x!==undefined){c.x=x;break}}}
    return}
   if(c.est!=='suelo')return;
   if(c.posa>0){c.posa--;return}
   const q=PLANTAS[c.y],meta=Math.abs(f.tilt)>1.2?f.tilt/MAXIMO*D:0;
   c.vx+=(meta-c.vx)*.06;if(!meta&&Math.abs(c.vx)<.05)c.vx=0;if(!c.vx)return;
   const s=Math.sign(c.vx);let x=c.x+c.vx;
   for(const o of f.cajas)if(o!==c&&pesa(o)&&o.y===c.y&&(o.x-c.x)*s>0&&(o.x-x)*s<10){x=o.x-s*10;c.vx=0}
   if(x<=q.a||x>=q.b){x=Math.max(q.a,Math.min(q.b,x));c.vx=0}
   if(Math.abs(x-c.x)>.4&&f.t%7===0)Sonido.toca('caja');c.x=x;
   const v=f.vias.find(v=>!v.caja&&v.y===c.y&&(c.x-v.x)*v.lado>=-.6);
   /* cada vía admite solo su tapa */
   if(v&&v.pide!==c.tapa&&!c.probada&&c.y!==PL.fondo){c.probada=true;f.fallo=true;Sonido.toca('no');
    di(!f.leido?'¡No encaja! Mira el letrero de Inés':c.tapa==='sol'?'El sol va más abajo: ¡al otro lado!':'¡Esa tapa no es de aquí!',220)}
   if(!v)c.probada=false;
   if(v&&v.pide===c.tapa){v.caja=c;c.est='tapa';c.x=v.x;c.vx=0;Sonido.toca('tapa');puntos(300);const n=abiertas();
    if(n)di(n===2?'¡Una vía tapada! Quedan dos':'¡Otra tapada! Solo queda una',220);else{f.tapado=1;di('¡Las tres vías, tapadas!',150)}return}
   if(c.x>=q.h0&&c.x<=q.h1){c.est='cae';c.sig=q.sig;c.vy=0;c.vx*=.3;return}
   /* del fondo no se vuelve: si no es la suya, se rompe y queda otra igual en la verga */
   if(c.y===PL.fondo&&c.tapa!=='sol'){f.fallo=true;c.est='rota';c.t=130;f.rompe.push({x:c.x,y:c.y,t:0});Sonido.toca('trampilla');di(f.leido?'Ahí no iba: ¡rota! Cuelga otra igual':'¡Rota! Mira el letrero de Inés',220)}
  }

  const quieto={x:0,arriba:false,abajo:false,saltaP:false,xP:false};
  f.paso=ent=>{
   f.t++;if(f.avisoT>0)f.avisoT--;
   f.goonies.forEach((g,i)=>{if(g.est==='muere'){if(++g.tm>90)f.pierde=g;return}g.paso(f.fin?quieto:ent[i],f)});

   /* inclinación: sin nadie al timón, el barco se endereza solo */
   if(!timon.de)timon.rumbo=0;
   const meta=f.fin?0:timon.rumbo*MAXIMO;f.tilt+=Math.max(-GIRO,Math.min(GIRO,meta-f.tilt));
   f.cajas.forEach(mueveCaja);for(const r of f.rompe)r.t++;f.rompe=f.rompe.filter(r=>r.t<40);

   /* pistas la primera vez que hacen falta */
   if(data.y===PL.cubierta&&Math.abs(data.x-X.gancho)<5&&data.est==='suelo')unaVez('gancho','DATA: ¡Aquí! Arriba lanza el gancho',220);
   if(data.y===PL.verga&&data.est==='suelo'){unaVez('verga','Junto a una caja, arriba la suelta',240);if(data.x>X.borde0-4&&data.x<X.borde0+3&&f.avisoT<=0)unaVez('borde','DATA: ¡Con el gancho puedo cruzar!',200)}

   if(timon.de&&f.avisoT<=0&&!f.tapado)unaVez('suelta','Abajo suelta el timón',170);

   /* con todo tapado, los dos a proa: el farol responde al faro */
   if(f.tapado&&!f.fin){f.tapado++;f.nivel=Math.min(SECO,f.nivel+.12);const en=f.goonies.filter(g=>g.y===PL.proa&&g.est==='suelo'&&g.vivo);
    if(f.tapado===150)di('¡El faro llama! Los dos, a la proa',300);
    else if(f.tapado>450&&f.avisoT<=0&&f.tapado%420<2)di(timon.de?'MOUTH: Con abajo suelto el timón':'Los dos, a la proa',200);
    if(en.length===1&&f.avisoT<=0)unaVez('uno','Falta uno: los dos encienden el farol',200);
    if(en.length===2){f.fin=1;f.rayo=f.chispas=false;f.ola=null;f.asoma=0;suma('proa',200);Sonido.toca('tapa');en.forEach(g=>g.mira=-1);di('¡Los vemos! ¡Vamos para allá!',150)}}

   if(f.fin){if(f.fin===150)di('La tormenta se abre. ¡El faro!',300);if(++f.fin>330)f.ganada=true;return}

   /* el agua */
   const antes=f.nivel;
   if(f.hunde>0){f.hunde--;f.nivel=Math.min(SECO,f.nivel+1)}
   else{f.nivel-=ENTRA*abiertas();
    if(antes>146&&f.nivel<=146)di('¡La bodega está a la mitad!');
    if(antes>122&&f.nivel<=122)di('¡Nos hundimos! ¡Deprisa!',240);
    if(f.nivel<122&&f.t%50===0)Sonido.toca('aire');
    if(f.nivel<=HUNDIDO){f.hunde=100;const g=f.goonies.find(g=>g.vivo);if(g){g.suelta();g.gracia=0;g.muere()}di('¡Casi a pique! Toca achicar y seguir',260)}}

   /* rayo: chispas en la verga, y cae */
   const r=f.t%RAYO;f.chispas=r>=RAYO-AVISO-10&&r<RAYO-10;f.rayo=r>=RAYO-10;
   if(f.chispas&&r%16===0)Sonido.toca('chispas');
   if(r===RAYO-AVISO-10)unaVez('rayo','¡Chispas! Viene un rayo: ¡abajo, Data!',170);
   if(r===RAYO-10)Sonido.toca('trueno');

   /* ola: se asoma por la proa y barre la cubierta */
   const o=(f.t+130)%OLA;f.asoma=o<ASOMA?o/ASOMA:0;const x=28+(o-ASOMA)*1.05*D;f.ola=o>=ASOMA&&x<118?{x,y:PL.cubierta,cuerpo:8}:null;
   if(o===8){Sonido.toca('ola');if(f.goonies.some(g=>g.y===PL.cubierta))unaVez('ola','¡Ola por la proa! Salta o ponte en alto',170)}

   for(const g of f.goonies){if(!g.vivo||g.gracia>0)continue;
    const caja=f.cajas.some(c=>(c.est==='cae'||c.est==='suelo'&&Math.abs(c.vx)>.3)&&tocan(g,c,6));
    const electro=f.rayo&&g.y<PL.toldilla-2&&g.x<118.5&&(g.est!=='aire'||g.y<PL.verga+8);
    if(caja||electro||f.ola&&g.est!=='gancho'&&!(g.est==='escalera'&&g.y>PL.cubierta+4)&&tocan(g,f.ola,6)){g.suelta();g.muere()}}
  };
  f.desnivel=x=>Math.round((x-80)/80*vaiven(f));
  f.pinta=()=>pinta(f);
  return f;
 }

 /* ---------- dibujo ---------- */
 const HUECO=4;                                // transparente: deja ver el cielo y el mar, que no se inclinan
 const vaiven=f=>f.tilt+(f.fin?.5:.9)*Math.sin(f.t/38);
 let barco;
 const izq=y=>y<150?16:16+Math.round(((y-150)/36)**2*5), der=y=>159-izq(y);
 const escalera=(x,y0,y1)=>{P.rect(x-4,y0,1,y1-y0,B);P.rect(x+3,y0,1,y1-y0,B);for(let y=y1-4;y>y0;y-=6)P.rect(x-3,y,6,1,B)};
 const losa=(x,y,w)=>{P.rect(x,y,w,1,B);P.rect(x,y+1,w,2,R);P.rect(x,y+3,w,1,B)};
 function pintaBarco(){
  P.campo.fill(HUECO);
  /* palo mayor, verga partida y jarcias */
  P.linea(77,17,14,53,R);P.linea(77,17,148,49,R);
  P.rect(75,16,4,50,R);P.rect(75,16,1,50,B);
  for(const [x,w] of[[28,39],[88,30]]){P.rect(x,PL.verga,w,1,B);P.rect(x,PL.verga+1,w,2,R)}
  P.p(67,34,B);P.p(67,36,R);P.p(68,35,R);P.p(87,35,R);P.p(86,34,B);P.p(87,36,R);
  for(const x of[31,60,95,113])for(let i=0;i<3;i++)P.p(x+(i%2),37+i,B);
  P.rect(74,17,7,1,B);P.rect(74,21,7,1,B);P.rect(73,18,1,3,B);P.rect(81,18,1,3,B);
  /* casco */
  for(let y=PL.cubierta;y<192;y++){const a=izq(Math.min(y,186)),b=der(Math.min(y,186));P.rect(a-5,y,b-a+11,1,N);
   if(y<189){P.rect(a-5,y,4,1,y%5===4?N:R);P.rect(b+2,y,4,1,y%5===4?N:R);P.p(a-1,y,B);P.p(b+1,y,B);if(y%5===1&&(y/5|0)%2){P.p(a-4,y,B);P.p(b+4,y,B)}}}
  P.rect(18,PL.fondo,124,1,B);P.rect(18,PL.fondo+1,124,2,R);P.rect(20,189,120,1,B);
  for(const y0 of[PL.medio+4,PL.baja+4])for(const x of[48,72,96,120])for(let y=y0;y<y0+36;y+=1)if(y%3)P.p(x+(x<80?-1:1)*Math.round(((y-y0-18)/18)**2*2),y,R);
  /* plantas, con sus huecos */
  losa(16,PL.cubierta,54);losa(85,PL.cubierta,59);P.rect(12,PL.cubierta,4,1,B);P.rect(144,PL.cubierta,4,1,B);
  P.rect(70,PL.cubierta-2,1,6,B);P.rect(84,PL.cubierta-2,1,6,B);
  losa(16,PL.medio,90);losa(129,PL.medio,15);P.rect(105,PL.medio,1,4,B);P.rect(129,PL.medio,1,4,B);
  losa(39,PL.baja,105);P.rect(39,PL.baja,1,4,B);
  /* castillo de proa y toldilla */
  P.rect(12,PL.proa,16,12,N);losa(11,PL.proa,17);P.rect(27,PL.proa+4,1,8,B);P.rect(12,PL.proa+4,1,8,B);for(let x=15;x<27;x+=4)P.rect(x,PL.proa+4,1,8,R);
  P.linea(11,53,3,46,B);P.linea(11,55,3,47,R);
  P.rect(126,54,24,12,N);P.rect(126,54,1,12,B);P.rect(149,54,1,12,B);for(let x=129;x<149;x+=4)P.rect(x,54,1,12,R);P.rect(134,56,8,7,B);P.rect(135,57,6,5,V);P.rect(138,57,1,5,B);
  losa(118,PL.toldilla,32);P.rect(149,40,1,10,B);P.rect(146,41,1,9,B);P.rect(146,40,5,1,B);
  /* escaleras */
  P.rect(X.escalera-5,PL.cubierta,11,4,N);escalera(X.escalera,PL.cubierta-4,PL.medio);escalera(X.escala,PL.toldilla,PL.cubierta);
  /* entrepuente: ojos de buey y letrero tallado de Inés */
  for(const x of[34,68]){P.disco(x,84,3,5,B);P.disco(x,84,2,4,V)}
  P.rect(43,78,15,11,R);P.rect(43,78,15,1,B);P.rect(43,88,15,1,B);for(const [x,y,w] of[[45,80,4],[50,80,6],[45,82,7],[53,82,3],[45,84,3],[49,84,7],[45,86,5]])P.rect(x,y,w,1,B);
  /* bodega: hamacas, red y cabos, colgados para que no parezcan obstáculos */
  for(const x of[52,84])for(let i=0;i<=18;i++){const h=Math.round(5*Math.sin(i/18*Math.PI));P.p(x+i,115+h,B);if(i>3&&i<15)P.rect(x+i,116+h,1,2,R)}
  for(let i=0;i<=22;i++){const h=Math.round(7*Math.sin(i/22*Math.PI));for(let k=0;k<=h;k+=2)P.p(56+i,151+k,(i+k)%4?R:B)}
  for(const [x,l] of[[90,9],[93,13],[108,7]]){P.rect(x,150,1,l,R);P.rect(x-1,150+l,3,2,B)}
  /* aro del gancho en la verga */
  P.rect(X.gancho-1,37,3,1,B);P.p(X.gancho-1,38,B);P.p(X.gancho+1,38,B);P.rect(X.gancho-1,39,3,1,B);
  barco=P.campo.slice();
 }
 const OLA_=[['....BBBB...','..BBBBBBB..','.BBBBB..BB.','.BBVBB...B.','BBVBBBB....','BVBBVBBBB..','BBBVBBVBBB.','BBVBBVBBVBB'],['...BBBB....','.BBBBBBBB..','.BBBBB..B..','BBVBBB.....','BBBVBBBB...','BVBBVBBBB..','BBVBBVBBBB.','BVBBVBBVBBB']];
 /* tapas de Inés: se distinguen por el dibujo y por el color */
 const DIB={sol:['RRRRRRR','RBRBRBR','RRBBBRR','RBBBBBR','RRBBBRR','RBRBRBR','RRRRRRR'],luna:['VVVVVVV','VVVBBVV','VVBBVVV','VVBBVVV','VVBBVVV','VVVBBVV','VVVVVVV'],
  estrella:['NNNNNNN','NNNBNNN','NBBBBBN','NNBBBNN','NNBNBNN','NBNNNBN','NNNNNNN'],nada:['NNBBBNN','NBNNNBN','NNNNNBN','NNNNBNN','NNNBNNN','NNNNNNN','NNNBNNN']};
 for(const k in DIB)DIB[k]=['BBBBBBBBB',...DIB[k].map(l=>'B'+l+'B'),'BBBBBBBBB'];
 const caja=(c,x,y)=>P.conBorde(DIB[c],Math.round(x)-4,Math.round(y)-9,false);
 const placa=(c,x,y)=>{const d=DIB[c];for(let j=1;j<8;j++)for(let i=1;i<8;i++){const q=d[j][i];P.p(x-4+i,y-9+j,q==='B'?B:q==='R'?R:q==='V'?V:N)}for(const [a,b] of[[0,0],[8,0],[0,8],[8,8]])P.p(x-4+a,y-9+b,B)};
 const flecha=(x,y,t)=>{if(t%24<15){y+=t%24>>3;P.rect(x-1,y-5,3,5,B);for(let i=0;i<4;i++)P.rect(x-3+i,y+i,7-2*i,1,B)}};
 function pinta(f){
  if(!barco)pintaBarco();
  const t=f.t;P.campo.set(barco);P.letra.fill(0);
  /* vías de agua */
  f.vias.forEach((v,i)=>{const s=-v.lado,x=v.lado<0?17:der(v.y-10);if(!v.caja){
    P.rect(v.lado<0?x-5:x,v.y-17,6,9,N);for(const [a,b] of[[0,-18],[1,-17],[2,-15],[1,-9],[0,-8],[3,-12],[4,-16]])P.p(x-s*a,v.y+b,B);
    for(let k=-3;k<17;k++){const y=v.y-15+Math.max(0,k)**2/19;for(let g=0;g<4;g++)if(y+g<v.y)P.p(x+s*k,y+g,(k-(t>>1)+g*2+400)%5===0?V:B)}
    for(let k=0;k<7;k++)P.rect(x+s*(8+((t>>1)+k*5)%15),v.y-1-((t>>2)+k*3)%6,2,1,k%3?B:V)}
   else if((t+i*20)%60<12)P.p(x+s,v.y-10+(t+i*20)%60/2,B)});
  /* placa de cada vía: con interrogación hasta que Mouth lee el letrero */
  for(const v of f.vias)if(!v.caja)placa(f.leido?v.pide:'nada',v.x-v.lado*2,v.y-19);
  /* farol que cuelga a plomo */
  {const w=vaiven(f)/MAXIMO*4,a=60-Math.round(w);P.linea(60,PL.medio-35,a,PL.medio-29,B);P.rect(a-2,PL.medio-29,5,6,B);P.rect(a-1,PL.medio-28,3,4,R)}
  /* cajas */
  for(const c of f.cajas){if(c.est==='rota')continue;if(c.est==='cuelga'){P.rect(c.x,PL.verga+3,1,2,B);caja(c.tapa,c.x,c.y)}else caja(c.tapa,c.x,c.y)}
  for(const r of f.rompe)for(let i=0;i<7;i++)P.rect(r.x+Math.cos(i*1.3)*r.t*.4,r.y-3-Math.abs(Math.sin(i*2.1))*r.t*.5+r.t*r.t*.012,2,1,i%2?R:B);
  /* ola */
  if(f.asoma>0)for(let i=0;i<14;i++){const h=Math.round(f.asoma*(7+3*Math.sin(i/2+t/6)));P.rect(12+i,PL.proa-h+3,1,2,B);if(h>4)P.rect(12+i,PL.proa-h+5,1,h-4,V)}
  if(f.ola){P.conBorde(OLA_[(t>>2)%2],f.ola.x-6,PL.cubierta-8,false);for(let i=0;i<4;i++)P.p(f.ola.x-9-i*3,PL.cubierta-1-(t+i)%3,B)}
  /* timón */
  const r=vaiven(f)/MAXIMO*1.3;for(let i=0;i<4;i++){const w=r+i*Math.PI/4,c=Math.cos(w),s=Math.sin(w);P.linea(X.timon-c*5,41-s*8,X.timon+c*5,41+s*8,R)}
  for(let i=0;i<40;i++){const w=i/40*6.283;P.p(X.timon+Math.round(Math.cos(w)*3),41+Math.round(Math.sin(w)*5),B)}P.rect(X.timon,46,1,4,B);
  if(f.timon.de){const q=f.timon.rumbo,y=26;for(const s of[-1,1])for(let i=0;i<4;i++)P.rect(X.timon+s*(3+i),y-3+i,1,7-2*i,q===s?B:V);P.rect(X.timon-1,y-1,3,3,q?V:B)}
  /* cable de Data */
  const d=f.goonies[0];
  if(d.est==='gancho'){const y=Math.max(39,d.y-15-d.k*6);P.linea(d.x,d.y-14,d.x,y,B);P.rect(d.x-1,y,3,1,B)}
  if(d.est==='vuela')P.linea(d.x+d.mira*3,d.y-15,X.palo,20,B);
  for(const g of f.goonies)g.pinta();
  /* chispas y rayo */
  if(f.chispas)for(let i=0;i<9;i++){const x=30+((i*29+(t>>2)*17)%86);if(x<67||x>87){P.p(x,PL.verga-1-(i+t>>1)%3,B);P.p(x+1,PL.verga-2-(i+t>>1)%2,B)}}
  if(f.chispas&&t%8<4){P.rect(76,16,3,1,B);P.rect(77,15,1,3,B)}
  if(f.rayo){let y=PL.verga-2;for(let x=29;x<117;x+=4){const q=PL.verga-2-((x*7+t*5)%6);if(x<66||x>86)P.linea(x,y,x+4,q,B);y=q}}
  /* farol de proa */
  P.rect(5,38,5,1,B);P.rect(4,39,7,8,N);P.rect(5,39,5,7,f.fin?B:R);P.rect(4,39,1,7,B);P.rect(10,39,1,7,B);P.rect(5,46,5,1,B);P.rect(7,36,1,2,B);P.rect(7,47,1,3,B);
  if(f.fin&&t%50<30)for(let i=0;i<8;i++){const w=i*Math.PI/4;P.linea(7+Math.cos(w)*5,42+Math.sin(w)*8,7+Math.cos(w)*8,42+Math.sin(w)*13,B)}
  if(!f.fin){if(!f.usoTimon)flecha(X.timon-7,24,t);else if(!f.usoGancho)flecha(X.gancho,47,t);else if(f.tapado)flecha(20,34,t);else if(f.fallo&&!f.leido)flecha(X.letrero,72,t)}

  /* composición: cielo y mar quietos, barco inclinado columna a columna y agua siempre a nivel */
  const o=P.campo.slice(),w=vaiven(f),L=Math.round(f.nivel);pintaCielo(f);
  for(let x=0;x<ANCHO;x++){const d=Math.round((x-80)/80*w),nivel=L+Math.round(Math.sin(x/9+t/14)*.8);
   for(let y=16;y<ALTO;y++){const s=y-d;if(s<14||s>=ALTO)continue;let c=o[s*ANCHO+x];if(c===HUECO)continue;
    if(s>PL.cubierta+4&&s<PL.fondo&&x>=izq(s)&&x<=der(s)){if(y===nivel){if((x+(t>>3))%7<5)c=B}else if(y>nivel&&c===N)c=(x+((t>>4)+y*5))%23<3&&y%9===0?N:V}
    P.campo[y*ANCHO+x]=c}}
  if(f.rayo){let x=77,y=16;while(y<33){const q=x+((y*13+(t>>2)*7)%7)-3;P.linea(x,y,q,y+4,B);P.linea(x+1,y,q+1,y+4,B);x=q;y+=4}}
 }
 const azar=i=>{const s=Math.sin(i*91.7+8)*43758.5;return s-Math.floor(s)};
 function pintaCielo(f){
  const t=f.t,claro=Math.max(0,Math.min(1,(f.fin-60)/160));
  P.rect(0,0,ANCHO,ALTO,f.rayo&&t%RAYO<RAYO-4?V:N);
  if(claro>0)for(let i=0;i<50;i++)if(azar(i)<claro)P.p(azar(i+60)*160,16+azar(i+300)*36,B);
  /* nubes */
  if(claro<1)for(let i=0;i<13;i++){const x=((i*15+t*.12)%190)-15,s=claro*30*(i%2?1:-1);P.disco(x+s*4,17+(i*5)%7-claro*14,11,5+(i*3)%4,V);P.disco(x+s*4+2,15+(i*5)%7-claro*14,9,4+(i*3)%4,N)}
  /* faro al fondo cuando escampa */
  if(claro>.4){P.rect(56,50,1,7,B);P.rect(50,55,13,3,R);if(t%50<26){P.rect(55,48,3,2,B);for(let i=2;i<26;i++)for(let k=-(i>>3);k<=i>>3;k++)if((i+k)%2===0)P.p(56+i,49+k,B)}}
  /* mar */
  const h=f.fin?Math.max(.25,1-claro):1;
  for(let x=0;x<ANCHO;x++){const y=57+Math.round(h*(4*Math.sin(x/13+t/26)+2*Math.sin(x/5-t/17)));P.rect(x,y,1,ALTO-y,V);P.p(x,y,(x+(t>>2))%9<6?B:V);if((x*7+(t>>3))%11<2)P.p(x,y+4,N)}
  for(let y=74;y<190;y+=9)for(const x of[0,150])P.rect(x+((y*3+(t>>3))%8),y,4,1,y%2?B:N);
  /* lluvia */
  if(claro<.8)for(let i=0;i<44;i++){const v=azar(i),y=16+((v*400+t*(3+v*2))%46),x=((azar(i+90)*200-t*1.4-y*.4)%165+165)%165;P.linea(x,y,x-1,y+4,V)}
 }
 return {crea,nombre:'LA TORMENTA',numero:3,verso:['Si el barco se inclina,','la carga también;','cada herida, su tapa:','lo escribió Inés.'],
  pareja:[['data','DATA','Sube y cruza con su gancho'],['mouth','MOUTH','Imita la voz de Willy']],
  diario:'Tallado por Inés: «El sol baja a lo más hondo. La luna guarda la derecha. La estrella vela mis letras. Y el mar no quiere oro: quiere peso».',CAMINO,PL,X,PLANTAS,AGUANTA,RAYO,AVISO,OLA,ASOMA,D,SECO,HUNDIDO};
})();
