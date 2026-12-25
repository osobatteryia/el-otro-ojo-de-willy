/* Fase 5: el bosque sin eco. Mikey y Stef. Homenaje a dos pantallas de 1985: el lago de la boya y la cascada del pulpo.
   Una medusa gigante, con un rubí de Willy en la campana, guarda el lago. Con el desagüe abierto (cadena de abajo, solo llega Mikey por el túnel) y el río suelto
   (cadena de arriba) a la vez, el agua se la
   lleva. Después hay que volver a llenar el lago: Stef bucea, suelta la
   balsa y gira la rueda del portón; Mikey, que no sabe nadar, cruza en la balsa entre los cántaros y el ave.
   Mientras ruge el río, el ave duerme. Salen los dos juntos. */
'use strict';
const Fase5=(()=>{
 const P=Pantalla, D=DIF*1.2, K=Cueva;
 const PL={alto:62,orilla:108,lecho:156,fondo:186}, LLENO=112;
 const X={piedras:[42,60,78],rio:138,desague:80,l1:150,l2:134,l3:110,nudo:84,rueda:47,tapon:52,botella:98,puerta:9,nido:24,gotas:[122,124],der:104,izq:48,cantaros:[58,75,92],tunel0:97,tunel1:113};
 const SUBE=.2, BAJA=.34, CANTARO=Math.round(330/D), AVE=Math.round(560/D), AVISO=60, TIEMBLA=Math.round(40/D), GOTA=Math.round(190/D), REMO=.42, RUEDA=80, ANGUILA=Math.round(520/D);
 /* la cascada: el camino de una gota, un punto cada cuarto de paso. Cae a plomo de la presa, rebota en el piso de arriba,
    cae otra vez, rebota en la orilla y salta al lago. Todo lo demás (caudal, vetas, cola) recorre este mismo camino */
 const PESO=.075, REBOTES=[{y:59,bote:.75,vx:-.52},{y:105,bote:.7,vx:-1.2}];
 const CAMINO=(()=>{const l=[];let x=120.5,y=17,vx=0,vy=.6,n=0,d=999;while(y<PL.lecho+1){l.push({x,y,n,d,v:Math.hypot(vx*2,vy),llano:Math.abs(vx*2)/Math.hypot(vx*2,vy)});vy+=PESO/4;vx*=.975;x+=vx/4;y+=vy/4;d++;
  if(REBOTES[n]&&y>=REBOTES[n].y){const b=REBOTES[n++];y=b.y;vy=-b.bote;vx=b.vx;b.k=l.length;b.x=x;d=0}}return l})();
 const llega=y=>{let i=CAMINO.length-1;while(i>0&&CAMINO[i-1].y>=y)i--;return i}, cauce=y=>CAMINO[llega(y)].x;
 const al=(a,b)=>a+Math.random()*(b-a);
 /* sacos: a esta distancia ya se tocan de lado; por debajo de la otra, el saco cae encima */
 const TOCA=8, DEBAJO=4.5;

 /* tentáculos de la medusa: seis hilos muy largos que se abren a los lados y dos brazos rizados en el centro */
 const hilosDe=(x,y)=>[-1,-.62,-.3,.3,.62,1,-.12,.12].map((ancla,i)=>{const brazo=i>5,n=brazo?8:20;return {ancla,brazo,fase:i*1.9,tramo:brazo?2.3:2.6,n:Array.from({length:n},(_,k)=>({x:x+ancla*(9+k*.5),y:Math.min(PL.lecho-1,y+k*2.6)}))}});

 function crea(puntos){
  const f={t:0,fin:0,avisoT:0,aviso:'',hechos:new Set(),dichos:new Set(),ganada:false,leePagina:false,pagina:false,
   nivel:LLENO,rio:0,tapon:0,arrastre:0,puerta:0,giro:0,salpica:[],chorros:[]};
  const di=(s,ms=170)=>{f.aviso=s;f.avisoT=ms}, unaVez=(id,s,ms)=>{if(!f.dichos.has(id)){f.dichos.add(id);di(s,ms)}};
  const no=s=>{if(f.avisoT<=0||f.aviso!==s){Sonido.toca('no');di(s,200)}};
  const suma=(id,n)=>{if(!f.hechos.has(id)){f.hechos.add(id);puntos(n);Sonido.toca('punto')}};
  f.postes=[];f.pisos=[PL.fondo];
  const cRio=f.cRio={id:'rio',x:X.rio,y:PL.alto-26,suelo:PL.fondo,de:null}, cTapon=f.cTapon={id:'tapon',x:X.desague,y:PL.fondo-25,suelo:PL.fondo,de:null};
  f.agarres=[cRio,cTapon];
  const [mikey,stef]=f.goonies=[new Goonie('mikey',14,PL.alto,1),new Goonie('stef',26,PL.alto,1)];
  const balsa=f.balsa={x:X.nudo,y:PL.lecho-3,suelta:false,sube:0}, medusa=f.medusa={x:76,y:LLENO+20,est:'lago',k:0,vx:0,fase:0,late:0,sube:0,plana:0,ancho:10,alto:17,hilos:hilosDe(76,LLENO+20)};
  const tabla={x0:0,x1:0,y:0}, seco=()=>f.nivel>=PL.lecho-8;
  f.plataformas=[{x0:4,x1:106,y:PL.alto},{x0:119,x1:156,y:PL.alto},{x0:4,x1:40,y:PL.orilla},{x0:112,x1:156,y:PL.orilla},{x0:41,x1:111,y:PL.lecho},tabla];
  const colocaBalsa=()=>{const y=balsa.suelta?Math.min(PL.lecho-4,Math.round(f.nivel)-4):PL.lecho-4;balsa.y=y;tabla.x0=balsa.x-8;tabla.x1=balsa.x+8;tabla.y=balsa.suelta?y:-99};colocaBalsa();
  const hondo=()=>f.nivel<PL.lecho-13;                 // a Mikey ya le cubre
  f.escaleras=[{x:X.l1,y0:PL.alto,y1:PL.orilla},{x:X.l2,y0:PL.orilla,y1:PL.fondo},
   {x:X.l3,y0:PL.orilla,y1:PL.lecho,id:'lago',puede:g=>g===stef||!hondo()}];
  f.piedras=X.piedras.map(x=>({x,y:44,est:'arriba',n:al(10,130),v:0}));
  f.cantaros=X.cantaros.map((x,i)=>({x,k:i/3,cae:0,vuelca:0}));
  f.ave={x:X.nido,y:82,cuerpo:4,t:0,espera:al(.6,1.3)*AVE,vuela:false,alerta:false,dir:1,vx:0,meta:1,alto:0,sube:0,cambio:0,queda:0};
  f.gotas=[{x:X.gotas[0],y0:164,y1:PL.fondo,k:0},{x:X.gotas[1],y0:80,y1:PL.orilla,k:.5}].map(g=>({...g,y:g.y0,cae:false,cuerpo:4}));
  f.anguila={x:44,y:143,t:0,fuera:false,alerta:false,cuerpo:5,dir:1};
  di('STEF: ¡Una medusa! ¡Qué tentáculos!',240);

  /* ---------- por dónde se puede andar ---------- */
  const enBalsa=g=>balsa.suelta&&g.y===balsa.y&&Math.abs(g.x-balsa.x)<=10;
  /* un saco a la altura del cuerpo es una pared: se puede apoyar uno en él sin daño */
  /* ¿pasa agua ahora por ese punto del camino? A quien está de pie al lado, el rebote lo aparta */
  const corre=k=>f.chorros.some(h=>h.k0<=k&&h.k1>=k-32);
  const tapa=(p,g)=>p.y>g.y-g.alto+1;
  f.limites=g=>{
   if(g.y<=PL.alto){let a=7,b=153;for(const p of f.piedras)if(tapa(p,g)){const d=g.x-p.x;if(d<=-TOCA+.01)b=Math.min(b,p.x-TOCA);else if(d>=TOCA-.01)a=Math.max(a,p.x+TOCA)}if(g.est==='suelo'&&g.x>=119&&corre(REBOTES[0].k))a=Math.max(a,Math.min(g.x+1.2,126));return [a,b]}
   if(g.y<=PL.orilla+.01){
    /* Mikey no se echa al agua sin balsa */
    const agua=g===mikey&&hondo()&&g.est==='suelo'&&!enBalsa(g);
    const a=f.puerta<1?13:5;
    if(g.est==='suelo'&&g.x>=112&&corre(REBOTES[1].k))return [Math.max(113,Math.min(g.x+1.2,120)),153];
    if(agua&&g.x>=112&&!(balsa.suelta&&balsa.x>=X.der-3&&balsa.y<=PL.orilla+2))return [113,153];
    if(agua&&g.x<=40&&!(balsa.suelta&&balsa.x<=X.izq+3&&balsa.y<=PL.orilla+2))return [a,39];
    return [a,153]}
   if(g.y<=PL.lecho+.01)return g===mikey&&hondo()&&enBalsa(g)?[balsa.x-7,balsa.x+7]:[44,109];
   return [g===stef?X.tunel1+4:64,153]};
  f.hueco=g=>g===mikey&&g.y===PL.fondo&&g.x>X.tunel0&&g.x<X.tunel1;
  f.choca=g=>{
   if(g.y===PL.alto&&g.x<90){g.apoya=2;if(f.avisoT<=0)unaVez('saco','De lado no hace daño. Debajo, sí',200)}
   if(g===stef&&g.y===PL.fondo&&g.x<=X.tunel1+5)no('STEF: Por ahí solo cabe Mikey');
   else if(g===mikey&&g.y===PL.orilla&&(g.x===113||g.x===39))no('MIKEY: No sé nadar. Necesito la balsa');
   else if(g.y===PL.orilla&&g.x<=13&&f.puerta<1)no('Cerrado. La cadena baja hasta el agua')};
  f.cerrada=(q,g)=>{if(q.id==='lago')no('MIKEY: ¡Ahí me cubre! No sé nadar')};
  f.usa=g=>{if(enBalsa(g)&&g.y>PL.orilla+2&&balsa.x>=X.der-2&&g.x>=X.der-4){g.est='escalera';g.ref=f.escaleras[2];g.x=X.l3;g.y-=1;return true}return false};

  /* ---------- agua ---------- */
  const alAgua=g=>{
   if(g===stef){g.est='nada';g.ref=null;g.vx*=.5;g.vy=.5;g.y=Math.max(g.y,f.nivel+5);g.x=Math.max(46,Math.min(108,g.x));Sonido.toca('agua');f.salpica.push({x:g.x,y:f.nivel,t:0})}
   else{g.suelta();g.gracia=0;g.muere();Sonido.toca('agua');f.salpica.push({x:g.x,y:f.nivel,t:0});if(balsa.suelta)balsa.vuelve=true;unaVez('cae','¡Mikey no sabe nadar!',200)}};
  f.nada=(g,x,y)=>{g.x=Math.max(46,Math.min(108,x));g.y=Math.max(f.nivel+5,Math.min(PL.lecho-1,y))};
  f.mojado=g=>{if(g.ref?.id!=='lago'||g.y<=f.nivel+9||seco())return false;if(g===mikey&&!hondo())return false;alAgua(g);return true};
  f.saleDelAgua=g=>{if(g.y>f.nivel+7)return;
   const orilla=f.nivel<=LLENO+6, sale=(x,y)=>{g.est='suelo';g.x=x;g.y=y;g.vx=g.vy=0;Sonido.toca('agua')};
   if(orilla&&g.x>=101)sale(115,PL.orilla);else if(orilla&&g.x<=52)sale(37,PL.orilla);
   else if(balsa.suelta&&Math.abs(g.x-balsa.x)<=8)sale(balsa.x,balsa.y);
   else if(g.x>=104){g.est='escalera';g.ref=f.escaleras[2];g.x=X.l3;g.y=f.nivel+6}};

  /* en la balsa, izquierda y derecha reman; en la orilla se baja andando */
  function rema(g,e){
   if(g.est!=='suelo'||!enBalsa(g))return e;
   /* con el lago a medias la balsa no se mueve, pero de ella se puede bajar */
   if(f.nivel>LLENO+14){if(e.x&&g===mikey)no('Falta agua. Arriba: a la escalera');return g===mikey&&(e.saltaP||e.saltoP)?{...e,x:0,xP:false}:e}
   const d=e.x,tope=d<0?balsa.x<=X.izq:balsa.x>=X.der;if(!d&&!(e.saltaP||e.saltoP))return e;
   if(d&&(tope||(g.x-balsa.x)*d<-2))return e;
   if((e.saltaP||e.saltoP))return {...e,x:0,xP:false};
   const n=Math.max(X.izq,Math.min(X.der,balsa.x+d*REMO)),dx=n-balsa.x;balsa.x=n;for(const o of f.goonies)if(o.est==='suelo'&&enBalsa(o))o.x+=dx;
   g.mira=d;g.t++;if(f.t%26===0)Sonido.toca('burbuja');return {...e,x:0,xP:false}}

  /* ---------- medusa ---------- */
  const suave=q=>q<=0?0:q>=1?1:q*q*(3-2*q), entre=(a,b,v)=>Math.max(a,Math.min(b,v));
  /* pican la campana y los tentáculos */
  const pica=g=>{const p=medusa,y=g.y-g.cuerpo/2;return tocan(g,{x:p.x,y:p.y,cuerpo:p.alto-2},p.ancho+2)||p.hilos.some(h=>h.n.some(c=>Math.abs(c.x-g.x)<4&&Math.abs(c.y-y)<g.cuerpo/2+1))};
  function mueveMedusa(){
   const p=medusa,varada=p.est==='lago'&&f.nivel>138;p.k++;
   const presa=p.est==='lago'&&!varada&&f.goonies.find(g=>g.vivo&&(g.est==='nada'||g.y>PL.orilla+2&&g.y<=PL.lecho&&g.x<112));
   /* late: se cierra deprisa y se abre despacio; cada latido la empuja hacia arriba */
   p.fase=(p.fase+1/(presa?62:varada?150:112))%1;p.late=p.fase<.3?suave(p.fase/.3):1-suave((p.fase-.3)/.7);p.sube+=(p.late-p.sube)*.07;
   p.plana+=((varada?1:0)-p.plana)*.03;
   let ancho=11-3.4*p.late*(1-.6*p.plana)+2.2*p.plana,alto=14+5*p.late*(1-.6*p.plana)-3*p.plana,suelo=PL.lecho-1,lados=[42,111],iman=null;
   if(p.est==='lago'){
    const tx=varada?63:presa?entre(56,98,presa.x):75+14*Math.sin(f.t/170);p.vx+=(entre(-.6,.6,(tx-p.x)*.04)-p.vx)*.06;p.x+=p.vx;
    const ty=Math.min(PL.lecho-3,(presa?entre(f.nivel+20,PL.lecho-8,presa.y+4):f.nivel+20)-8*p.sube);p.y+=entre(-.6,.6,(ty-p.y)*.12);
    if(f.nivel>=PL.lecho-4){if(cTapon.de&&!cRio.de)unaVez('agarrado','Se agarra con los tentáculos. ¡Más agua!',230);
     if(cTapon.de&&f.rio>=1){if(++f.arrastre>40){p.est='cae';p.k=0;p.x0=p.x;p.y0=p.y;p.a0=ancho;p.h0=alto;Sonido.toca('remolino');suma('medusa',300)}}else f.arrastre=0}
    else f.arrastre=0}
   /* el remolino chupa primero los tentáculos; luego la campana se estira y se cuela por el desagüe */
   else if(p.est==='cae'){const q=suave(p.k/70),e=suave((p.k-40)/45);iman=X.tapon;suelo=PL.fondo-2;
    p.x=p.x0+(X.tapon-p.x0)*q+Math.sin(p.k/6)*5*(1-q)*Math.min(1,p.k/15);p.y=p.y0+(PL.lecho-1-p.y0)*q;ancho=p.a0+(2.4-p.a0)*e;alto=p.h0+(27-p.h0)*e;p.vx=0;
    if(p.k>72)p.y=PL.lecho-1+(p.k-72)**1.35*.32;
    if(p.y>PL.fondo+24){p.est='charca';p.k=0;p.x=X.tapon-9;p.y=PL.fondo+20;Sonido.toca('ola');di('¡El agua se la lleva! A llenar el lago',260)}}
   /* en la charca flota, más pequeña */
   else{const q=suave(p.k/90),x=32+11*Math.cos(p.k/170);p.vx+=(entre(-.3,.3,(x-p.x)*.03)-p.vx)*.05;p.x+=p.vx;p.y+=(PL.fondo-1-3*p.sube-p.y)*.05;ancho=3+(ancho*.8-3)*q;alto=20+(alto*.72-20)*q;suelo=ALTO-2;lados=[5,58]}
   p.ancho=ancho;p.alto=alto;
   /* tentáculos: cada nudo sigue al anterior con retraso y con su propia onda, así ondean y arrastran inercia */
   for(const h of p.hilos){let a={x:p.x+h.ancla*ancho*.9,y:p.y};const n=h.n.length;
    h.n.forEach((c,i)=>{const u=i/n,x0=c.x,y0=c.y;const abre=Math.abs(h.ancla),g=f.t*.045-i*.6+h.fase;
     let dx=h.ancla*(h.brazo?.3:1.15-.7*p.late*(1-u))+Math.sin(g)*(h.brazo?.45:1.05+.9*u)-p.vx*1.3,dy=h.tramo*(1-(h.brazo?0:.25+.2*abre))+Math.cos(g+abre)*(h.brazo?.2:1.9)*u;
     if(presa){dx+=entre(-1.3,1.3,(presa.x-c.x)*.09)*u;dy+=entre(-2.2,.6,(presa.y-4-c.y)*.08)*u}
     if(iman!==null){dx=dx*.4+(iman-a.x)*.22*Math.min(1,p.k/30);dy+=.8}
     const k=.3-.1*u;c.x+=(a.x+dx-c.x)*k;c.y+=(a.y+dy-c.y)*k;
     const d=Math.hypot((c.x-a.x)*2,c.y-a.y),m=h.tramo*1.7;if(d>m){c.x=a.x+(c.x-a.x)*m/d;c.y=a.y+(c.y-a.y)*m/d}
     if(c.y>suelo){c.y=suelo-(i%4===1?1:0);c.x+=(h.ancla||.2)*.5}
     /* al desagüe se llega arrastrándose por el fondo; solo se baja por el tubo */
     if(iman!==null&&c.y>PL.lecho-1&&c.y<168){if(y0<=PL.lecho-1&&Math.abs(x0-iman)>3){c.y=PL.lecho-1;c.x=x0+entre(-1.8,1.8,iman-x0)}else c.x=entre(iman-3,iman+3,c.x)}
     c.x=entre(x0-3,x0+3,c.x);c.y=entre(y0-5,y0+5,c.y);
     c.x=entre(lados[0],lados[1],c.x);a=c})}}

  const mojaRio=g=>f.chorros.some(h=>{for(let k=h.k0;k<h.k1;k+=3){const c=CAMINO[k];if(c.y>g.y-3)break;if(c.y>g.y-g.cuerpo&&Math.abs(c.x-g.x)<5)return true}return false});
  f.paso=ent=>{
   f.t++;if(f.avisoT>0)f.avisoT--;
   const salir={x:-1,arriba:false,abajo:false,saltaP:false,xP:false};
   f.goonies.forEach((g,i)=>{
    if(g.est==='muere'){if(++g.tm>90)f.pierde=g;return}
    if(g.apoya)g.apoya--;const e=f.fin?salir:rema(g,ent[i]);g.paso(e,f);if(f.fin&&g.x<=6)g.est='fuera'});
   if(f.fin){if(++f.fin>110)f.ganada=true}

   /* cadenas, río y desagüe */
   const tenia=f.rio>0;f.rio=Math.max(0,Math.min(1,f.rio+(cRio.de?.02:-.05)));f.tapon=Math.max(0,Math.min(1,f.tapon+(cTapon.de?.05:-.05)));
   /* la punta y la cola del agua son gotas: avanzan por el camino a su paso natural */
   {const fin=llega(f.nivel);if(cRio.de&&!f.chorros.at(-1)?.abre)f.chorros.push({abre:true,k0:0,k1:0});
    for(const h of f.chorros){if(!cRio.de)h.abre=false;const antes=h.k1;h.k1=Math.min(fin,h.k1+4);if(!h.abre)h.k0+=4;for(const b of REBOTES)if(antes<b.k&&h.k1>=b.k)Sonido.toca('ola')}
    f.chorros=f.chorros.filter(h=>h.abre||h.k0<fin);for(const g of f.goonies)if(g.est==='suelo'&&f.chorros.length){const [a]=f.limites(g);if(a>g.x)g.x=a}}
   if(cRio.de&&!tenia){Sonido.toca('trampilla');unaVez('rio','El río se suelta. El ave se duerme',220)}
   if(cTapon.de&&f.tapon===.05){Sonido.toca('trampilla');unaVez('tapon','MIKEY: ¡Se abre el desagüe!',190)}
   if(f.rio>.4&&f.t%26===0)Sonido.toca('cascada');
   const a=f.nivel,encima=f.goonies.filter(g=>g.est==='suelo'&&enBalsa(g));
   f.nivel=Math.max(LLENO,Math.min(PL.lecho,f.nivel+(f.tapon>=1?BAJA:0)-(f.rio>=1?SUBE:0)));
   if(cTapon.de&&cRio.de&&medusa.est==='charca'&&f.nivel>140&&f.avisoT<=0)unaVez('abierto','No se llena: el desagüe sigue abierto',240);
   if(a>LLENO&&f.nivel===LLENO&&medusa.est==='charca'){suma('lleno',100);unaVez('lleno','¡Lleno otra vez! Stef, al agua',240)}
   /* balsa */
   if(!balsa.suelta){if(f.goonies.some(g=>g.vivo&&Math.abs(g.x-X.nudo)<9&&g.y>PL.lecho-14&&g.y<=PL.lecho)&&medusa.est!=='lago'){balsa.suelta=true;balsa.y=PL.lecho-4;balsa.sube=1;Sonido.toca('ancla');suma('balsa',200);di('¡La balsa queda suelta!',200)}}
   if(balsa.suelta){
    const meta=Math.min(PL.lecho-4,Math.round(f.nivel)-4);if(balsa.sube){balsa.y=Math.max(meta,balsa.y-1);if(balsa.y<=meta){balsa.sube=0;Sonido.toca('ola')}}
    /* Stef la empuja desde el agua; tras una caída, la corriente la devuelve sola */
    if(!balsa.sube&&stef.est==='nada'&&stef.y<f.nivel+12){const d=stef.x-balsa.x;if(Math.abs(d)<12&&Math.sign(stef.vx)===-Math.sign(d)&&Math.abs(stef.vx)>.05){balsa.x=Math.max(X.izq,Math.min(X.der,stef.x-Math.sign(d)*12));balsa.vuelve=false}}
    if(balsa.vuelve&&!encima.length){balsa.x=Math.min(X.der,balsa.x+.3);if(balsa.x>=X.der)balsa.vuelve=false}
    /* en la orilla izquierda no se queda sola: Stef no cabría detrás para empujarla */
    else if(!balsa.sube&&!encima.length&&balsa.x<66&&!(mikey.y===PL.orilla&&mikey.x<44))balsa.x+=.2;
    if(balsa.sube){tabla.y=-99}else{colocaBalsa();for(const g of encima)g.y=balsa.y}}
   /* quién se moja */
   for(const g of f.goonies){if(!g.vivo)continue;
    const enLago=g.x>41&&g.x<112&&g.y>PL.orilla+1&&g.y<=PL.lecho;
    if(g.est==='nada'){if(seco()){g.est='suelo';g.y=PL.lecho;g.vx=g.vy=0}}
    else if(enLago&&!seco()&&g.est==='aire'&&g.y>f.nivel+4&&(g===stef||hondo()))alAgua(g);
    else if(enLago&&g.est==='suelo'&&!enBalsa(g)&&(g===stef?!seco():hondo()))alAgua(g);
    else if(g===mikey&&g.est==='escalera'&&g.ref?.id==='lago'&&hondo()&&g.y>f.nivel+9)alAgua(g)}

   /* rueda del portón */
   if(f.puerta<1&&stef.est==='nada'&&Math.abs(stef.x-X.rueda)<8&&Math.abs(stef.y-131)<9){f.giro++;if(f.giro%10===1)Sonido.toca('timon');f.puerta=Math.min(1,f.giro/RUEDA);
    if(f.puerta===1){suma('rueda',200);Sonido.toca('orden');di('¡Se abre el portón de la izquierda!',240)}else unaVez('rueda','STEF: ¡La rueda gira! Sigo junto a ella',150)}

   mueveMedusa();
   /* sacos: cada uno va a su aire. Espera lo que quiere, avisa temblando, cae de golpe y sube a su ritmo */
   for(const p of f.piedras){const antes=p.y;p.n--;
    if(p.est==='arriba'){if(p.n<=0){p.est='tiembla';p.n=TIEMBLA}}
    else if(p.est==='tiembla'){if(p.n<=0){p.est='cae';p.v=1.4}}
    else if(p.est==='cae'){p.v+=.35;p.y=Math.min(62,p.y+p.v);if(p.y===62){p.est='abajo';p.n=al(6,55);if(f.goonies.some(g=>g.y<=PL.alto))Sonido.toca('golpe')}}
    else if(p.est==='abajo'){if(p.n<=0){p.est='sube';p.v=al(.28,.8)*D/1.3}}
    else{p.y=Math.max(44,p.y-p.v);if(p.y===44){p.est='arriba';p.n=al(45,Math.random()<.25?230:130)}}
    p.tiembla=p.est==='tiembla';p.baja=p.y>antes;
    /* a quien pilla de refilón lo aparta; solo aplasta a quien está debajo */
    for(const g of f.goonies){const d=g.x-p.x;if(!g.vivo||g.y>PL.alto+.01||Math.abs(d)>=TOCA||!tapa(p,g))continue;
     if(g.est==='aire'&&!p.baja&&g.vy<0&&p.y<47){g.vy=0;g.y=p.y+g.alto;continue}
     if(p.baja&&Math.abs(d)<=DEBAJO&&g.gracia<=0){g.suelta();g.muere();continue}
     const m=p.x+(d<0?-TOCA:TOCA);g.x+=Math.max(-2,Math.min(2,m-g.x))}}
   /* cántaros: se vuelcan por turno */
   for(const c of f.cantaros){const q=(f.t/CANTARO+c.k)%1;c.vuelca=q>.58&&q<.72?(q-.58)/.14:q>=.72&&q<.94?1:0;c.cae=q>=.72&&q<.98?Math.min(1,(q-.72)/.05):0;c.corta=q>=.94&&q<.98?(q-.94)/.04:0;if(q>=.72&&q<.72+1/CANTARO&&balsa.suelta)Sonido.toca('agua')}
   for(const g of f.gotas){const q=(f.t/GOTA+g.k)%1;g.asoma=q<.3?q/.3:0;g.cae=q>=.3;const n=(q-.3)*GOTA;g.y=g.cae?g.y0+.06*n*n:g.y0;if(g.cae&&g.y>g.y1){g.y=999;g.cae=false}}
   /* ave: con el río rugiendo, duerme */
   {const v=f.ave;v.duerme=f.rio>.4;if(!v.vuela){v.alerta=v.t>v.espera-AVISO;if(v.duerme)v.t=Math.min(v.t,v.espera-AVISO-1);else v.t++;if(v.t>v.espera-AVISO+1&&v.t<=v.espera-AVISO+2)Sonido.toca('ave');
     if(v.t>=v.espera){Object.assign(v,{vuela:true,t:0,dir:1,vx:.3,meta:al(.7,1.3),alto:0,sube:0,cambio:al(40,90),queda:al(150,430)})}}
    else{v.t++;v.queda--;const cerca=d=>f.goonies.some(g=>g.vivo&&g.y>PL.alto&&g.y<=PL.lecho&&Math.abs(g.x-v.x)<d);
     /* cambia de idea cuando quiere: da la vuelta, acelera o se remonta. Nunca encima de alguien, que no podría verlo venir */
     if(--v.cambio<=0){if(cerca(34))v.cambio=8;else{const vuelta=Math.random()<.4?-1:1;v.meta=Math.sign(v.meta)*vuelta*al(.65,1.35);v.sube=Math.random()<.35?1:0;v.cambio=al(35,100);if(vuelta<0||Math.random()<.3)Sonido.toca('ave')}}
     if(v.x>122)v.meta=-Math.abs(v.meta);else if(v.x<56&&v.queda>0&&v.t>60&&!cerca(24))v.meta=Math.abs(v.meta);if(v.queda<=0&&!cerca(24)){v.meta=-1.15;v.sube=0}
     v.vx+=(v.meta*D/1.1-v.vx)*.08;v.x+=v.vx*.95;v.dir=v.vx<0?-1:1;v.alto+=(v.sube-v.alto)*.07;
     /* sobre la orilla del nido vuela alto: allí ya se está a salvo */
     const baja=Math.min(1,Math.max(0,(v.x-41)/14));v.y=82+baja*(24-20*v.alto)+Math.sin(v.t/9)*baja*(1+v.alto);
     if(v.t>30&&v.x<=X.nido){v.x=X.nido;v.y=82;v.vuela=false;v.t=0;v.dir=1;v.espera=al(.5,1.45)*AVE}}}
   /* anguila: solo con el lago lleno y sin medusa */
   {const a=f.anguila;if(medusa.est!=='charca'||f.nivel>LLENO+12){a.fuera=false;a.t=0;a.alerta=false;a.x=44}else if(!a.fuera){a.t++;a.alerta=a.t>ANGUILA-AVISO;if(a.t>=ANGUILA){a.fuera=true;a.t=0;a.dir=1;a.x=44}}
    else{a.t++;a.x+=a.dir*.8*D/1.1;a.y=143+Math.sin(a.t/11)*2;if(a.x>106)a.dir=-1;if(a.dir<0&&a.x<=43){a.fuera=false;a.t=0;a.x=44}}}
   for(const s of f.salpica)s.t++;f.salpica=f.salpica.filter(s=>s.t<24);

   /* sitio donde se reaparece: lo ya cruzado no se repite */
   for(const g of f.goonies){if(g.est!=='suelo')continue;if(g.y===PL.alto&&g.x>=120&&g.x0<100){g.x0=128;g.y0=PL.alto}if(g.y===PL.orilla&&g.x>=114&&g.y0!==PL.orilla){g.x0=143;g.y0=PL.orilla}}
   /* botella con la página */
   if(!f.pagina&&f.goonies.some(g=>g.vivo&&Math.abs(g.x-X.botella)<7&&g.y>PL.lecho-12&&g.y<=PL.lecho)&&medusa.est!=='lago'){f.pagina=true;puntos(500);Sonido.toca('pagina');f.leePagina=true}

   /* pistas */
   if(mikey.y===PL.fondo&&Math.abs(mikey.x-X.desague)<10&&mikey.est==='suelo'&&f.avisoT<=0)unaVez('salta','MIKEY: Si salto, me cuelgo de la cadena',200);
   if(mikey.est==='cuelga'&&mikey.ref===cRio&&medusa.est==='lago'&&f.avisoT<=0)unaVez('cambio','STEF: Yo aguanto esta. Tú, al túnel',230);
   if(stef.y===PL.alto&&Math.abs(stef.x-X.rio)<10&&stef.est==='suelo'&&f.avisoT<=0)unaVez('salta2','STEF: Con mi peso, esa cadena baja',200);
   if(stef.est==='nada'&&balsa.suelta&&!balsa.sube&&balsa.x<X.der-4&&mikey.x>111&&f.avisoT<=0)unaVez('empuja','STEF: Empujo la balsa hacia Mikey',200);
   if(f.goonies.some(g=>g.est==='suelo'&&enBalsa(g))&&f.avisoT<=0)unaVez('rema','Se rema con izquierda y derecha',200);

   /* salida: los dos juntos */
   if(f.puerta===1&&!f.fin){const en=f.goonies.filter(g=>g.vivo&&g.y===PL.orilla&&g.est==='suelo'&&g.x<=17);
    if(en.length===1&&f.avisoT<=0)unaVez('uno','Falta uno: los dos juntos o ninguno',220);
    if(en.length===2){f.fin=1;suma('juntos',200);di('¡Al otro lado del bosque!',170);return}}
   if(f.fin)return;

   /* peligros */
   for(const g of f.goonies){if(!g.vivo)continue;
    const nada=g.est==='nada';
    if(!nada&&g.est!=='escalera'&&f.cantaros.some(c=>c.cae>=1&&!c.corta&&g.y>PL.orilla-20&&g.y<=f.nivel+2&&Math.abs(g.x-c.x)<5)&&g.x>42&&g.x<112){if(g===stef){alAgua(g);continue}else if(g.gracia<=0){alAgua(g);di('¡El cántaro tira a Mikey al agua!',200);continue}}
    if(g.gracia>0)continue;
    const mal=!nada&&g.est!=='cuelga'&&g.est!=='suelo'&&g.y<f.nivel+2&&mojaRio(g)||
     f.gotas.some(d=>d.cae&&tocan(g,d,4))||
     f.ave.vuela&&f.ave.x>42&&g.y>PL.alto&&g.y<=PL.orilla+4&&tocan(g,f.ave,5)||
     medusa.est==='lago'&&g.y>f.nivel-6&&g.y>PL.orilla&&g.y<=PL.lecho&&pica(g)||
     f.anguila.fuera&&nada&&tocan(g,f.anguila,8);
    if(mal){const enB=enBalsa(g);g.suelta();g.muere();if(enB)balsa.vuelve=true}}
  };
  f.pinta=()=>pinta(f);
  return f;
 }

 /* ---------- dibujo ---------- */
 let fondo,masa;
 function pintaFondo(){
  masa=K.roca([
   [3,112,18,PL.alto,{techo:9,izq:5,der:0,pico:15,arco:14,limpio:[[34,86]]}],[103,122,16,PL.orilla,{techo:0,izq:4,der:4}],[117,157,20,PL.alto,{techo:9,izq:0,der:5,pico:13,arco:12,limpio:[[130,146]]}],
   [40,113,70,122,{techo:7,izq:3,der:0,pico:10,limpio:[[53,63],[70,80],[87,97]]}],[39,112,110,PL.lecho,{techo:0,izq:5,der:1}],[11,46,67,PL.orilla,{techo:3,izq:1,der:0,arco:6}],[3,14,81,PL.orilla,{techo:0,izq:0,der:0}],[108,157,70,PL.orilla,{techo:9,izq:0,der:5,pico:12,arco:14,limpio:[[121,127]]}],
   [128,139,PL.orilla,166,{techo:0,izq:2,der:2}],[114,157,158,PL.fondo,{techo:7,izq:2,der:5,arco:8,limpio:[[118,138]]}],[94,117,176,PL.fondo,{techo:2,izq:0,der:0}],
   [3,97,158,PL.fondo,{techo:6,izq:4,der:2,pico:7,arco:9,limpio:[[46,58],[72,88]]}],[X.tapon-3,X.tapon+3,PL.lecho-1,165,{techo:0,izq:0,der:0}],[4,59,PL.fondo-2,ALTO,{techo:0,izq:0,der:0,suelo:4}],
   [145,154,PL.alto,76,{techo:0,izq:0,der:0}]],3);
  K.pinta(masa,2);
  /* columnas y raíces del fondo */
  for(const [x,a,b,w,s] of[[20,30,62,6,1],[96,32,62,5,2],[42,72,108,3,3],[143,78,108,5,4],[126,30,62,4,5],[146,166,186,5,6],[92,164,186,3,7],[70,162,186,4,8],[69,76,108,3,11]])K.columna(masa,x,a,b,w,s);
  for(let i=0;i<9;i++){const x=[12,30,51,70,88,128,146,152,118][i],n=6+K.azar(i+4)*12|0;let y=i<8?25:73,X0=x;for(let k=0;k<n;k++){X0+=K.azar(k+i*9)<.3?1:K.azar(k+i*5)<.3?-1:0;if(!masa[(y+k)*ANCHO+X0])P.p(X0,y+k,R)}}
  /* lecho y paredes del lago */
  K.suelo(4,106,PL.alto,1,3);K.suelo(119,156,PL.alto,2,1);K.suelo(4,40,PL.orilla,3,1);K.suelo(112,156,PL.orilla,4,1);K.suelo(60,96,PL.fondo,5,1);K.suelo(113,156,PL.fondo,6,1);
  for(let x=42;x<112;x++)if(Math.abs(x-X.tapon)>3&&K.azar(x*3)<.35)P.p(x,PL.lecho,N);
  /* boca del túnel */
  for(const x of[95,115])for(let y=176;y<PL.fondo;y+=2)P.p(x,y,B);
  K.escalera(X.l1,PL.alto-3,PL.orilla);K.escalera(X.l2,PL.orilla-3,PL.fondo);
  /* la cadena de la rueda va por dentro de la roca, bajo la orilla, hasta el portón */
  P.rect(6,117,36,3,N);P.rect(6,PL.orilla,3,12,N);P.rect(40,117,3,12,N);for(let x=8;x<42;x+=2)P.p(x,118,B);for(let y=PL.orilla+1;y<118;y+=2)P.p(7,y,B);for(let y=120;y<128;y+=2)P.p(41,y,B);
  /* las dos piedras donde rebota la cascada */
  for(let i=0;i<9;i++){const h=5-(i<3?3-i:0);P.rect(116+i,61+(i<2?1:0),1,h,R);if(i%3!==1)P.p(116+i,61+(i<2?1:0),B)}
  for(let i=0;i<6;i++)P.p(112+i,PL.orilla,i%2?B:R);
  /* repisa de roca con el nido */
  for(let x=11;x<37;x++){const h=6-((x-11)*.17|0)+K.perfil(x,9,2);P.rect(x,92,1,Math.max(2,h),R);if(K.azar(x*7)<.3)P.p(x,92,B)}
  fondo=P.campo.slice()}

 /* saco de lona: nudo blanco, pliegue azul y brillos a los lados */
 const SACO=['...BBB..','..BBRBB.','..RVRR..','.RRVRRR.','.RRVRRBR','.RRVRRRR','RBRVRRBR','RRRVRRBR','RRRVRRRR','RNRVVRRR','RBRVVRRB','RBRVVRRB','RBRVVRRB','RNRVVRRB','RRRVVRRR','RRRVVRRR','RRRVVRRR','RRRVVVRR','RRVVVVRV','.RVVVVVR','.RRVVRR.'];
 const CANTARO_D=['RRRRRRRRR','.BBBBBBB.','.RRBRBRR.','.RRRBRRR.','..RRRRR..'], VOLCADO=['..RR.....','.RRRR....','RRRRBR...','RRRBRBB..','.RRRRRBB.','..RRRRB..','...RRR...'];
 /* gaviota: despierta, dormida con el pico en el pecho y en vuelo */
 const AVE_Q=['......BBBB...','.....BBBBBB..','.....BBBBBB..','.....BBBNBRR.','.....BBBNBRRR','.....BBBBBRRR','.....BBBBB.RR','......BBBB...','......BBBB...','V...BBBBBBB..','VVVVVVBBBBB..','VVVVVVVBBBBB.','.VVVVVVVBBBB.','NNVVVVVVBBBB.','..BVVVVBBBBB.','...BBBBBBBB..','...BBBBBBB...'],
  AVE_D=['.............','.............','.............','.............','.............','.............','.......BBBB..','......BBBBBB.','......BBBBBB.','V....BBNNNBB.','VVVVVVBBBBRR.','VVVVVVVBBBRR.','.VVVVVVVBBRR.','NNVVVVVVBBBR.','..BVVVVBBBBB.','...BBBBBBBB..','...BBBBBBB...'],
  VUELO=[['.....BB............','.....BBB...........','.....VBBB..........','.....VVBBB.........','......VVBBB..BBB...','......VVBBB.BBBBB..','BB.....VBBBBBBBNBRR','BBBBBBBBBBBBBBBBBRR','..BBBBBBBBBBBBBB...','....BBBBBBBBBB.....','......RR...........','...................','...................','...................'],
   ['...................','...................','...................','...................','.............BBB...','............BBBBB..','BB.VVBBBBBBBBBBNBRR','BBBVVVBBBBBBBBBBBRR','..BBBVVVBBBBBBBB...','....BBBBBBBBBB.....','......RR...........','...................','...................','...................'],
   ['...................','...................','...................','...................','.............BBB...','............BBBBB..','BB.....BBBBBBBBNBRR','BBBBBBBBBBBBBBBBBRR','..BBBBVBBBBBBBBB...','....BVVBBBBBBB.....','.....VVBBB.........','....VVBBB..........','....VBBB...........','....BBB............']];
 const NIDO=['B...............B','RR.B.........B.RR','RRRRBRRNRRRBRRRNR','.RNRRRBRRRNRRBRR.','.RRRBRRRNRRRRRRR.','..RRRRNRRRBRRNR..','...RNRRRBRRRRR...','....RRRRRRNRR....'];
 const PEZ=[['BB.......B..','.BBB...BBBN.','...BBBBB.BBB'],['...BBBBB....','.BBB...BBBN.','BB......BBBB']];
 /* medusa: campana translúcida (trama), borde festoneado, rubí que brilla al latir y tentáculos con franjas */
 const GEMA=['.RRR.','RBBRR','RRRRR','RRRRR','.RRR.','.RRR.','..R..'];
 function dibujaMedusa(p,t){
  const hasta=p.est==='cae'?PL.fondo-2:ALTO,pon=(x,y,c)=>{if(y<hasta)P.p(Math.round(x),Math.round(y),c)};
  const recorre=(h,q)=>{let a={x:p.x+h.ancla*p.ancho*.9,y:p.y-1},s=0;h.n.forEach((c,i)=>{const n=Math.max(1,Math.ceil(Math.max(Math.abs(c.x-a.x),Math.abs(c.y-a.y))));for(let k=0;k<n;k++)q(a.x+(c.x-a.x)*k/n,a.y+(c.y-a.y)*k/n,s++,(i+k/n)/h.n.length);a=c})};
  /* hilos: gruesos al nacer y finos en la punta, con franjas rojas; brazos: velo de trama que se riza */
  for(const h of p.hilos)recorre(h,(x,y,s,u)=>{if(h.brazo){const o=Math.sin(s*.7-t/9+h.fase);for(let d=-1;d<=1;d++)if((Math.round(x+o)+d+Math.round(y))%2)pon(x+o+d,y,B)}
   else{const c=s%10<2&&u>.12?R:B;pon(x,y,c);if(u<.6)pon(x+(h.ancla<0?1:-1),y,c)}});
  const H=Math.round(p.alto),filas=[],y0=Math.round(p.y)-H,ladea=p.est==='cae'?0:p.vx*7;
  for(let j=0;j<H;j++){const u=1-(j+.5)/H,w=p.ancho*Math.sqrt(1-u*u)*(1+(.1-.28*p.late)*(1-u)**3),c=p.x+ladea*u;filas.push([Math.round(c-w),Math.round(c+w),c,w,u])}
  filas.forEach(([a,b],j)=>{for(let x=a-1;x<=b+1;x++){pon(x,y0+j,N);if(j<1)pon(x,y0-1,N)}});
  filas.forEach(([a,b,c,w,u],j)=>{for(let x=a;x<=b;x++){const e=(x-c)/Math.max(1,w),borde=x===a||x===b||j<2,brillo=e>-.72&&e<-.42&&u>.3&&u<.85,nervio=u<.3&&(x-a)%4===1;
   pon(x,y0+j,borde||brillo||nervio||(x+j+y0)%2===0?B:p.est==='lago'||p.est==='charca'?V:N)}});
  /* borde festoneado, con una onda que lo recorre */
  {const [a,b]=filas[H-1];for(let x=a;x<=b;x++){const o=Math.sin((x-a)*1.25+t/12)>0?2:1;for(let k=0;k<o;k++)pon(x,y0+H+k,B)}}
  /* rubí tallado: mesa ancha y punta abajo; destella con el latido */
  if(p.ancho>5.5){const cx=Math.round(p.x+ladea*.5)-2,cy=Math.round(p.y-H*.5)-3,hay=(i,j)=>GEMA[j]?.[i]&&GEMA[j][i]!=='.';
   for(let j=-1;j<8;j++)for(let i=-1;i<6;i++)if(!hay(i,j)&&(hay(i-1,j)||hay(i+1,j)||hay(i,j-1)||hay(i,j+1)))pon(cx+i,cy+j,p.est==='cae'?N:V);
   GEMA.forEach((l,j)=>[...l].forEach((v,i)=>{if(v!=='.')pon(cx+i,cy+j,v==='B'?B:R)}));
   if(p.late>.55)for(const [i,j] of[[2,-3],[-3,2],[7,2]])pon(cx+i,cy+j,B)}}
 /* el río: una lámina que se estrecha al acelerar y se abre en cada rebote; las ondas y las vetas viajan con el agua */
 function pintaRio(h,t,niv){
  const k0=h.k0,k1=Math.min(h.k1,CAMINO.length-1),suelto=k1<llega(niv)-2;
  const ancho=k=>{const c=CAMINO[k],onda=k-t*4;let w=3.7-.9*Math.min(1,c.v/3)+1.5*Math.exp(-c.d/34)+.5*Math.sin(onda*.045)+.3*Math.sin(onda*.017+2);w*=1-.35*c.llano;
   if(!h.abre)w*=Math.sqrt(Math.min(1,(k-k0+2)/40));if(suelto)w*=Math.sqrt(Math.min(1,(k1-k+3)/26));return w};
  for(let k=k0;k<=k1;k++){const c=CAMINO[k];if(c.y>niv+1)break;const w=ancho(k),a=1+Math.round(3.4*c.llano);P.rect(Math.round(c.x-w),Math.round(c.y)-(a>>1),Math.max(1,Math.round(2*w)),a,V)}
  /* vetas blancas: cada una nace en la presa y baja sin saltos, más larga cuanto más corre */
  const L=llega(niv)+30;for(let i=0;i<13;i++){const q=(t*4+i*L/13+K.azar(i)*20)%L|0,u=((i*5%13)/12*2-1)*.72;for(let k=q;k>q-9&&k>k0+6;k--)if(k<k1-4&&k>=0){const c=CAMINO[k];if(c.y<niv)P.p(Math.round(c.x+u*ancho(k)),Math.round(c.y),B)}}
  /* cada rebote: espuma en la piedra y gotas que saltan, casi todas hacia donde va el agua */
  for(const b of REBOTES){if(k1<b.k||k0>b.k+30)continue;
   for(let i=-5;i<=5;i++)if(Math.sin(i*2.3+t*.35)+Math.sin(i*1.1-t*.22)>.25)P.p(b.x+i,b.y+2,B);
   for(let i=0;i<11;i++){const T=26+i%4*3,z=t+i*7.7,c=Math.floor(z/T),q=z%T,r=K.azar(i*13+c*3),vx=-.55+r*.8,vy=.55+K.azar(i*7+c*5)*.75,x=b.x+vx*q,y=b.y-vy*q+.036*q*q;if(y<b.y+9)P.p(x,y,i%3?B:V)}}
  if(!suelto)K.espuma(Math.round(cauce(niv)),niv,t,9);
  else{const c=CAMINO[k1];for(let i=0;i<5;i++)P.p(c.x-3+i*1.6,c.y+Math.sin(t/3+i*2)*2,i%2?B:V)}}
 function pinta(f){
  if(!fondo)pintaFondo();
  const t=f.t,niv=Math.round(f.nivel);P.campo.set(fondo);P.letra.fill(0);
  /* portón de la izquierda */
  {const h=Math.round(24*(1-f.puerta));P.rect(4,PL.orilla-24,6,24,N);if(f.puerta>.1)for(let i=0;i<5;i++)P.p(4+i,PL.orilla-3-i*4,R);P.rect(4,PL.orilla-24,6,h,V);for(let y=0;y<h;y+=6)P.rect(4,PL.orilla-24+y,6,1,B);if(h){P.rect(9,PL.orilla-24,1,h,B);P.rect(6,PL.orilla-24,1,h,N)}P.rect(3,PL.orilla-26,8,2,B)}
  /* presa del río */
  {const a=Math.round(f.rio*7);P.rect(116,16,13,9,N);if(f.rio<1){P.rect(117,17-a,11,8,B);for(let x=118;x<128;x+=2)P.rect(x,18-a,1,6,V)}P.rect(115,16,1,9,R);P.rect(129,16,1,9,R);P.rect(116,14,13,2,R);
   /* cerrada, gotea: la gota enseña por dónde irá el agua */
   if(!f.chorros.length){const k=t*3%(llega(niv)+90),c=CAMINO[k];if(c&&c.y>25&&c.y<niv)P.rect(c.x,c.y-2,1,3,V)}}
  /* lago */
  if(niv<PL.lecho)K.agua(38,113,niv,PL.lecho,t,masa);
  /* desagüe */
  if(f.tapon<.5)P.rect(X.tapon-3,PL.lecho,7,2,B);else{P.rect(X.tapon-4,PL.lecho,1,5,B);P.rect(X.tapon+4,PL.lecho,1,5,B);if(niv<PL.lecho||f.rio>.5){if(niv>=PL.lecho-2)for(let x=X.tapon;x<cauce(PL.lecho);x++){const a=Math.sin(x/4+t/6)>.3?1:0;P.rect(x,PL.lecho-2-a,1,2+a,V);if((x+(t>>1))%13===0)P.p(x,PL.lecho-2,B)}K.chorro(y=>X.tapon+.6*Math.sin((y-t)/8),2,PL.lecho-2,PL.fondo-2,t,3)}}
  /* charca de abajo */
  K.agua(4,59,PL.fondo-3,ALTO,t,masa);if(f.tapon>=.5&&(niv<PL.lecho||f.rio>.5))K.espuma(X.tapon,PL.fondo-3,t,7);
  for(const h of f.chorros)pintaRio(h,t,niv);
  dibujaMedusa(f.medusa,t);
  /* escalera del lago, sobre el agua */
  {P.rect(X.l3-3,PL.orilla-2,1,PL.lecho-PL.orilla+2,B);P.rect(X.l3+3,PL.orilla-2,1,PL.lecho-PL.orilla+2,B);for(let y=PL.lecho-5;y>PL.orilla;y-=7)P.rect(X.l3-2,y,5,1,B)}
  /* rueda del portón */
  {const a=f.giro*.12,x=X.rueda,y=127;P.disco(x,y,4,7,N);P.disco(x,y,3,6,B);P.disco(x,y,2,4,f.puerta<1?R:V);for(let i=0;i<4;i++)P.p(x+Math.round(Math.cos(a+i*1.57)*2),y+Math.round(Math.sin(a+i*1.57)*4),B);P.p(x,y,B);if(f.nivel===LLENO&&f.medusa.est==='charca'&&f.puerta<1&&t%40<20)P.linea(x+6,y-6,x+8,y-9,B)}
  /* botella */
  if(!f.pagina){const x=X.botella,y=PL.lecho;P.rect(x-3,y-4,7,4,N);P.rect(x-3,y-3,5,3,B);P.rect(x+2,y-2,2,1,B);P.rect(x-2,y-2,3,1,R);if(t%60<14)P.p(x-1,y-6,B)}
  /* argolla y balsa */
  P.rect(X.nudo-1,PL.lecho-2,3,2,B);
  {const b=f.balsa,x=Math.round(b.x),y=b.suelta?b.y:PL.lecho-11+(t%80<40?0:1);if(!b.suelta)K.cadena(X.nudo,y+4,PL.lecho-1);P.rect(x-9,y-1,19,6,N);for(let i=0;i<3;i++){P.rect(x-8+i*6,y,5,4,R);P.rect(x-8+i*6,y,5,1,B);P.p(x-7+i*6,y+2,N);P.p(x-5+i*6,y+3,N)}P.rect(x-8,y+2,17,1,N)}
  /* cántaros bajo el corredor */
  for(const c of f.cantaros){const v=c.vuelca>.5;K.cadena(c.x,70,80);if(v)P.conBorde(VOLCADO,c.x-5,79,false);else P.conBorde(CANTARO_D,c.x-4,80+(c.vuelca>0&&t%6<3?1:0),false);
   if(c.cae>0){K.chorro(y=>c.x+.5*Math.sin(y/7+c.k*9),1,86+(niv-86)*c.corta**1.5,86+(niv+1-86)*c.cae**1.5,t+c.k*90,2,c.corta>0,c.cae<1);if(c.cae===1)K.espuma(c.x,niv,t+c.k*40,5)}}
  /* sacos que aplastan */
  for(const p of f.piedras){const y=Math.round(p.y),dx=p.tiembla&&t%4<2?1:0;K.cadena(p.x,18+y%2,y-20);P.conBorde(SACO,p.x-4+dx,y-20,false);if(p.y>61)for(let i=0;i<4;i++)P.p(p.x+[-7,-6,6,7][i],y-1-(t*.4+i*2)%4,B)}
  /* cadenas para colgarse */
  K.trapecio(X.rio,26,PL.alto-27,Math.round(f.rio*2));K.trapecio(X.desague,162,PL.fondo-26,Math.round(f.tapon*2));
  /* gotas */
  for(const g of f.gotas){if(g.cae&&g.y<900)P.rect(g.x,g.y-3,1,4,B);else if(g.asoma)P.rect(g.x,g.y0,1,1+g.asoma*3|0,B)}
  {const a=f.anguila;if(a.fuera)P.conBorde(PEZ[(t>>3)%2],Math.round(a.x)-6,Math.round(a.y)-5,a.dir<0);else{P.disco(43,142,2,4,N);if(a.alerta&&t%10<6)P.p(43,141,B)}}
  /* gaviota y nido: al salir se ven los huevos */
  {const a=f.ave,x=X.nido,y=92;if(a.vuela){for(const e of[-3,2]){P.rect(x+e-1,y-12,3,7,N);P.rect(x+e-1,y-11,3,5,B);P.p(x+e,y-12,B)}}
   else P.conBorde(a.duerme?AVE_D:AVE_Q,x-6,y-22+(a.duerme&&t%90<45?1:0),false);
   P.conBorde(NIDO,x-8,y-8,false);
   if(a.vuela)P.conBorde(VUELO[[0,1,2,1][(t>>3)%4]],Math.round(a.x)-9,Math.round(a.y)-10,a.dir<0);
   else if(a.duerme){for(let i=0;i<2;i++){const k=(t/60+i*.5)%1;Letra.escribe('z',Math.round((x+9+k*4)*2),Math.round(82-k*14),B)}}
   else if(a.alerta&&t%12<8){P.rect(x+10,72,1,6,B);P.p(x+10,80,B)}}
  for(const g of f.goonies)g.pinta();
  /* si pasa un minuto y la medusa sigue ahí, flechas sobre las dos cadenas; luego, sobre lo que falta */
  if(t>3600&&!f.fin){const l=[];if(f.medusa.est==='lago'){if(!f.cTapon.de)l.push([X.desague,170]);if(!f.cRio.de)l.push([X.rio,44])}
   else if(f.medusa.est==='charca'&&f.nivel===LLENO){if(!f.balsa.suelta)l.push([X.nudo,138]);else if(f.puerta<1)l.push([X.rueda+9,120])}
   if(t%24<15)for(const [x,y0] of l){const y=y0+(t%24>>3);P.rect(x-2,y-5,5,9,N);P.rect(x-1,y-5,3,5,B);for(let i=0;i<4;i++)P.rect(x-3+i,y+i,7-2*i,1,B)}}
  for(const s of f.salpica)for(let i=0;i<6;i++)P.p(s.x+(i-2.5)*s.t*.4,s.y-Math.sin(s.t/24*Math.PI)*(5+i%3*3),i%2?B:V);
 }
 return {crea,nombre:'EL BOSQUE SIN ECO',numero:5,paleta:K.PALETA_85,verso:['Una luz que late','guarda este lugar:','que se abra el fondo','y ruja el caudal.'],
  pareja:[['mikey','MIKEY','Cabe por el túnel. No nada'],['stef','STEF','Nada, empuja y gira la rueda']],
  diario:'En la botella, letra de Inés: «La medusa se tragó un rubí de Willy: por eso brilla. No es mala: guarda mi puerta. Que se la lleve el agua, nunca la espada. Sabrá volver».',PL,X,D,LLENO,CAMINO,REBOTES,llega,CANTARO,AVE,GOTA,ANGUILA,cauce};
})();
