/* Portada, viñetas y fichas. */
'use strict';
const Historia=(()=>{
 const P=Pantalla,L=Letra;
 const azar=i=>{const s=Math.sin(i*127.1+3)*43758.5;return s-Math.floor(s)};
 const estrellas=(h,n=40)=>{for(let i=0;i<n;i++)P.p(azar(i)*160,18+azar(i+500)*h,B)};
 const mar=(y,t)=>{P.rect(0,y,160,192-y,V);for(let j=y+2;j<192;j+=5)for(let i=0;i<9;i++)P.rect(((i*23+j*7+(t>>4)*(j%2?1:-1))%170+170)%170-5,j,4,1,j%3?N:B)};
 /* S.O.S. en morse: · · · — — — · · · */
 const MORSE=(()=>{const o=[];for(const c of '...---...'){o.push(...Array(c==='.'?9:26).fill(1),...Array(9).fill(0))}return [...o,...Array(70).fill(0)]})();
 function faro(x,y,esc,t){
  const on=MORSE[t%MORSE.length],h=34*esc|0;
  if(on){for(let i=0;i<70;i++){const w=1+i*.16|0;for(let k=-w;k<=w;k++)if((i+k)%2===0){P.p(x-3-i,y-h+3+k,B);if(i<40)P.p(x+3+i,y-h+3+k,B)}}}
  for(let j=0;j<h-6;j++){const w=Math.round((2+j/(h/2.4))*Math.min(esc,1.2));P.rect(x-w,y-h+7+j,w*2+1,1,(j/5|0)%2?R:B)}
  P.rect(x-3,y-h+6,7,1,B);P.rect(x-2,y-h+1,5,5,on?B:N);P.rect(x-2,y-h+1,1,5,B);P.rect(x+2,y-h+1,1,5,B);P.rect(x-2,y-h,5,1,R);P.rect(x-1,y-h-1,3,1,R);
 }
 const isla=(cx,y,w,h)=>{for(let i=-w;i<=w;i++){const a=Math.round(h*(1-(i/w)**2)*(.75+.25*Math.sin(i*.7))+2);P.rect(cx+i,y-a,1,a,N);P.p(cx+i,y-a,R);P.trama(cx+i,y-a+1,1,a-1,R,3)}};
 const silueta=(x,y,h,w,gorro)=>{const c=Math.max(1,w-1),top=y-h;P.rect(x-c,top+1,c*2+1,5,N);P.rect(x-c+1,top,c*2-1,7,N);P.rect(x-w,top+7,w*2+1,h-13,N);
  P.rect(x-w-1,top+8,1,h-15,N);P.rect(x+w+1,top+8,1,h-15,N);P.rect(x-c,y-7,c,7,N);P.rect(x+1,y-7,c,7,N);if(gorro)P.rect(x-c-1,top,c*2+4,2,N)};
 function titulo(t,dos,tactil,record){
  P.limpia();P.rect(0,16,160,110,V);estrellas(74);P.disco(142,38,6,11,B);P.disco(145,34,6,11,V);
  mar(112,t);isla(122,118,34,20);faro(128,101,1,t);
  for(let x=0;x<160;x++){const y=150+Math.round(4*Math.sin(x/21)+2*Math.sin(x/7));P.rect(x,y,1,192-y,R);if(x%3===0)P.p(x,y+3+(x*5)%30,N)}
  for(const [s,x,o] of[['GOONIES',14,0]]){for(const [a,b] of[[-1,0],[1,0],[0,-1],[0,1],[1,2],[2,2]])L.grande(s,x+a,52+b,N,2,4);L.grande(s,x,52,B,2,4)}
  /* el otro ojo, en la segunda O */
  P.rect(40,56,6,20,V);for(const [x,y] of[[40,56],[45,56],[40,75],[45,75]])P.p(x,y,N);const m=Math.round(Math.sin(t/50)*1.6);P.rect(42+m,61,2,10,N);P.rect(42+m,63,1,3,B);
  L.escribe('LOS',30,40,B);L.escribe('y el Otro Ojo de Willy',28,86,B);
  [[58,151,20,2],[67,152,17,2],[77,153,19,3],[87,152,19,2,1],[97,151,22,2],[107,150,20,2],[117,150,19,2],[131,153,30,4]].forEach(a=>silueta(...a));
  if(t%60<42||dos!==undefined)L.centro(tactil?'TOCA LA PANTALLA PARA EMPEZAR':'1 UN JUGADOR    2 DOS JUGADORES',166,B);
  L.centro(tactil?'EPISODIO 1':'EPISODIO 1    M SONIDO',180,B);
  if(record)L.centro('RÉCORD '+String(record).padStart(6,'0'),4,B);
 }
 const marco=()=>{P.rect(0,122,160,70,N);P.rect(0,121,160,1,B)};
 const VIN=[
  {t:'ASTORIA, OTOÑO DE 1986. Hace un año, el Infierno, el barco de Willy el Tuerto, zarpó sin tripulación. Esta mañana ha vuelto, encallado en la playa. Y vacío.',
   d(t){P.rect(0,16,160,60,V);estrellas(40,18);mar(70,t);for(let x=0;x<160;x++){const y=100-Math.round(x/12+2*Math.sin(x/11));P.rect(x,y,1,122-y,R);if(x%2)P.trama(x,y+2,1,20,N,3)}
    const y=(t>>5)%2;P.linea(56,84,64,102,B);P.linea(118,80,108,102,B);for(let i=0;i<18;i++)P.rect(57+i/2.2|0,84+i,61-i*.9|0,1,i%4===3?N:R);P.rect(50,82,72,2,B);P.linea(44,72,56,84,B);P.rect(110,72,12,11,R);P.rect(110,71,13,1,B);
    for(const [x,h] of[[70,50],[88,58],[104,44]]){P.rect(x,82-h,1,h,B);for(let k=0;k<3;k++)for(let j=0;j<9;j++)if((k*5+j*3+x)%7>1)P.rect(x-7+(j%3),86-h+k*14+j,12-(j%4),1,(j+k)%4?B:N)}
    P.rect(88,22+y,6,5,N);P.p(90,23+y,B);P.p(92,23+y,B);P.rect(90,25+y,3,1,B);silueta(24,113,17,2);silueta(33,115,19,3)}},
  {t:'En el museo del pueblo, Mikey descubre algo que nadie vio: bajo el retrato de Willy hay otro más antiguo. Es INÉS LA ZURDA, la mujer que dibujó todos sus mapas.',
   d(t){P.ladrillos(0,16,160,106,V);P.rect(50,18,60,88,B);P.rect(52,20,56,84,R);P.rect(55,24,50,76,N);
    P.disco(80,52,13,20,B);P.rect(66,36,29,8,N);P.rect(62,40,37,4,R);P.rect(68,28,25,10,R);P.disco(80,60,1,2,N);P.rect(72,50,5,3,N);P.rect(84,50,5,3,N);P.p(74,51,V);P.p(86,51,V);P.rect(76,66,9,1,N);P.rect(65,44,3,30,R);P.rect(93,44,3,30,R);P.rect(62,76,37,24,V);P.trama(62,76,37,24,N,3);P.rect(76,74,9,8,B);P.rect(90,84,9,4,B);P.linea(98,86,104,74,B);
    if(t%80<60){P.rect(55,24,14,30,R);P.linea(68,24,66,53,B);P.linea(55,54,66,53,B)}
    P.trama(0,106,160,16,R);P.rect(0,105,160,1,B);pintaPersonaje('mikey',34,118,'quieto',1,0);pintaPersonaje('chunk',22,119,'quieto',1,0)}},
  {t:'Detrás del lienzo aparece media carta náutica, y una frase escrita con la izquierda: «WILLY NO PERDIÓ EL OJO. LO ESCONDIÓ.»',
   d(t){P.limpia();P.rect(24,22,104,92,B);for(let y=22;y<114;y++)P.rect(124+Math.round(3*Math.sin(y/3)+2*Math.sin(y/7)),y,14,1,N);P.trama(26,24,96,88,R,7);
    P.linea(30,90,50,70,V);P.linea(50,70,66,80,V);P.linea(66,80,84,54,V);P.linea(84,54,102,46,V);P.disco(102,46,10,12,R);P.disco(102,46,8,9,B);P.disco(102,46,4,5,V);P.rect(101,45,2,3,B);
    for(let a=0;a<8;a++){const q=a*Math.PI/4;P.linea(44,40,44+Math.cos(q)*(a%2?5:9),40+Math.sin(q)*(a%2?8:14),a%2?R:N)}
    for(let i=0;i<5;i++)P.rect(34+i*11,100,6,1,N);P.disco(108,96,3,5,N);P.p(112,103,N);P.p(110,105,N);if(t%50<30){P.linea(98,28,106,36,R);P.linea(106,28,98,36,R)}}},
  {t:'La carta señala la ISLA SORDA, donde no existe el eco. Está abandonada desde 1946. Pero su faro lleva noches pidiendo ayuda: S.O.S.',
   d(t){P.rect(0,16,160,106,N);estrellas(60);mar(96,t);P.rect(0,122,160,70,N);isla(80,102,52,34);faro(92,72,1.4,t)}},
  {t:'Los Fratelli también han visto la luz. Jake se disfraza de vigilante y cierra el museo con Mikey y Chunk dentro. Solo queda una salida: el viejo túnel del sótano.',
   d(t){P.ladrillos(0,16,160,106,V,B);P.rect(48,30,44,92,N);P.rect(46,28,48,2,B);P.rect(46,28,2,94,B);P.rect(92,28,2,94,B);P.trama(50,36,40,86,R,3);
    P.disco(70,52,9,15,B);P.rect(58,32,25,9,V);P.rect(56,41,29,3,B);P.rect(68,34,5,5,B);P.rect(63,48,4,3,N);P.rect(74,48,4,3,N);P.rect(66,60,10,2,N);P.p(66,59,N);P.p(75,59,N);P.trama(62,57,17,10,R);P.rect(54,69,33,53,V);P.rect(69,69,3,53,B);P.rect(54,69,2,53,N);P.rect(85,69,2,53,N);
    const k=Math.round(2*Math.sin(t/12));P.disco(104+k,88,5,8,B);P.disco(104+k,88,3,5,N);P.rect(103+k,96,2,18,B);P.rect(105+k,108,4,2,B);P.rect(105+k,112,3,2,B);P.rect(88,90,14,5,V)}}
 ];
 const FINAL={t:'El túnel huele a sal. Al fondo, entre la niebla, se levanta un mástil: el Infierno los estaba esperando.',
  d(t){P.rect(0,16,160,106,N);P.disco(80,76,58,56,V);mar(104,t);P.rect(0,122,160,70,N);P.rect(78,34,2,66,B);for(let k=0;k<3;k++)for(let j=0;j<11;j++)if((k*5+j*3)%7>1)P.rect(66+(j%3),38+k*17+j,24-(j%4)*2,1,B);for(let i=0;i<14;i++)P.rect(48+i/1.6|0,92+i,64-i*1.2|0,1,i%4===3?N:R);P.rect(46,91,68,1,B);
   for(let x=0;x<160;x++){const a=Math.abs(x-80)/80,h=Math.round(6+44*a*a+3*Math.sin(x/5));P.rect(x,16,1,h,N);P.trama(x,16,1,h,R,3);P.rect(x,122-h/2,1,h/2+1,N);P.trama(x,122-h/2|0,1,h/2|0,R,3)}
   silueta(74,121,17,2);silueta(86,121,19,3)}};
 const BODEGA={t:'Brand y Stef han llegado por la playa. El barco está entero, pero el ancla lo sujeta, y la llave que la suelta duerme en la bodega inundada.',
  d(t){P.rect(0,16,160,106,N);for(let x=8;x<160;x+=24)for(let y=16;y<122;y++){const k=Math.round(((y-60)/60)**2*4);P.rect(x+(x<80?-k:k),y,2,1,R)}
   P.rect(0,16,160,3,R);P.rect(0,19,160,1,B);for(let x=0;x<160;x+=3)P.p(x,17,N);
   P.rect(102,16,1,24,B);P.rect(98,40,9,14,B);P.rect(100,42,5,10,R);P.rect(97,38,11,2,B);for(let i=0;i<26;i++)for(const s of[-1,1])if((i+s)%3===0)P.p(102+s*(8+i),46+(i>>1),B);
   mar(84,t);P.rect(0,122,160,70,N);P.rect(0,70,64,3,B);P.rect(0,73,64,4,R);P.rect(0,77,64,1,B);for(let x=4;x<64;x+=12)P.rect(x,77,2,46,R);
   P.rect(116,104,22,14,R);P.rect(116,104,22,1,B);P.rect(116,109,22,1,B);P.rect(125,107,4,5,B);P.p(127,109,N);if(t%60<40){for(const [x,y] of[[121,99],[133,97],[127,94]]){P.rect(x-1,y,3,1,B);P.rect(x,y-1,1,3,B)}}
   for(let i=0;i<4;i++)P.p(120+i*4+Math.round(Math.sin(t/20+i)),92-((t>>2)+i*9)%14+4,B);
   pintaPersonaje('brand',24,70,'quieto',1,0);pintaPersonaje('stef',42,70,'quieto',1,0)}};
 const ZARPA={t:'Nadie toca el timón, y aun así el Infierno busca su rumbo. Hacia la Isla Sorda. Hacia la luz. Y hacia la tormenta que los espera en medio.',
  d(t){P.rect(0,16,160,106,V);estrellas(40);for(let i=0;i<7;i++)P.disco(118+i*7,24+((i*5)%7),9,8,N);for(let x=100;x<160;x+=5)P.trama(x,30+(x*3)%9,4,18,N,2);
   if(t%130<6||t%130>10&&t%130<13){P.linea(134,34,128,50,B);P.linea(128,50,134,52,B);P.linea(134,52,127,72,B)}
   mar(92,t);P.rect(0,122,160,70,N);isla(148,96,12,10);faro(149,88,.5,t);
   const y=Math.round(Math.sin(t/24)*2),b=(x,j,w,h,c)=>P.rect(x,j+y,w,h,c);
   for(let i=0;i<16;i++)b(30+i/2|0,86+i,58-i*.8|0,1,i%4===3?N:R);b(24,84,66,2,B);b(28,74,14,10,R);b(27,73,16,1,B);b(31,77,3,4,B);b(37,77,3,4,B);P.linea(88,85+y,102,76+y,B);
   for(const [x,h] of[[46,46],[62,56],[78,40]]){b(x,84-h,1,h,R);for(let j=0;j<h-10;j++){const c=Math.round(4*Math.sin(j/(h-10)*3.14));if(j%12!==11)b(x-7+c,86-h+j,14,1,B)}}
   b(62,24,1,5,B);b(63,24,7,5,N);P.p(65,26+y,B);P.p(67,26+y,B);
   for(let x=24;x<96;x+=6)P.rect(x+(t>>3)%6,103,3,1,B)}};
 const TORMENTA={t:'Todos a bordo. A medianoche el mar se levanta y el casco se abre por tres sitios. El barco solo obedece a una voz: la de Willy. Y Mouth la imita muy bien.',
  d(t){P.rect(0,16,160,106,t%150<5?V:N);for(let i=0;i<12;i++){P.disco((i*16)%176-4,20+(i*7)%9,12,7+(i*3)%5,V);P.disco((i*16)%176-1,17+(i*7)%9,10,6+(i*3)%5,N)}
   for(let i=0;i<50;i++){const y=18+((azar(i)*300+t*(3+azar(i+9)*2))%92),x=((azar(i+90)*200-t*1.3)%165+165)%165;P.linea(x,y,x-2,y+5,i%4?V:B)}
   if(t%150<14){let x=30,y=18;while(y<78){const q=x+((y*13)%11)-5;P.linea(x,y,q,y+7,B);P.linea(x+1,y,q+1,y+7,B);x=q;y+=7}}
   const h=x=>84+Math.round(9*Math.sin(x/17+t/30)+3*Math.sin(x/6-t/19)),w=Math.sin(t/30+4.2)*.22,cx=84,cy=h(84)-3,c=Math.cos(w),q=Math.sin(w);
   const pt=(x,y,k)=>P.p(cx+x*c-y*q*.6,cy+x*q*1.6+y*c,k);
   for(let y=-2;y<16;y++)for(let x=-38+Math.max(0,y)*.6;x<40-Math.max(0,y)*1.1;x+=.5)pt(x,y,y<0?B:y%5===3?N:R);
   for(let y=-14;y<-2;y++)for(let x=22;x<36;x+=.5)pt(x,y,y===-14?B:x%4<1?N:R);
   for(const [m,a] of[[-18,34],[6,46]])for(let y=-a;y<-2;y+=.5)pt(m,y,B);
   for(const [m,y0] of[[-18,-26],[6,-34]])for(let x=-11;x<12;x+=.5){pt(m+x,y0,R);for(let y=1;y<13;y++)if((x*3+y*5|0)%9>2&&y<6+((x+20)*7|0)%8)pt(m+x,y0+y,B)}
   for(let x=0;x<160;x++){const y=h(x);P.rect(x,y,1,122-y,V);P.p(x,y,B);if((x+(t>>2))%13<5)P.p(x,y+1,B);if((x*5+(t>>3))%17<3)P.rect(x,y+8+(x%4)*5,1,1,N)}}};
 const LLEGADA={t:'La tormenta se aparta como un telón. Ahí está la Isla Sorda. Y en su acantilado, un portón cerrado y una vieja batería de cañones.',
  d(t){P.rect(0,16,160,106,N);estrellas(50);mar(100,t);P.rect(0,122,160,70,N);
   for(let x=58;x<160;x++){const y=Math.round(62-9*Math.sin((x-50)/30)-3*Math.sin(x/5)+(x<72?(72-x)*2.4:0));P.rect(x,y,1,106-y,N);P.p(x,y,B);P.trama(x,y+1,1,105-y,R,3)}
   P.rect(100,74,22,30,N);P.rect(102,78,18,26,R);for(let x=102;x<120;x+=4)P.rect(x,78,1,26,N);P.rect(100,74,22,2,B);P.rect(100,74,1,30,B);P.rect(121,74,1,30,B);P.rect(102,86,18,1,B);P.rect(102,95,18,1,B);P.rect(110,89,3,4,B);
   for(const x of[72,86,130,144]){P.disco(x,71,2,3,B);P.disco(x,71,1,2,N);P.rect(x-9,67,10,4,B);P.rect(x-10,66,2,6,B);P.rect(x-8,69,8,1,N)}
   faro(142,56,.9,t);
   const y=Math.round(Math.sin(t/28));for(let i=0;i<9;i++)P.rect(8+i/2|0,95+i+y,34-i|0,1,i%4===3?N:R);P.rect(6,94+y,38,1,B);for(const [x,a] of[[16,22],[28,28]]){P.rect(x,94-a+y,1,a,B);P.rect(x-4,97-a+y,10,a-8,B);P.rect(x-4,104-a+y,10,1,R)}}};
 /* el portón, sus tres cerrojos y las campanas */
 const BATERIA={t:'Inés no le puso llave al portón: le puso música. Cada cerrojo cede con tres campanadas, y quien las toca es la bala. Andy lee la partitura. Brand trae seis balas.',
  d(t){P.rect(0,16,160,106,N);P.ladrillos(96,16,64,90,V);P.rect(104,30,48,76,B);P.rect(106,32,44,74,N);for(let x=107;x<149;x+=7)P.rect(x,33,6,73,R);
   for(let i=0;i<3;i++){const y=38+i*22;P.rect(104,y,48,14,B);P.rect(105,y+1,46,12,N);for(let k=0;k<3;k++){const x=112+k*15,g=(i*2+k+(t/45|0)*(k+1))%3===0,on=false;
     if(g){P.rect(x-1,y+2,4,2,on?B:V);P.rect(x-2,y+4,6,4,on?B:V);P.rect(x-3,y+8,8,2,on?B:V);P.rect(x,y+10,2,2,B)}else{P.rect(x,y+4,2,2,on?B:R);P.rect(x-1,y+6,4,3,on?B:R);P.p(x,y+9,B)}}}
   P.rect(0,106,160,1,B);P.trama(0,107,160,15,R);
   for(const [x,y] of[[62,100],[70,100],[78,100],[66,90],[74,90],[70,80]]){P.disco(x,y,4,6,B);P.disco(x,y,3,5,V);P.p(x-1,y-2,B)}
   for(const [x,k] of[[14,0],[40,1]]){const s=Math.round(Math.sin(t/16+k)*3),g=!k;P.linea(x,16,x+s,g?30:26,B);if(g){P.disco(x+s,40,7,11,B);P.disco(x+s,40,5,9,V);P.rect(x+s-9,47,19,3,B);P.disco(x+s,52,1,2,B)}else{P.disco(x+s,32,4,7,B);P.disco(x+s,32,2,5,R);P.rect(x+s-5,37,11,2,B);P.p(x+s,40,B)}}
   pintaPersonaje('andy',22,106,'quieto',1,0);pintaPersonaje('brand',42,106,'quieto',1,0)}};
 const PASO_LIBRE={t:'El portón cae y nada responde: ni un eco. Detrás espera un bosque enorme y callado. Y entre los árboles, algo con alas ha levantado la cabeza.',
  d(t){P.rect(0,16,160,106,N);for(let i=0;i<30;i++)P.p(azar(i)*160,18+azar(i+500)*34,B);P.disco(34,34,6,11,B);
   const pino=(x,y,h,w,c,o)=>{P.rect(x-1,y-6,2,6,c===N?R:c);for(let j=0;j<h;j++){const a=1+Math.round((j/h)*w*.6+(j%9)/9*w*.4);P.rect(x-a,y-6-h+j,a*2,1,c);if(o!==undefined){P.p(x-a,y-6-h+j,o);P.p(x+a-1,y-6-h+j,o)}}};
   for(let i=0;i<9;i++)pino(6+i*20,104,46+(i*17)%16,9,V);
   for(let i=0;i<6;i++)pino([2,58,82,104,140,157][i],112,[62,44,58,40,64,50][i],[13,9,12,8,13,11][i],N,R);
   P.rect(0,112,160,10,N);P.rect(0,112,160,1,R);
   for(const [x,y] of[[112,64],[122,64]])if(t%110>8){P.disco(x,y,3,4,B);P.disco(x+Math.round(Math.sin(t/40)),y,1,2,N)}
   P.linea(92,56,108,50,R);P.linea(142,56,126,50,R);P.rect(116,70,3,4,R);
   pintaPersonaje('andy',22,112,'quieto',1,0);pintaPersonaje('brand',36,112,'quieto',1,0)}};
 /* el barranco: la cascada, el lago y lo que vive en él */
 const BARRANCO={t:'El bosque se corta en un barranco. Abajo hay un lago quieto, y en el lago, una medusa enorme. «Que se abra el fondo y ruja el caudal», lee Stef en la piedra.',
  d(t){const K=Cueva,m=K.roca([[0,160,20,70,{techo:12,pico:8}],[46,122,60,122,{izq:5,der:5}],[0,50,40,84,{der:0}],[116,160,40,78,{izq:0}]],9);K.pinta(m,5);K.columna(m,24,34,84,5,2);K.columna(m,144,30,78,5,4);K.suelo(0,46,84,3,1);K.suelo(122,159,78,4,1);
   for(let y=122;y<192;y++)P.rect(0,y,160,1,N);
   K.agua(49,119,92,121,t);for(let y=16;y<92;y++){const x=112-(y-16)*.2;P.rect(x-3+K.perfil(y+(t>>1),3,2),y,6,1,V);if((y*7-t*2)%17===0)P.p(x,y,B)}
   /* la medusa: campana que late y tentáculos que ondean hasta el fondo */
   {const X0=80,Y0=74+Math.round(Math.sin(t/26)*2),lat=Math.sin(t/13),a=12+Math.round(lat);
    for(let i=0;i<7;i++){let X=X0-9+i*3;for(let s=0;s<20;s++){const y=Y0+3+s*2;if(y>120)break;X+=Math.sin(t/15+i*1.3-s*.38)*.8+(i-3)*.07;P.rect(X,y,1,2,i%3===1?R:B)}}
    for(let y=-13;y<=2;y++){const w=Math.round(a*Math.sqrt(Math.max(0,1-(y/14)**2)));P.rect(X0-w,Y0+y,w*2+1,1,B);if(y>-10&&y<-1)for(let x=-w+3;x<w-2;x++)if((x+y+20)%4===0)P.p(X0+x,Y0+y,V)}
    for(let x=-a;x<=a;x+=3)P.rect(X0+x,Y0+3,2,2,B)}
   pintaPersonaje('mikey',18,84,'quieto',1,0);pintaPersonaje('stef',32,84,'quieto',1,0)}};
 const PUEBLO={t:'Tras el barranco hay un pueblo. Las mesas están puestas; las ollas, vacías. No hay nadie. Entonces Chunk señala el campanario: allí arriba se mueve algo enorme.',
  d(t){P.rect(0,16,160,106,N);for(let i=0;i<34;i++)P.p(azar(i)*160,18+azar(i+500)*40,B);P.rect(0,106,160,16,R);for(let i=0;i<50;i++)P.p(azar(i+7)*160,107+azar(i+90)*13,i%2?N:B);
   const casa=(x,w,h,luz)=>{const y=106-h;P.rect(x,y,w,h,V);P.trama(x,y,w,h,N,3);for(let j=0;j<12;j++)P.rect(x-2+j*(w+4)/26,y-j,w+4-j*(w+4)/13,1,R);P.rect(x-2,y,w+4,1,B);P.rect(x+4,y+8,6,9,luz?B:N);if(luz)P.rect(x+7,y+8,1,9,N);P.rect(x+w-10,106-16,6,16,N)};
   casa(4,28,34,true);casa(38,24,28,false);casa(124,30,32,true);
   P.rect(80,40,24,66,V);P.trama(80,40,24,66,N,3);P.rect(80,40,1,66,B);P.rect(103,40,1,66,B);P.rect(84,46,16,20,N);for(let j=0;j<16;j++)P.rect(78+j*.9,40-j,28-j*1.8,1,R);P.rect(78,40,28,1,B);
   {const s=Math.round(Math.sin(t/18)*2);P.disco(92+s,54,3,5,B);P.rect(88+s,58,9,2,B)}if(t%120>20){P.rect(87,60,2,2,B);P.rect(94,60,2,2,B)}
   P.rect(88,90,8,16,N);const h=t%60;for(let i=0;i<5;i++)P.p(18+Math.sin((h+i*9)/8)*2,60-((h/2+i*6)%26),B);
   pintaPersonaje('mikey',52,114,'quieto',1,0);pintaPersonaje('stef',64,114,'quieto',1,0);pintaPersonaje('chunk',74,116,'quieto',1,0)}};
 /* bajo el pozo: Sloth se une al grupo, y las campanas que cuelgan sobre el fuego */
 const CARILLON={t:'El pozo da a un teatro enterrado. El foso de la orquesta arde y, en escena, espera un arlequín gigante. «¡Sloth quiere Chunk!», y el eco, por fin, responde.',
  d(t){P.rect(0,16,160,106,N);
   /* foso en llamas, y notas de fuego que saltan */
   for(let x=0;x<160;x++){const y=110+Math.round(Math.sin(x/7+t/22)*1.6+Math.sin(x/3-t/31));P.rect(x,y,1,122-y,R);P.p(x,y,B);if(azar(x+(t>>4)*7)<.06)P.p(x,y+4+x%5,N)}
   for(let i=0;i<3;i++){const q=((t+i*41)%123)/123,x=62+i*19,y=Math.round(110-Math.sin(q*Math.PI)*(24+i*7));if(q>.04&&q<.94)P.conBorde(['...R...','...RRR.','...R.RR','...R..R','.RRR...','RRBBR..','RBBBR..','.RRR...'],x,y-8,false)}
   /* escenario con el arlequín */
   P.rect(112,98,36,2,B);P.rect(112,100,36,22,R);for(let x=116;x<148;x+=6)P.rect(x,101,1,21,N);Fase7.carita(119,57,false,t);
   /* tres campanas del color de sus notas */
   for(const [x,g,c] of[[66,0,V],[88,1,B],[110,2,R]]){const s=Math.round(Math.sin(t/20+g*2)*1.4);P.linea(x,24,x+s,34,B);[1,2,3,3,4,5].forEach((w,k)=>{P.rect(x+s-w,34+k,w*2+1,1,c);P.p(x+s-w,34+k,B)});P.rect(x+s-5,40,11,1,B);P.rect(x+s,41,1,2,B)}
   /* telones y bambalina */
   for(const [a,b,d] of[[0,18,1],[159,141,-1]])for(let y=16;y<122;y++){const w=y<70?18-Math.round((y-16)*.14):10+Math.round(Math.max(0,y-78)*.12);for(let k=0;k<w;k++)P.p(a+d*k,y,k===w-1?B:(k+Math.round(Math.sin(y/19)))%5===3?N:R);if(y>69&&y<74)P.rect(d>0?0:159-w,y,w+1,1,B)}
   P.rect(0,16,160,7,R);for(let x=0;x<160;x++){const u=(x%16)/8-1,h=Math.round(5*Math.sqrt(1-u*u));P.rect(x,23,1,h,R);P.p(x,23+h,B)}
   /* el palco por el que llegan */
   P.rect(0,96,50,2,B);P.rect(0,98,50,9,R);for(let x=0;x<50;x++){const u=(x%10)/5-1,h=Math.round(3*Math.sqrt(1-u*u));P.rect(x,107,1,h,R);P.p(x,107+h,B)}for(let x=5;x<50;x+=8)P.rect(x,101,2,2,B);
   P.rect(20,72,30,24,N);pintaPersonaje('chunk',26,96,t%64<32?'salto':'quieto',1,0);pintaPersonaje('sloth',42,96,'cuelga',-1,0)}};
 /* el arlequín los sube hasta el pie del faro */
 const FARO={t:'El arlequín no mastica: sube. Y arriba bosteza junto al mar, al pie del faro. La luz sigue llamando: S.O.S. Pero la puerta está cerrada por dentro.',
  d(t){P.rect(0,16,160,106,N);estrellas(56);mar(100,t);P.rect(0,122,160,70,N);
   for(let x=0;x<160;x++){const y=Math.round(104-(x>70?Math.min(18,(x-70)*.6):0)+2*Math.sin(x/9)+1.4*Math.sin(x/3.7));P.rect(x,y,1,122-y,V);P.p(x,y,B);if(azar(x)<.3)P.p(x,y+4+(x*5)%11,N)}
   faro(128,90,2,t);P.rect(125,80,7,10,N);P.rect(125,79,7,1,B);P.rect(126,83,5,1,R);P.rect(126,87,5,1,R);
   /* la boca de piedra, abierta entre las rocas */
   P.rect(29,68,23,43,N);Fase7.carita(30,70,true,t);
   P.rect(28,111,30,1,R);pintaPersonaje('andy',62,108,'quieto',1,0);pintaPersonaje('data',74,107,'quieto',1,0);pintaPersonaje('mikey',88,98,'quieto',1,0);pintaPersonaje('sloth',104,95,'quieto',1,0)}};
 /* final del episodio 1: el mapa, el apagón y la llave */
 const MAPA={t:'La luz cae sobre el mar y dibuja un mapa que solo se ve desde aquí arriba: la isla por dentro, sus galerías y una cruz. Al pie, una firma: Inés.',
  d(t){P.rect(0,16,160,106,N);estrellas(16,30);mar(34,t);P.rect(0,34,160,1,B);
   const cx=80,cy=72;for(let y=-33;y<=33;y++){const w=Math.round(50*Math.sqrt(1-(y/33.5)**2));P.rect(cx-w,cy+y,w*2+1,1,V);P.p(cx-w,cy+y,B);P.p(cx+w,cy+y,B);if(Math.abs(y)>31)P.rect(cx-w,cy+y,w*2+1,1,B)}
   const n=220,m=Math.min(n,t*1.6|0);for(let i=0;i<m;i++){const a=i/n*Math.PI*2,q=1+.16*Math.sin(a*3+1)+.09*Math.sin(a*7);P.rect(cx+Math.cos(a)*35*q,cy-2+Math.sin(a)*21*q,2,2,B)}
   const R1=[[54,64],[66,58],[70,70],[60,80],[78,86],[94,80],[90,66],[104,60]];for(let i=0;i<R1.length-1;i++)if(t>130+i*14){const [a,b]=R1[i],[c,d]=R1[i+1],k=Math.max(Math.abs(c-a),Math.abs(d-b));for(let j=0;j<=k;j++)if(j%4<2)P.p(Math.round(a+(c-a)*j/k),Math.round(b+(d-b)*j/k),B)}
   if(t>235&&t%40<31)for(const i of[0,1]){P.linea(100+i,55,108+i,65,R);P.linea(108+i,55,100+i,65,R)}
   if(t>260)for(let x=0;x<18;x++)P.p(72+x,98+Math.round(1.6*Math.sin(x*1.1)),B);
   /* barandilla, y los dos de espaldas */
   P.rect(0,106,160,16,N);P.rect(0,104,160,1,B);for(let x=6;x<160;x+=14)P.rect(x,105,1,17,V);P.rect(0,118,160,2,R);P.rect(0,117,160,1,B);
   for(const [x,h,w] of[[16,26,3],[142,38,5]]){for(const [a,b] of[[-1,0],[1,0],[0,-1]])P.rect(x-w+a-1,118-h+8+b,w*2+3,h-8,B);silueta(x,118,h,w);P.rect(x-w-1,118-h+8,w*2+3,h-8,N)}}};
 const APAGON={t:'Entonces, la luz se apaga. Francis deja de gritar en su trampa. Y en la escalera, muy despacio, empiezan a sonar unos pasos.',
  d(t){P.rect(0,16,160,106,N);estrellas(34,46);const on=t<46&&t%16<9;
   P.rect(60,24,40,1,V);P.rect(60,24,1,86,V);P.rect(100,24,1,86,V);P.rect(0,110,160,1,V);
   for(let y=-24;y<=24;y++){const w=Math.round(14*Math.sqrt(1-(y/24.5)**2));if(on)P.rect(80-w,64+y,w*2+1,1,B);P.p(80-w,64+y,V);P.p(80+w,64+y,V)}if(!on)P.rect(67,64,27,1,V);
   /* solo se ven los ojos, que miran hacia la escotilla */
   const ojos=(x,y,k)=>{if((t+k*37)%170<8)return;for(const i of[0,5]){P.rect(x+i,y,3,4,B);P.rect(x+i+(t>70?2:1),y+1,1,2,N)}};
   if(on){pintaPersonaje('mikey',38,110,'quieto',1,0);pintaPersonaje('sloth',22,110,'quieto',1,0)}else{ojos(34,96,0);ojos(18,86,1)}
   P.rect(118,109,26,3,N);P.rect(118,109,26,1,R);for(let i=0;i<3;i++)P.rect(120,113+i*3,22,1,V);
   if(t>90){const k=Math.min(1,(t-90)/200),h=Math.round(k*16);for(let i=0;i<h;i++)P.trama(121+(i>>2),108-i,20-(i>>1),1,R,2)}
   if(t>80&&t%60<18)Letra.escribe('toc',2*(116+(t/60|0)%2*18),92-(t/60|0)%3*5,B)}};
 const LLAVE={t:'Abajo, alguien entorna la puerta. No ha dicho una palabra. Una llave gira: una vuelta... y otra.',
  d(t){P.rect(0,16,160,106,N);for(let j=0;j<8;j++)for(let i=0;i<11;i++){const x=i*16-(j%2)*8,y=17+j*13;if(x>42&&x<104)continue;P.rect(x,y+11,15,1,V);P.rect(x+14,y,1,11,V)}
   P.rect(50,20,60,102,B);P.rect(53,23,54,99,N);
   /* la puerta se cierra: queda una rendija de luz con la sombra y su farol */
   const a=Math.max(0,1-t/150),w=Math.round(4+a*40);const x0=a>0?107-w:107;P.rect(53,23,54,99,B);silueta(96,121,64,6,1);
   P.rect(53,23,x0-53,99,R);for(let x=53;x<x0;x+=9)P.rect(x,23,1,99,N);for(const y of[36,100]){P.rect(53,y,Math.min(40,x0-53),3,V);P.rect(53,y,Math.min(40,x0-53),1,B)}P.rect(x0-1,23,1,99,N)
   /* cerradura y llave, que da dos vueltas */
   if(t>160){P.disco(80,72,9,16,V);P.disco(80,72,8,14,N);P.disco(80,72,7,12,B);const g=Math.min(2,(t-160)/90),u=Math.cos(g*Math.PI*2),v=Math.sin(g*Math.PI*2);P.disco(80,72,2,4,N);
    for(let i=-9;i<=9;i++){const x=80+v*i*.55,y=72+u*i;P.rect(Math.round(x)-1,Math.round(y),2,1,R)}for(const i of[-10,10])P.disco(Math.round(80+v*i*.55),Math.round(72+u*i),1,2,R);
    if(t<340&&t%45<14)Letra.escribe('clac',2*92,54,B)}}};
 function vineta(v,t,sig){P.limpia();v.d(t);marco();const n=t*1.1|0;let q=n;L.parte(v.t,37).forEach((l,i)=>{if(q>0)L.escribe(l,12,130+i*11,B,q);q-=l.length});
  if(n>v.t.length&&t%50<34)L.escribe(sig,320-8-sig.length*8,182,B)}
 const letras=v=>v.t.length/1.1;
 function ficha(f,t,tactil,dos){
  P.limpia();L.centro('FASE '+f.numero,24,B);L.centro(f.nombre,38,B);P.rect(50,50,60,1,V);
  f.verso.forEach((l,i)=>L.centro(l,60+i*11,B));P.rect(50,106,60,1,V);
  f.pareja.forEach(([id,nom,hab],i)=>{const y=134+i*24;pintaPersonaje(id,18,y+(i?Math.max(0,DIBUJOS[id].alto-21):0),t%64<32?'anda':'quieto',1,t);L.escribe(nom,56,y-14,B);L.escribe(hab,56,y-4,B)});
  if(tactil)L.centro('Arriba: saltar y trepar',170,B);else L.centro(dos?`Flechas: ${f.pareja[0][1]}      WASD: ${f.pareja[1][1]}`:'Flechas: mover/saltar Espacio: cambiar',170,B);
  if(t%50<34)L.centro(tactil?'TOCA PARA EMPEZAR':'PULSA ENTER',182,B);
 }
 function pagina(f,t){P.limpia();P.rect(20,24,120,136,B);P.rect(26,24,1,136,R);for(let y=54;y<150;y+=11)P.rect(30,y+9,104,1,V);
  L.escribe('DIARIO DE MIKEY',68,34,N);L.escribe(f.numero+' de 8',212,34,R);L.parte(f.diario,24).forEach((l,i)=>L.escribe(l,64,54+i*11,N));P.disco(128,146,3,5,V);P.p(132,150,V);if(t%50<34)L.centro('SEGUIR',172,B)}
 function resumen(o,t){P.limpia();L.centro(o.titulo,40,B);P.rect(50,52,60,1,V);o.filas.forEach(([a,b],i)=>{if(!b){L.centro(a,68+i*14,B);return}L.escribe(a,64,68+i*14,B);L.escribe(b,256-b.length*8,68+i*14,B)});
  if(o.bien){pintaPersonaje(o.pareja[0][0],72,150,t%32<16?'salto':'quieto',1,t);pintaPersonaje(o.pareja[1][0],88,150,t%32>=16?'salto':'quieto',-1,t)}else pintaPersonaje('jake',80,152,'quieto',1,0);
  if(t%50<34)L.centro(o.pie,172,B)}
 /* elegir fase: filas de 28 líneas desde y=52 */
 function elige(fases,superadas,sel,t,tactil){P.limpia();L.centro('ELIGE UNA FASE',24,B);P.rect(50,36,60,1,V);
  /* dos columnas de cuatro: cada casilla mide 80x33 y sirve de botón */
  fases.forEach((f,i)=>{const x=(i>>2)*160+6,y=46+i%4*33,s=i===sel;if(s)P.rect((i>>2)*80+1,y-4,78,31,V);
   L.escribe('FASE '+f.numero+(superadas.includes(f.numero)?' superada':''),x+12,y,B);L.parte(f.nombre,17).forEach((l,k)=>L.escribe(l,x+12,y+9+k*9,B));if(s&&t%40<28)L.escribe('>',x,y,B)});
  L.centro(tactil?'TÓCALA PARA EMPEZAR':'Flechas y ENTER',180,B)}
 /* viñetas antes de cada fase, y las que cierran lo que hay hecho */
 const ANTES=[VIN,[FINAL,BODEGA],[ZARPA,TORMENTA],[LLEGADA,BATERIA],[PASO_LIBRE,BARRANCO],[PUEBLO],[CARILLON],[FARO]], CIERRE=[MAPA,APAGON,LLAVE];
 return {titulo,vineta,ANTES,CIERRE,elige,letras,ficha,pagina,resumen};
})();
