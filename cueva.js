/* Piezas comunes de las fases con el aspecto de las pantallas de 1985: roca maciza de borde dentado con grietas,
   columnas de trama al fondo, charcos, motas blancas, cadenas con travesaño y agua lisa. */
'use strict';
const Cueva=(()=>{
 const P=Pantalla;
 /* colores vivos del original: negro, blanco, azul y rojo teja */
 const PALETA_85=[[4,4,4],[255,255,255],[68,78,214],[164,42,32]];
 const azar=i=>{const s=Math.sin(i*91.7+7.3)*43758.5453;return s-Math.floor(s)};
 /* perfil escalonado: sube y baja a tramos, como dibujado a mano */
 const perfil=(i,s,amp,paso=3)=>{const k=i/paso,a=Math.floor(k),u=k-a,m=azar(a+s*31)*(1-u)+azar(a+1+s*31)*u;return Math.round(m*amp*.7+azar(i+s*57)*amp*.3)};

 /* cuevas: [x0,x1,y0,y1,{techo,izq,der,suelo,pico,arco,limpio}]: lo que muerde la roca en cada lado, el largo de las
    estalactitas, cuánto se redondean las esquinas y los tramos [a,b] sin nada colgando */
 function roca(cuevas,semilla=1){
  const m=new Uint8Array(ANCHO*ALTO).fill(1);
  cuevas.forEach(([x0,x1,y0,y1,o={}],n)=>{const {techo=6,izq=2,der=2,suelo=0,pico=0,arco=0,limpio=[]}=o,s=semilla*13+n,largo=x1-x0;
   const agujas=pico?Array.from({length:Math.ceil(largo/13)},(_,i)=>({x:x0+(i+.2+azar(i+s*3)*.6)*13,h:pico*(.35+.65*azar(i+s*7)),w:2+azar(i+s*5)*2.5})).filter(a=>!limpio.some(([p,q])=>a.x>p-4&&a.x<q+4)):[];
   for(let x=x0;x<=x1;x++){const d=Math.min(x-x0,x1-x),r=Math.min(20,largo/2);let t=y0+perfil(x,s,techo,limpio.some(([p,q])=>x>=p&&x<=q)?9:4);
    if(arco&&d<r)t+=arco*(1-Math.sqrt(1-((r-d)/r)**2));for(const a of agujas)t=Math.max(t,y0+techo*.5+a.h*(1-Math.abs(x-a.x)/a.w));t=Math.round(t);const b=y1-perfil(x,s+5,suelo);
    for(let y=t;y<b;y++){if(x<x0+perfil(y,s+7,izq,5)||x>x1-perfil(y,s+9,der,5))continue;m[y*ANCHO+x]=0}}});
  return m}
 /* pinta la roca, sus grietas y el veteado; lo hueco queda negro */
 function pinta(m,semilla=1){
  const C=P.campo,es=(x,y)=>x<0||x>=ANCHO||y>=ALTO||y<16||m[y*ANCHO+x];C.fill(N);
  for(let y=16;y<ALTO;y++)for(let x=0;x<ANCHO;x++)if(m[y*ANCHO+x])C[y*ANCHO+x]=R;
  for(let i=0;i<190;i++){let x=azar(i+semilla*100)*ANCHO|0,y=17+azar(i+semilla*100+900)*(ALTO-18)|0;const n=3+azar(i+40)*7|0,d=azar(i+70)<.5?-1:1,llano=azar(i+11)<.35;
   for(let k=0;k<n;k++){let libre=true;for(let a=-2;a<=2&&libre;a++)for(let b=-3;b<=3;b++)if(!es(x+a,y+b)){libre=false;break}
    if(libre&&m[y*ANCHO+x])P.p(x,y,N);if(llano){x+=d;if(k%3===2)y++}else{x+=azar(k+i)<.6?d:0;y+=1+(azar(k*3+i)<.4?1:0)}if(x<1||x>=ANCHO-1||y>=ALTO-1)break}}
  /* sombra dentada bajo los techos */
  for(let y=18;y<ALTO-1;y++)for(let x=0;x<ANCHO;x++)if(m[y*ANCHO+x]&&!es(x,y+1)&&azar(x*7+y)<.18)P.p(x,y-1,N)}
 /* suelo: motas blancas, muescas y charcos azules en las dos o tres filas de arriba */
 function suelo(x0,x1,y,s=1,charcos=1){
  for(let x=x0;x<=x1;x++){const a=azar(x*5+s*17+y);P.p(x,y,a<.3?B:R);if(a>.93)P.p(x,y-1,R);if(azar(x*3+s+y)<.22)P.p(x,y+1,a<.6?B:N)}
  for(let i=0;i<charcos;i++){const w=8+azar(i+s*9)*12|0,x=x0+azar(i+s*23+y)*(x1-x0-w)|0;for(let k=0;k<w;k++){P.p(x+k,y+1,V);if(k>1&&k<w-2)P.p(x+k,y+2,V);if(k%5===2)P.p(x+k,y+1,B)}}}
 /* columna de trama al fondo de la cueva; solo sobre lo hueco */
 function columna(m,x,y0,y1,w,s=1,c=R){const h=y1-y0;
  for(let y=y0;y<y1;y++){const q=Math.abs((y-y0)/h-.5)*2,a=Math.round(w*(.45+.75*q*q)+perfil(y,s,2)),dx=Math.round(Math.sin(y/9+s)*1.6);
   for(let i=-a;i<=a;i++){const X=x+i+dx;if(X>=0&&X<ANCHO&&!m[y*ANCHO+X]&&(X+y)%2===0)P.p(X,y,c)}}}
 const escalera=(x,y0,y1)=>{P.rect(x-4,y0,8,y1-y0,N);P.rect(x-4,y0,1,y1-y0,B);P.rect(x+3,y0,1,y1-y0,B);for(let y=y1-5;y>y0;y-=7)P.rect(x-3,y,6,1,B)};
 /* cadena de puntos con travesaño para colgarse; tira: cuánto baja con el peso */
 const cadena=(x,y0,y1)=>{for(let y=y0;y<y1;y+=2)P.p(x,y,B)};
 const trapecio=(x,y0,y1,tira=0)=>{y1+=tira;cadena(x,y0,y1-1);P.rect(x-3,y1-1,7,1,B);P.p(x-4,y1-2,B);P.p(x+4,y1-2,B);P.p(x-4,y1,B);P.p(x+4,y1,B)};
 /* agua que cae: banda lisa cuyas orillas ondulan despacio, con vetas blancas que bajan por dentro sin saltos.
    eje(y): centro del chorro a cada altura; cola y punta: si ese extremo va suelto en el aire, sale redondeado */
 function chorro(eje,ancho,y0,y1,t,vetas=3,cola=false,punta=false){y0=Math.round(y0);y1=Math.round(y1);
  for(let y=y0;y<y1;y++){const c=eje(y),d=Math.min(cola?y-y0+1:99,punta?y1-y:99)/(ancho*3),w=(ancho+.45*Math.sin(y/10-t/8))*(d<1?Math.sqrt(1-(1-d)**2):1),a=Math.round(c-w),b=Math.round(c+w);P.rect(a,y,b-a+1,1,V)}
  for(let i=0;i<vetas;i++){const u=vetas>1?(i*2%vetas)/(vetas-1)*2-1:0,n=3+i%3*2,q=y0+(t*1.5+i*171/vetas)%Math.max(1,171);for(let k=0;k<n;k++){const y=Math.round(q-k);if(y>=y0+(cola?6:0)&&y<y1-(punta?6:0))P.p(Math.round(eje(y)+u*(ancho-1.2)),y,B)}}}
 /* salpicadura redonda al pie del chorro, y ondas que se abren en el agua */
 function espuma(x,y,t,n=5){for(let k=0;k<2;k++){const r=2+((t+k*22)%44)/44*(n+5);if(r<n+5){P.p(x-r,y,B);P.p(x+r,y,B);P.p(x-r+1,y,B);P.p(x+r-1,y,B)}}
  for(let i=0;i<n;i++){const q=((t+i*13)%30)/30;P.p(x+(i-(n-1)/2)*(.55+q*.75),y-Math.sin(q*Math.PI)*(3+i%3*2),i%3===1?V:B)}}
 /* agua lisa con el borde vivo y algún destello */
 function agua(x0,x1,y,y1,t,m){for(let x=x0;x<=x1;x++){const o=(x+(t>>3))%7<3?1:0;for(let j=y-o;j<y1;j++)if(!m||!m[j*ANCHO+x])P.p(x,j,V)}
  for(let i=0;i<5;i++){const x=x0+((i*23+(t>>2)*(i%2?1:-1))%(x1-x0)+(x1-x0))%(x1-x0);P.p(x,y+1+(i*3)%4,B);if(i%2)P.p(x+1,y+1+(i*3)%4,B)}}
 return {PALETA_85,azar,perfil,roca,pinta,suelo,columna,escalera,cadena,trapecio,chorro,espuma,agua};
})();
