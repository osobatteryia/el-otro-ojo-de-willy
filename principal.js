/* Hilo principal: pantallas, marcador, guardado y bucle a 60 pasos por segundo. */
'use strict';
const Juego=(()=>{
 const $=i=>document.getElementById(i), FASES=[Fase1,Fase2,Fase3,Fase4,Fase5,Fase6,Fase7,Fase8], SIGUIENTE=['EPISODIO 2','LA MINA DEL FARERO'];
 const tactil=matchMedia('(pointer:coarse)').matches||'ontouchstart' in window&&!matchMedia('(hover:hover)').matches;
 let dato={record:0,vistaIntro:false,superadas:null,paginas:[]};try{dato={...dato,...JSON.parse(localStorage.getItem('goonies-ojo')||'{}')}}catch(e){}
 /* quien superó la fase 1 antes de que se guardara el avance tiene al menos 2000 puntos de récord (2500 con la página) */
 if(!dato.superadas){let n=dato.hechas||0;if(!n&&dato.record>=2000){n=1;if(dato.record>=2500)dato.paginas=[1]}dato.superadas=[1,2].slice(0,n)}
 delete dato.hechas;
 const guarda=()=>{try{localStorage.setItem('goonies-ojo',JSON.stringify(dato))}catch(e){}};
 const j={est:'titulo',t:0,n:0,dos:false,puntos:0,vidas:5,activo:0,fase:null,indice:0,pausa:false,vin:null,tras:'ficha',sel:0};
 /* todas las fases están abiertas siempre; el menú propone la primera sin superar */
 const elige=()=>{const i=FASES.findIndex(f=>!dato.superadas.includes(f.numero));j.sel=i<0?FASES.length-1:i;a('elige')};
 const a=(est,n=0)=>{j.est=est;j.t=0;j.n=n;Mandos.saca('accion');Mandos.saca('cambia');Sonido.pon(est==='juego');Sonido.prisa(1);Sonido.tenue(false);document.body.dataset.est=est};
 const suma=n=>{j.puntos+=n;if(j.puntos>dato.record){dato.record=j.puntos;guarda()}};
 const cuenta=(vin,tras)=>{j.vin=vin;j.tras=tras;a('historia')};
 function empieza(dos){Sonido.inicia();j.dos=dos;elige()}
 function desde(i){j.puntos=0;j.vidas=5;j.indice=i;cuenta(Historia.ANTES[i],'ficha')}
 function entra(){j.fase=FASES[j.indice].crea(suma);j.activo=0;j.indica=100;Sonido.pieza(j.indice);a('juego')}
 const def=()=>FASES[j.indice];
 function paso(){
  if(j.pausa)return;j.t++;
  const ent=Mandos.lee(j.dos),ac=Mandos.saca('accion');
  if(j.est==='elige'){const m=ent[0].x?ent[0].x*4:(ent[0].abajo?1:0)-(ent[0].arriba?1:0),n=FASES.length;if(m&&m!==j.antes&&(Math.abs(m)<4||j.sel+m>=0&&j.sel>>2!==n-1>>2||m<0&&j.sel>3)){j.sel=Math.abs(m)<4?(j.sel+m+n)%n:Math.min(n-1,j.sel+m);Sonido.toca('cambia')}j.antes=m}
  if(j.est!=='juego'){if(ac&&j.t>12)avanza();return}
  const f=j.fase,cam=Mandos.saca('cambia'),nada={x:0,arriba:false,abajo:false,saltaP:false,xP:false};
  if(!j.dos&&cam){const o=1-j.activo;if(f.goonies[o].est!=='fuera'&&j.activo!==o){j.activo=o;j.indica=100;Sonido.toca('cambia')}}
  if(j.indica>0)j.indica--;
  const e=j.dos?ent:[nada,nada];if(!j.dos)e[j.activo]=ent[0];
  f.solo=j.dos?-1:j.activo;f.paso(e);Sonido.prisa(f.palomitas>0?1.3:1);
  if(f.sale){if(!j.dos&&f.goonies[1-j.activo].est!=='fuera'){j.activo=1-j.activo;j.indica=100}f.sale=null}
  if(f.pierde){const g=f.pierde;f.pierde=null;if(--j.vidas<=0){a('fin');return}g.reaparece()}
  if(f.leePagina){f.leePagina=false;if(!dato.paginas.includes(def().numero)){dato.paginas.push(def().numero);guarda()}j.est='diario';j.t=0;Sonido.pon(false);document.body.dataset.est='diario';return}
  if(f.ganada){if(!dato.superadas.includes(def().numero))dato.superadas.push(def().numero);suma(1000);j.vidas+=def().vidas||0;if(j.indice===FASES.length-1)suma(5000*j.vidas);guarda();Sonido.toca('gana');a('ganada')}
 }
 function avanza(){
  switch(j.est){
  case 'titulo':empieza(false);break;
  case 'elige':desde(j.sel);break;
  case 'historia':if(j.t<Historia.letras(j.vin[j.n])){j.t=1000;Mandos.saca('accion')}else if(j.n<j.vin.length-1)a('historia',j.n+1);else{dato.vistaIntro=true;guarda();a(j.tras)}break;
  case 'ficha':entra();break;
  case 'diario':j.est='juego';document.body.dataset.est='juego';Sonido.pon(true);Mandos.saca('cambia');break;
  case 'ganada':if(j.indice+1<FASES.length){j.indice++;cuenta(Historia.ANTES[j.indice],'ficha')}else cuenta(Historia.CIERRE,'continua');break;
  case 'continua':a('titulo');break;
  case 'fin':j.puntos=0;j.vidas=5;a('ficha');break}
 }
 function pinta(){
  Pantalla.paleta(j.est==='titulo'||j.est==='elige'?undefined:def().paleta);
  const t=j.t,H=Historia,tinta=def().paleta?V:B,num=(n,k=6)=>String(n).padStart(k,'0');
  switch(j.est){
  case 'titulo':H.titulo(t,undefined,tactil,dato.record);break;
  case 'elige':H.elige(FASES,dato.superadas,j.sel,t,tactil);break;
  case 'historia':H.vineta(j.vin[j.n],t,'>>');break;
  case 'ficha':H.ficha(def(),t,tactil,j.dos);break;
  case 'diario':H.pagina(def(),t);break;
  case 'ganada':H.resumen({titulo:`¡FASE ${def().numero} SUPERADA!`,bien:true,pareja:def().pareja,filas:[['PUNTOS',num(j.puntos)],['VIDAS',String(j.vidas)],...(def().vidas?[['VIDAS EXTRA','+'+def().vidas]]:[]),...(j.indice===FASES.length-1?[['POR LAS VIDAS','+'+5000*j.vidas]]:[]),['DIARIO',dato.paginas.length+' de 8']],pie:'SEGUIR'},t);break;
  case 'continua':H.resumen({titulo:'CONTINUARÁ',bien:true,pareja:def().pareja,filas:SIGUIENTE.map(s=>[s]),pie:'VOLVER AL TÍTULO'},t);break;
  case 'fin':H.resumen({titulo:'LOS HAN ATRAPADO',filas:[['PUNTOS',num(j.puntos)]],pie:'INTENTARLO OTRA VEZ'},t);break;
  case 'juego':{
   const f=j.fase;f.pinta();Pantalla.rect(0,0,160,14,N);
   const aire=f.medidor?.();
   if(aire!=null){const w=Math.max(0,Math.round(144*aire)),poco=aire<.33;if(!poco||t%16<10)Pantalla.rect(8,12,w,2,poco?R:B);Pantalla.rect(8+w,13,144-w,1,V)}
   if(f.avisoT>0)Letra.centro(f.aviso,2,B);
   else if(aire!=null){Letra.escribe('AIRE DE STEF',8,2,B);Letra.escribe('VIDAS '+j.vidas,252,2,B)}
   else{Letra.escribe('PUNTOS '+num(j.puntos),8,4,tinta);Letra.escribe('RÉCORD '+num(dato.record),124,4,tinta);Letra.escribe('VIDAS '+j.vidas,252,4,tinta)}
   if(!j.dos){const g=f.goonies[j.activo];if(g.vivo&&(j.indica<=0||j.indica%14<9)){const x=Math.round(g.x),y=Math.max(16,Math.round(g.y)+(f.desnivel?.(g.x)||0)-g.cuerpo-(j.indica>0?7:6));Pantalla.rect(x-2,y,5,1,B);Pantalla.rect(x-1,y+1,3,1,B);Pantalla.p(x,y+2,B)}}
   break}}
  Pantalla.muestra();
 }
 const pausa=v=>{if(j.est!=='juego')v=false;j.pausa=v;$('pausa').hidden=!v;Sonido.pon(!v&&j.est==='juego');if(v)$('seguir').focus({preventScroll:true})};
 Mandos.alTeclear=c=>{Sonido.inicia();if(c==='KeyM')sonido();if(c==='KeyP'||c==='Escape')pausa(!j.pausa);if(j.est==='titulo'){if(c==='Digit2')empieza(true);if(c==='Digit1')empieza(false)}};
 /* si el navegador aún no dejaba sonar, el botón activa el sonido en vez de quitarlo */
 let oia=null;
 const sonido=()=>{const v=!(oia??Sonido.suena);oia=null;Sonido.activa(v);Sonido.inicia();$('bSonido').textContent=v?'Sonido: sí':'Sonido: no';if(v)setTimeout(()=>Sonido.toca('pagina'),120)};
 function mandoTactil(){
  const cruz=$('cruz'),T=Mandos.tactil;let dedo=null;
  const pon=e=>{const r=cruz.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;let k=-1;if(Math.hypot(x,y)>.09)k=(Math.round(Math.atan2(y,x)/(Math.PI/4))+8)%8;
   T.x=[0,1,7].includes(k)?1:[3,4,5].includes(k)?-1:0;T.abajo=k===2||k===1||k===3;T.arriba=[5,6,7].includes(k);cruz.dataset.d=k};
  const suelta=e=>{if(e.pointerId===dedo){dedo=null;T.x=0;T.arriba=T.abajo=false;cruz.dataset.d=-1}};
  cruz.addEventListener('pointerdown',e=>{e.preventDefault();Sonido.inicia();dedo=e.pointerId;cruz.setPointerCapture(dedo);pon(e)});
  cruz.addEventListener('pointermove',e=>e.pointerId===dedo&&pon(e));
  for(const x of['pointerup','pointercancel','lostpointercapture'])cruz.addEventListener(x,suelta);
  const boton=(b,si,no)=>{b.addEventListener('pointerdown',e=>{e.preventDefault();Sonido.inicia();b.setPointerCapture(e.pointerId);b.classList.add('on');si()});for(const x of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(x,()=>{b.classList.remove('on');no?.()})};
  boton($('saltar'),()=>{T.salto=true;if(j.est!=='juego')Mandos.cola.accion++},()=>T.salto=false);
  boton($('cambiar'),()=>{Mandos.cola.cambia++;if(j.est!=='juego')Mandos.cola.accion++});
 }
 /* casilla de la pantalla de elegir fase que hay bajo el dedo */
 function fila(e){const r=$('tv').getBoundingClientRect(),h=Math.min(r.height,r.width*.6),w=h/.6,y=(e.clientY-r.top-(r.height-h)/2)/h*192,x=(e.clientX-r.left-(r.width-w)/2)/w,k=Math.floor((y-42)/33),i=k+(x>.5?4:0);return k>=0&&k<4&&i<FASES.length?i:-1}
 function inicia(){
  Pantalla.inicia($('tv'));mandoTactil();a('titulo');
  $('visor').addEventListener('pointerdown',e=>{if(e.target.closest('#pausa'))return;Sonido.inicia();if(j.est==='elige'){const i=fila(e);if(i<0)return;j.sel=i}if(j.est!=='juego')Mandos.cola.accion++});
  for(const x of['pointerup','touchend','click'])document.addEventListener(x,Sonido.inicia,{capture:true,passive:true});
  $('bSonido').addEventListener('pointerdown',()=>oia=Sonido.suena,true);
  $('bPausa').onclick=()=>pausa(!j.pausa);$('bSonido').onclick=sonido;
  $('seguir').onclick=()=>pausa(false);$('repetir').onclick=()=>{pausa(false);j.vidas=5;j.puntos=0;entra()};$('elegir').onclick=()=>{pausa(false);elige()};$('salir').onclick=()=>{pausa(false);a('titulo')};
  document.addEventListener('visibilitychange',()=>{if(document.hidden){pausa(true);Sonido.calla()}});
  document.addEventListener('contextmenu',e=>e.preventDefault());document.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});
  let t0=0,deuda=0;const cuadro=t=>{requestAnimationFrame(cuadro);if(api.manual)return;deuda+=Math.min(t-(t0||t),80);t0=t;let n=0;while(deuda>=1000/60){paso();deuda-=1000/60;n++}if(n)pinta();Sonido.musica()};requestAnimationFrame(cuadro);
 }
 const api={estado:j,manual:false,pasos(n=1){for(let i=0;i<n;i++)paso()},avanza(n=1){for(let i=0;i<n;i++)paso();pinta()},empieza,desde,inicia};
 return api;
})();
Juego.inicia();
