/* Dibujos y movimiento de los personajes. B blanco, V violeta, R rojizo, N negro, . transparente */
'use strict';
/* Dificultad: multiplica la velocidad de los enemigos y acorta los tiempos. 1 = la primera versión. */
const DIF=1.1;
const DIBUJOS={
 mikey:{ancho:9,alto:16,manga:B,mano:R,
  cabeza:['...VVV...','..VVVVV..','..VVRRR..','..VRRNRR.','..VRRRR..','...RRR...'],
  tronco:['..BBBBB..','.BBBBBBB.','.BBBBBBB.','.RBBBBBR.','.RBBBBBR.','..BBBBB..'],
  troncoA:['..BBBBB..','.BBBBBBB.','.BBBBBBBR','RBBBBBBR.','..BBBBB..','..BBBBB..'],
  quieto:['..VV.VV..','..VV.VV..','..VV.VV..','..BB.BBB.'],
  anda1:['..VVVVV..','.VVV.VVV.','.VV...VV.','BBB...BBB'],
  anda2:['...VVV...','...VVV...','...VVV...','...BBBB..'],
  salto:['.VVVVVVV.','VVV...VVV','BB.....BB','.........']},
 chunk:{ancho:11,alto:18,manga:V,mano:B,
  cabeza:['....RRR....','...RRRRR...','..RRRBBBB..','..RBBBNBB..','..BBBBBBB..','...BBBBB...'],
  tronco:['..VBVVBVV..','.VVVBVVVBV.','VBVVVVBVVVV','BVVBVVVVBVB','BVVVVBVVVVB','.VBVVVVBVV.','..RRRRRRR..'],
  troncoA:['..VBVVBVV..','.VVVBVVVBV.','VBVVVVBVVVB','BVVBVVVVBV.','.VVVVBVVVV.','.VBVVVVBVV.','..RRRRRRR..'],
  quieto:['..RRR.RRR..','..RRR.RRR..','..RRR.RRR..','..RRR.RRR..','..BBB.BBBB.'],
  anda1:['..RRRRRRR..','.RRRR.RRRR.','.RRR...RRR.','RRR.....RRR','BBB.....BBB'],
  anda2:['...RRRRR...','...RRRRR...','...RRRRR...','...RRRR....','...BBBBB...'],
  salto:['.RRRRRRRRR.','RRRR...RRRR','BBB.....BBB','...........','...........']},
 brand:{ancho:11,alto:20,manga:B,mano:B,
  cabeza:['...RRRRR...','..RRRRRRR..','..VVVVVVV..','..RBBBNBB..','..BBBBBBB..','...BBBBB...','....BBB....'],
  tronco:['..RRRRRRR..','.RRRRRRRRR.','BBRRRBRRRBB','BBRRRBRRRBB','BB.RRRRR.BB','BB.RRRRR.BB','...BBBBB...'],
  troncoA:['..RRRRRRR..','.RRRRRRRRR.','BBRRRBRRRBB','BB.RRBRRRRB','BB.RRRRR...','...RRRRR...','...BBBBB...'],
  quieto:['..VVV.VVV..','..VVV.VVV..','..VVV.VVV..','..VVV.VVV..','..VVV.VVV..','..BBB.BBBB.'],
  anda1:['..VVVVVVV..','.VVVV.VVVV.','.VVV...VVV.','.VVV...VVV.','VVV.....VVV','BBB.....BBB'],
  anda2:['...VVVVV...','...VVVVV...','...VVVVV...','...VVVVV...','...VVVV....','...BBBBB...'],
  salto:['.VVVVVVVVV.','VVVV...VVVV','BBB.....BBB','...........','...........','...........']},
 stef:{ancho:9,alto:16,manga:V,mano:B,
  cabeza:['..RRRRR..','.RRRRRRR.','.RRBBBBB.','.RBNNBNN.','..BBBBBB.','...BBB...'],
  tronco:['..VVVVV..','.VBBBBBV.','.VVVVVVV.','.BBBBBBB.','.BVVVVVB.','..BBBBB..'],
  troncoA:['..VVVVV..','.VBBBBBV.','.VVVVVVVB','BVBBBBBV.','..VVVVV..','..BBBBB..'],
  quieto:['..RR.RR..','..RR.RR..','..RR.RR..','..BB.BBB.'],
  anda1:['..RRRRR..','.RRR.RRR.','.RR...RR.','BBB...BBB'],
  anda2:['...RRR...','...RRR...','...RRR...','...BBBB..'],
  salto:['.RRRRRRR.','RRR...RRR','BB.....BB','.........']},
 data:{ancho:9,alto:17,manga:R,mano:B,
  cabeza:['..VVVVV..','.VVVVVVV.','.VVBBBBB.','..VBBNBB.','..BBBBBB.','...BBB...'],
  tronco:['..RRBRR..','.RRRBRRR.','.RRRBRRR.','.RRRRRRR.','.BBBBBBB.','.RRRRRRR.','.RRRRRRR.'],
  troncoA:['..RRBRR..','.RRRBRRR.','RRRRBRRRB','BRRRRRR..','..BBBBB..','.RRRRRRR.','.RRRRRRR.'],
  quieto:['.RRR.RRR.','..VV.VV..','..VV.VV..','..BB.BBB.'],
  anda1:['RRRR.RRRR','.VVV.VVV.','VVV...VV.','BBB...BBB'],
  anda2:['..RRRRR..','...VVV...','...VVV...','...BBBB..'],
  salto:['RRRR.RRRR','VVV...VVV','BB.....BB','.........']},
 mouth:{ancho:9,alto:17,manga:B,mano:R,
  cabeza:['..VVVVV..','.VVVVVVV.','.VVVRRRR.','.VVRRNRR.','.VVRRRRR.','..VRRRR..'],
  tronco:['..BBVVB..','.BBBVVBB.','.BBBVVBB.','.BBBVVBB.','.RBBVVBR.','..BBVVB..'],
  troncoA:['..BBVVB..','.BBBVVBB.','BBBBVVBBB','RBBBVVB.R','..BBVVB..','..BBVVB..'],
  quieto:['..RRRRR..','..RR.RR..','..RR.RR..','..RR.RR..','..BB.BBB.'],
  anda1:['..RRRRR..','.RRRRRRR.','.RRR.RRR.','RRR...RR.','BBB...BBB'],
  anda2:['..RRRRR..','...RRR...','...RRR...','...RRR...','...BBBB..'],
  salto:['.RRRRRRR.','RRRR.RRRR','RRR...RRR','BB.....BB','.........']},
 andy:{ancho:9,alto:17,manga:B,mano:B,
  cabeza:['..RRRRR..','.RRRRRRR.','.RRRBBBB.','RRRBBNBB.','RRRBBBBB.','RRR.BBB..'],
  tronco:['RRBBBBB..','RRBBVBBB.','.RBVVVBB.','.BBBVBBB.','.BBBBBBB.','..VVVVV..','.VVVVVVV.'],
  troncoA:['RRBBBBB..','RRBBVBBB.','.RBVVVBBB','BBBBVBB..','..BBBBB..','..VVVVV..','.VVVVVVV.'],
  quieto:['..BB.BB..','..BB.BB..','..BB.BB..','..RR.RRR.'],
  anda1:['.VVVVVVV.','.BBB.BBB.','.BB...BB.','RRR...RRR'],
  anda2:['..VVVVV..','...BBB...','...BBB...','...RRRR..'],
  salto:['.VVVVVVV.','BBB...BBB','RR.....RR','.........']},
 sloth:{ancho:13,alto:24,manga:V,mano:B,
  cabeza:['....RR.R.....','...BBBBBBB...','..BBBBBBBBB..','.BBNNBBBBBBB.','BBBNNBBBNNBBB','BBBBBBBBNNBBB','..BBBBBBBBB..','..BRBRBRRBB..','...BBBBBBB...'],
  tronco:['..VRVVVVVRV..','.VVRVVVVVRVV.','VVVRVBBBVRVVV','VVVRVVBVVRVVV','BBVRVVVVVRVBB','BBVRVVVVVRVBB','BB.RVVVVVR.BB','BB.RRRRRRR.BB','...RRRRRRR...'],
  troncoA:['..VRVVVVVRV..','.VVRVVVVVRVV.','VVVRVBBBVRVVV','VVVRVVBVVRVVB','BBVRVVVVVRVBB','BB.RVVVVVRV..','...RVVVVVR...','...RRRRRRR...','...RRRRRRR...'],
  troncoC:['VVVRVVVVVRVVV','.VVRVVVVVRVV.','..VRVBBBVRV..','...RVVBVVR...','...RVVVVVR...','...RVVVVVR...','...RVVVVVR...','...RRRRRRR...','...RRRRRRR...'],
  quieto:['...RRR.RRR...','...RRR.RRR...','...RRR.RRR...','...RRR.RRR...','...BBB.BBB...','..BBBB.BBBB..'],
  anda1:['..RRRRRRRRR..','..RRRR.RRRR..','.RRR.....RRR.','.RRR.....RRR.','BBB.......BBB','BBBB.....BBBB'],
  anda2:['...RRRRRRR...','....RRRRR....','....RRRRR....','....RRRR.....','....BBBB.....','....BBBBBB...'],
  salto:['..RRRRRRRRR..','.RRRR...RRRR.','RRR.......RRR','BBB.......BBB','.............','.............']},
 mama:{ancho:11,alto:20,manga:R,mano:B,
  cabeza:['..VVVVVVV..','.VVVVVVVVV.','..RBBBBBB..','.RRBNNBNN..','.RRBBBBBBB.','.R.BRRRRB..','....BBB....'],
  tronco:['..RRBBBRR..','.RRRRBRRRR.','RRRRRBRRRRR','RRRRRRRRRRR','BBRRRBRRRBB','BBRRRRRRRBB','.RRRRBRRRR.','.RRRRRRRRR.'],
  troncoA:['..RRBBBRR..','.RRRRBRRRR.','RRRRRBRRRRB','BRRRRRRRRRB','BRRRRBRRRR.','.RRRRRRRRR.','.RRRRBRRRR.','.RRRRRRRRR.'],
  quieto:['.RRRRRRRRR.','..RRRRRRR..','...BB.BB...','...BB.BB...','..VVV.VVV..'],
  anda1:['.RRRRRRRRR.','.RRRRRRRRR.','..BB...BB..','.BB.....BB.','VVV.....VVV'],
  anda2:['..RRRRRRR..','..RRRRRRR..','....BBB....','....BB.....','....VVVV...'],
  salto:['.RRRRRRRRR.','.RRR...RRR.','BB.......BB','VV.......VV','...........']},
 francis:{ancho:9,alto:20,manga:R,mano:B,
  cabeza:['..VVVVV..','.VVVVVVV.','.VVBBBBB.','..BBNNBN.','..BBBBBBB','..BVVVVB.','...BBB...'],
  tronco:['..RBVBR..','.RRBVBRR.','.RRBVBRR.','.RRRBRRR.','.RRRBRRR.','.BRRRRRB.','..RRRRR..'],
  troncoA:['..RBVBR..','.RRBVBRR.','.RRBVBRRB','BRRRBRRR.','..RRBRR..','..RRRRR..','..RRRRR..'],
  quieto:['..VV.VV..','..VV.VV..','..VV.VV..','..VV.VV..','..VV.VV..','..BB.BBB.'],
  anda1:['..VVVVV..','.VVV.VVV.','.VV...VV.','.VV...VV.','VV.....VV','BBB....BB'],
  anda2:['...VVV...','...VVV...','...VVV...','...VVV...','...VVV...','...BBBB..'],
  salto:['.VVVVVVV.','VVV...VVV','BB.....BB','.........','.........','.........']},
 jake:{ancho:9,alto:20,manga:V,mano:B,
  cabeza:['..VVVVV..','.VVVBVVV.','..BBBBBBB','..BBBNBB.','..BBBBBBB','..BRRRR..','...BBB...'],
  tronco:['..VVBVV..','.VVVBVVV.','.VVVRVVV.','.VVVBVVV.','.VVVVVVV.','.BVVBVVB.','..BBBBB..'],
  troncoA:['..VVBVV..','.VVVBVVV.','.VVVRVVVB','BVVVBVVV.','..VVVVV..','..VVBVV..','..BBBBB..'],
  quieto:['..RR.RR..','..RR.RR..','..RR.RR..','..RR.RR..','..RR.RR..','..BB.BBB.'],
  anda1:['..RRRRR..','.RRR.RRR.','.RR...RR.','.RR...RR.','RR.....RR','BBB....BBB'.slice(0,9)],
  anda2:['...RRR...','...RRR...','...RRR...','...RRR...','...RRR...','...BBBB..'],
  salto:['.RRRRRRR.','RRR...RRR','BB.....BB','.........','.........','.........']}
};
const GATEA={
 a:['.........VV.','.BBBBBBBVVRR','BBBBBBBBVRNR','VBBBBBBB.RR.','VV.VV..BB...','.V..V..B.B..','BB.BB..R..R.'],
 b:['.........VV.','.BBBBBBBVVRR','BBBBBBBBVRNR','VBBBBBBB.RR.','.VVV...BB...','V..V...BB...','B..B..R..R..']
};
const NADA={
 a:['.........RRR..','........RRRBB.','.VBVBVBVRBNNB.','RRVBVBVBVBBBB.','RR.BVBVB..BB..','.RR...BB......','BB.....BB.....'],
 b:['.........RRR..','........RRRBB.','.VBVBVBVRBNNB.','RRVBVBVBVBBBBB','BRR.VBVBB...BB','BB............','..............']
};
function pintaPersonaje(nombre,x,y,pose,mira,t){
 const d=DIBUJOS[nombre],P=Pantalla,izq=mira<0,a=(t>>3)%2;
 if(pose==='gatea'){const g=GATEA[a?'a':'b'];P.conBorde(g,x-6,y-g.length,izq);return}
 if(pose==='nada'){const g=NADA[(t>>4)%2?'a':'b'];P.conBorde(g,x-7,y-g.length,izq);return}
 let tronco=d.tronco,pier=d.quieto;
 if(pose==='empuja'){tronco=(t>>4)%2?d.troncoA:d.tronco;pier=(t>>4)%2?d.anda1:d.quieto}
 if(pose==='anda'){tronco=a?d.troncoA:d.tronco;pier=a?d.anda1:d.anda2}
 if(pose==='salto'){pier=d.salto;tronco=d.troncoA}
 if(pose==='carga')pier=a?d.anda1:d.anda2;
 if(pose==='sube'||pose==='cuelga')pier=pose==='sube'&&a?d.anda2:d.quieto;
 if(d.troncoC&&(pose==='sube'||pose==='cuelga'||pose==='carga'))tronco=d.troncoC;
 const filas=[...d.cabeza,...tronco,...pier],x0=Math.round(x-d.ancho/2),y0=Math.round(y-filas.length);
 P.conBorde(filas,x0,y0,izq);
 if(pose==='sube'||pose==='cuelga'||pose==='carga'){const s=pose==='sube'?(a?3:0):0,w=d.ancho;
  for(const [k,o] of[[0,s],[w-1,3*(pose==='sube')-s]]){P.rect(x0+k,y0+o,1,d.cabeza.length+2-o,d.manga);P.rect(x0+k,y0+o-1,1,2,d.mano)}}
}

/* Un Goonie se mueve por plantas, escaleras, postes y agarres que describe cada fase. */
const PASO=.55, SALTO=1.7, GRAV=.1;
class Goonie{
 constructor(nombre,x,y,mira=1){this.nombre=nombre;this.x0=x;this.y0=y;this.alto=DIBUJOS[nombre].alto;this.mira=mira;this.t=0;this.reaparece()}
 reaparece(){this.x=this.x0;this.y=this.y0;this.vx=this.vy=0;this.est='suelo';this.ref=null;this.mueve=false;this.gracia=70}
 get cuerpo(){return this.est==='gatea'||this.est==='nada'?7:this.alto-1}
 get vivo(){return this.est!=='muere'&&this.est!=='fuera'}
 muere(){if(!this.vivo||this.gracia>0)return false;this.est='muere';this.ref=null;this.tm=0;Sonido.toca('muere');return true}
 anda(dx,m){const [a,b]=m.limites(this);const n=Math.max(a,Math.min(b,this.x+dx));const choca=n!==this.x+dx;this.x=n;return choca}
 paso(e,m){
  this.mueve=false;if(this.gracia>0)this.gracia--;
  switch(this.est){
  case 'suelo':case 'gatea':{
   const agachado=m.hueco?.(this);this.est=agachado?'gatea':'suelo';
   if(!agachado){
    const cerca=(l,f)=>l.filter(f).sort((a,b)=>Math.abs(a.x-this.x)-Math.abs(b.x-this.x))[0];
    if(e.abajo){
     const q=cerca([...m.escaleras,...m.postes],s=>Math.abs(s.x-this.x)<=5&&this.y>=s.y0&&this.y<s.y1&&(s.poste||this.y===s.y0));
     if(q&&q.poste){this.est='poste';this.ref=q;this.x=q.x;return}
     if(q&&(!q.baja||q.baja())&&(!q.puede||q.puede(this))){this.est='escalera';this.ref=q;this.x=q.x;this.y+=.5;return}
     if(q)m.cerrada?.(q,this);else if(!e.x&&m.descuelga?.(this))return;
    }
    if(e.arriba){
     const q=cerca(m.escaleras,s=>Math.abs(s.x-this.x)<=3&&this.y===s.y1);
     if(q&&q.puede&&!q.puede(this)){m.cerrada?.(q,this);return}
     if(q){this.est='escalera';this.ref=q;this.x=q.x;this.y-=.5;return}
    }
    /* arriba trepa y usa cosas; solo el botón Saltar (o la flecha del teclado) salta */
    if(e.saltaP||e.saltoP){
     if(m.usa?.(this,e))return;
     if(e.saltoP){this.est='aire';this.vy=-SALTO;this.vx=e.x*PASO;this.suelo=this.y;if(e.x)this.mira=e.x;Sonido.toca('salto');return}
    }
   }
   if(e.x){this.mira=e.x;this.mueve=true;this.t++;const v=(agachado?PASO*.75:PASO)*(m.cuesta?.(e.x,this)??1);if(this.anda(e.x*v,m))m.choca?.(this);if(this.t%16===0)Sonido.toca('paso')}
   /* fases con plataformas: al salirse del borde, cae */
   if(m.plataformas&&!m.pisos.includes(this.y)&&!this.sobre(m,this.y)){this.est='aire';this.vy=0;this.vx=e.x*PASO*.7}
   break}
  case 'aire':{
   const y0=this.y;this.anda(this.vx,m);this.y+=this.vy;this.vy+=GRAV;
   if(m.plataformas){
    this.suelo=m.pisos.find(p=>p>=y0-.01);
    const p=this.vy>0&&m.plataformas.find(p=>p.y>=y0&&p.y<=this.y&&this.x>=p.x0-2&&this.x<=p.x1+2);
    if(p){this.y=p.y;this.est='suelo';this.soltado=null;break}}
   const g=m.agarres.find(g=>Math.abs(g.x-this.x)<=5&&g.suelo===this.suelo&&Math.abs(this.y-this.alto-g.y)<=2.2&&!g.de);
   if(g&&this.soltado!==g){this.est='cuelga';this.ref=g;g.de=this;this.x=g.x;this.y=g.y+this.alto;return}
   if(this.y>=this.suelo&&this.vy>0){this.y=this.suelo;this.est='suelo';this.soltado=null}
   break}
  case 'cuelga':
   this.t++;if(e.abajo||e.xP){this.soltado=this.ref;this.ref.de=null;this.ref=null;this.est='aire';this.vy=0;this.vx=e.abajo?0:e.x*PASO;if(e.x)this.mira=e.x}
   break;
  /* sujeta un mecanismo a ras de suelo: sigue ahí aunque se cambie de personaje */
  case 'agarra':
   this.t++;
   /* timón: izquierda y derecha mandan, arriba lo centra y solo abajo lo suelta */
   if(this.ref.gira){if(e.xP)this.ref.gira(e.x);else if(e.saltaP)this.ref.gira(0);if(e.abajo&&!e.x){this.ref.de=null;this.ref=null;this.est='suelo'}break}
   if(e.abajo||e.xP){this.ref.de=null;this.ref=null;this.est='suelo';if(e.x)this.mira=e.x}
   break;
  case 'nada':{
   const d=(e.abajo?1:0)-(e.arriba?1:0);this.t++;if(e.x)this.mira=e.x;
   this.vx+=(e.x*.42-this.vx)*.2;this.vy+=((d?d*.65:-.12)-this.vy)*.2;m.nada(this,this.x+this.vx,this.y+this.vy);
   if(e.arriba)m.saleDelAgua(this);
   break}
  /* gancho de Data: sale el cable, se engancha y lo sube; o cruza un hueco balanceándose */
  case 'gancho':
   this.t++;if(e.abajo&&!e.x){this.est='aire';this.ref=null;this.vx=this.vy=0;break}
   if(++this.k>5&&(this.y-=1.2)<=this.ref.y0){this.y=this.ref.y0;this.est='suelo';this.ref=null}
   break;
  case 'vuela':{
   const v=this.ref,q=Math.min(1,++this.k/v.dura);this.t++;this.x=v.x0+(v.x1-v.x0)*(1-Math.cos(q*Math.PI))/2;this.y=v.y+9*Math.sin(q*Math.PI);
   if(q===1){this.x=v.x1;this.y=v.y;this.est='suelo';this.ref=null}
   break}
  case 'poste':
   this.t++;this.y+=1.05;if(this.y>=this.ref.y1){this.y=this.ref.y1;this.est='suelo';this.ref=null}
   break;
  case 'escalera':{
   const s=this.ref,d=(e.abajo?1:0)-(e.arriba?1:0);if(!d){m.mojado?.(this);break}
   this.t++;this.mueve=true;let y=this.y+d*.62;
   if(d<0&&s.sube&&!s.sube())y=Math.max(y,Math.min(this.y,(s.tope??s.y0)+5+this.alto));
   this.y=y;if(m.mojado?.(this))break;
   if(this.y<=s.y0){this.y=s.y0;this.est='suelo';this.ref=null}else if(this.y>=s.y1){this.y=s.y1;this.est='suelo';this.ref=null}
   break}
  }
 }
 sobre(m,y){return m.plataformas.some(p=>p.y===y&&this.x>=p.x0-2&&this.x<=p.x1+2)}
 suelta(){if(this.ref?.de===this)this.ref.de=null;this.ref=null}
 pinta(){
  if(this.est==='fuera')return;
  if(this.est==='muere'){const k=this.tm;if(k<50||k%6<3)pintaPersonaje(this.nombre,this.x+(k%8<4?-1:1)*(k<40?1:0),this.y-Math.sin(Math.min(k,40)/40*Math.PI)*10,'salto',k%12<6?1:-1,0);return}
  if(this.gracia>0&&this.gracia%8<3)return;
  const pose={suelo:this.carga?this.mueve?'carga':'cuelga':this.apoya?'empuja':this.mueve?'anda':'quieto',gatea:'gatea',aire:'salto',cuelga:'cuelga',poste:'cuelga',escalera:'sube',nada:'nada',agarra:'empuja',gancho:'cuelga',vuela:'cuelga'}[this.est];
  pintaPersonaje(this.nombre,this.x,this.y,pose,this.mira,this.t);
 }
}
const tocan=(a,b,ax=5)=>Math.abs(a.x-b.x)<ax&&a.y>b.y-b.cuerpo&&b.y>a.y-a.cuerpo;
