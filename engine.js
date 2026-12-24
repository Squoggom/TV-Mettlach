// Feldkoordinaten in Metern: x 0–9 (links–rechts), y 0 = Netz, 9 = Grundlinie, negativ = Gegner
const VB=(()=>{
const SEQ=['Z','A1','M1','D','A2','M2'];
const NAME={Z:'Zuspieler',D:'Diagonal',A1:'Außen 1',A2:'Außen 2',M1:'Mitte 1',M2:'Mitte 2',L:'Libero'};
const COL={Z:'#ffd23f',D:'#e23b4e',A1:'#2f6fe4',A2:'#2f6fe4',M1:'#2fa35a',M2:'#2fa35a',L:'#ffffff',O:'#8b93a3'};
const INK={Z:'#1a1a2e',L:'#1a1a2e',D:'#fff',A1:'#fff',A2:'#fff',M1:'#fff',M2:'#fff'};
const GRID={4:[1.6,2.4],3:[4.5,2.4],2:[7.4,2.4],5:[1.6,6.8],6:[4.5,6.8],1:[7.4,6.8]};
const BASE={4:[1.8,1.1],3:[4.5,1.1],2:[7.2,1.1],5:[1.7,4.8],6:[4.5,7.9],1:[7.3,4.8]};
const PAIRS=[[4,3],[3,2],[5,6],[6,1],[4,5],[3,6],[2,1]];
// Wer steht (nach Rotationsfolge) wo? z = Position des Zuspielers
function lineup(z,mode){ // mode: 'pure' ohne Libero, 'rec' Annahme, 'srv' eigener Aufschlag
  const o={};SEQ.forEach((id,i)=>{let p=(z-1+i)%6+1;
    if(id[0]=='M'&&mode!='pure'&&(p==5||p==6||(p==1&&mode=='rec')))id='L';o[p]=id});return o}
const inv=o=>Object.fromEntries(Object.entries(o).map(([p,i])=>[i,+p]));
const place=(lu,g)=>Object.fromEntries(Object.entries(lu).map(([p,i])=>[i,g[p]]));
// Zielzonen im Spiel
function base(z,mode){const lu=lineup(z,mode),o={};
  for(const p in lu){const id=lu[p],f=p>=2&&p<=4,k=id[0];
    o[k=='A'?(f?4:6):k=='M'?(f?3:5):k=='L'?5:(f?2:1)]=id}return o}
const REC={
 1:{D:[.8,2.2],M1:[3,1.4],A1:[7.1,5.9],A2:[1.7,6.3],L:[4.4,6.7],Z:[8.5,7]},
 6:{A2:[1.6,5.7],D:[4.8,1.3],M1:[7,1.4],L:[4.4,6.5],Z:[5.8,2.5],A1:[7.4,6.1]},
 5:{M2:[.7,1.4],A2:[1.8,5.7],D:[8.2,1.6],Z:[1.0,2.9],A1:[4.5,6.5],L:[7.4,6.2]},
 4:{Z:[.6,1.3],M2:[1.75,1.5],A2:[2.2,5.6],A1:[4.0,6.5],L:[6.0,6.5],D:[7.9,5.9]},
 3:{A1:[1.5,5.6],Z:[5.6,1.2],M2:[7,1.4],L:[3.6,6.5],D:[5.7,6.5],A2:[7.7,5.9]},
 2:{M1:[.7,1.4],A1:[1.7,5.6],Z:[6.3,1.2],D:[3.7,6.5],A2:[5.7,6.5],L:[7.7,5.9]}};
const RCV={1:'L',6:'A1',5:'A1',4:'L',3:'D',2:'A2'}, AIM={1:'l',6:'r',5:'m',4:'l',3:'p',2:'l'};
const TXT={
 1:'Z steht hinten rechts hinter A1 und läuft rechts an A1 vorbei ans Netz. A1, A2 und L nehmen zu dritt an. L steht bis zum Aufschlag noch in der Mitte.',
 6:'Z steht direkt hinter D am Netz und hat nur zwei Schritte. A1, A2 und L nehmen zu dritt an.',
 5:'Z versteckt sich links hinter M2 und läuft am Netz entlang nach rechts. A1, A2 und L nehmen zu dritt an.',
 4:'Z ist vorne und startet links am Netz. D ist hinten und hilft mit: Viererriegel. L muss bis zum Aufschlag rechts von A1 stehen.',
 3:'Z steht vorne schon richtig. D ist hinten und hilft mit: Viererriegel.',
 2:'Z steht vorne rechts schon richtig, M1 startet links am Netz. D hilft hinten mit: Viererriegel.'};
const SP=[6,1.1];
function hitters(z){const b=base(z,'rec'),lu=inv(lineup(z,'rec'));
  const back=lu.D==1||lu.D>4;return z==1?{l:'D',m:'M1',r:'A1',back}:{l:b[4],m:b[3],r:'D',back}}
function receive(z){const lu=lineup(z,'rec'),r=REC[z],h=hitters(z),b=base(z,'rec'),bi=place(b,BASE),R=RCV[z],t=AIM[z];
  const rp=[r[R][0],r[R][1]-.5], spot={l:[1,1.4],m:[4.4,1.25],r:h.back?[7.2,3.4]:[8.1,1.4],p:[4.6,3.8]};const ba=b[6];h.p=ba;
  const hp=spot[t],Hn=h[t];
  const s3={Z:[...SP]};for(const k of 'lmrp')s3[h[k]]=[...spot[k],0,.75];
  s3.L=[2.6,4.7,.1,.9];
  const s2={Z:[...SP,.35,1.8]};s2[h.m]=[4,2.4,.5,1.6];s2.L=[1.9,5,1.55,1.6];s2[ba]=[4.5,6.3,1.55,1.4];
  if(h.l!=R)s2[h.l]=[.9,3.6,1.5,1.2];if(h.r!=R)s2[h.r]=h.back?[z==2?5.4:7.4,4.7,1.5,1.2]:[8.4,3.4,1.5,1.2];
  const via={l:`${Hn} greift über links an.`,m:`${Hn} kommt als Aufsteiger über die Mitte.`,r:`${Hn} greift über rechts an.`,p:`${Hn} greift als Pipe von der 6 aus an.`}[t];
  const f=b[2],k=b[1];
  return[
   {k:'Aufstellung',txt:TXT[z],dur:5,from:place(lu,GRID),to:r,t0:.5,md:1.2,ov:1,num:lu,hl:['Z'],quiet:1},
   {k:'Annahme',txt:`${z==3||z==2?'Z wartet schon am Netz.':'Erst wenn der Gegner den Ball geschlagen hat, läuft Z los.'} ${R} nimmt an. Danach geht L sofort auf die 5 und ${ba} auf die 6.`,dur:3.2,to:s2,
    ball:[{a:[5.5,-3.6],b:rp,t0:.3,t1:1.5,h:1.6},{a:rp,b:[SP[0],SP[1]-1.1],t0:1.5,t1:3.2,h:2.4}],pose:{[R]:['pass',1,2]}},
   {k:'Angriff',txt:`${via} ${t=='p'?'':`${ba} läuft zur Pipe von der 6 an.`} ${h.back?'D kommt hinten rechts.':''} L sichert von der 5.`.replace(/ +/g,' '),dur:3,to:s3,
    ball:[{a:[SP[0],SP[1]-1.1],b:[hp[0],hp[1]-1.2],t0:0,t1:1,h:t=='m'?.5:t=='p'?1.2:1.9},{a:[hp[0],hp[1]-1.2],b:[t=='l'?6:t=='r'?2:7,-3.6],t0:1,t1:1.5,h:0}],pose:{Z:['up',0,.5],[Hn]:['up',.75,1.5]}},
   {k:'Auf Position laufen',txt:z==1?`Jetzt tauschen: A1 läuft nach links, D nach rechts. Hinten L auf 5, ${b[6]} auf 6, Z auf 1.`:`Sofort auf die Grundposition: vorne ${b[4]}, ${b[3]}, ${f}. Hinten L auf 5, ${b[6]} auf 6, ${k} auf 1.`,dur:3,to:bi,t0:.1,md:1.4,floor:1},
   {k:'Endposition',txt:`So steht ihr am Ende: ${b[6]} lang auf 6, L auf 5 und ${k} auf 1 für die kurzen Bälle. Vorne ${b[4]}, ${b[3]}, ${f}.`,dur:4,to:bi,md:.01,zones:[5,6,1],floor:1}]}
function serve(z){const lu=lineup(z,'srv'),S=lu[1],b=base(z,'srv'),bi=place(b,BASE);
  const st=place(lu,{4:[2.2,1.5],3:[4.5,1.4],2:[6.8,1.5],5:[2,5],6:[4.5,6.4],1:[7.4,10]});
  const to={};for(const i in bi)to[i]=[...bi[i],i==S?1:.75,i==S?1.5:1.3];
  const sb={[S]:b[1]==S?1:b[6]==S?6:5}[S];
  return[
   {k:'Vor dem Aufschlag',txt:`${S} schlägt auf. Alle anderen stehen in Rotationsfolge.`,dur:3.6,from:place(lineup(z,'srv'),GRID),to:st,t0:.3,md:1.1,num:lu},
   {k:'Ball geschlagen: tauschen',txt:`Mit dem Schlag laufen alle auf ihre Position. ${S} läuft ins Feld auf die ${sb}.`,dur:3,to,floor:1,
    ball:[{a:[7.4,8.7],b:[3,-3.6],t0:.6,t1:2,h:2.2}],pose:{[S]:['up',.2,1]}},
   {k:'Bereit',txt:S[0]=='M'?`${S} darf nach dem eigenen Aufschlag hinten auf 5 weiterspielen. L kommt für ${S}, sobald der Aufschlag verloren ist.`:`Vorne ${b[4]}, ${b[3]}, ${b[2]}. Hinten ${b[5]} auf 5, ${b[6]} auf 6, ${b[1]} auf 1.`,dur:3.6,to:bi,floor:1}]}
function defend(z){const b=base(z,'rec'),P=g=>place(b,g);
  const R={4:[2.4,3.2],3:[6.9,1.05],2:[8.1,1.05],5:[1.5,5.5],6:[4.3,8.2],1:[8,4.7]},
        L={4:[.9,1.05],3:[2.1,1.05],2:[6.6,3.2],5:[1,4.7],6:[4.7,8.2],1:[7.5,5.5]};
  const oR=[[7.6,-1.2,'up']],oL=[[1.5,-1.2,'up']];
  return[
   {k:'Grundposition',txt:`${b[6]} steht auf 6 lang. ${b[5]} auf 5 und ${b[1]} auf 1 holen die kurzen Bälle.`,dur:4.6,from:P(BASE),to:P(BASE),zones:[5,6,1],floor:1},
   {k:'Angriff auf unserer rechten Seite',txt:`${b[2]} und ${b[3]} blocken. ${b[4]} löst sich vom Netz. 1 rückt an die Linie, 5 deckt diagonal, 6 bleibt lang.`,dur:4.4,to:P(R),t0:.3,md:1.1,opp:oR,floor:1},
   {k:'Kurz hinter den Block',txt:`Den Lob hinter den Block holt ${b[1]} von der 1.`,dur:3.2,to:{[b[1]]:[7.4,3.3,.7,.8]},opp:oR,zones:[1],hl:[b[1]],
    ball:[{a:[7.6,-1.9],b:[7.3,2.8],t0:.4,t1:1.7,h:1.3},{a:[7.3,2.8],b:[6,.2],t0:1.7,t1:2.9,h:2}],pose:{[b[2]]:['up',.2,1],[b[3]]:['up',.2,1],[b[1]]:['pass',1.4,2.2]}},
   {k:'Angriff auf unserer linken Seite',txt:`Alles gespiegelt: ${b[4]} und ${b[3]} blocken, ${b[2]} löst sich. 5 rückt an die Linie, 1 deckt diagonal.`,dur:4.4,to:P(L),t0:.3,md:1.2,opp:oL,floor:1},
   {k:'Kurz hinter den Block',txt:`Diesmal holt ${b[5]} von der 5 den kurzen Ball.`,dur:3.2,to:{[b[5]]:[1.7,3.3,.7,.8]},opp:oL,zones:[5],hl:[b[5]],
    ball:[{a:[1.5,-1.9],b:[1.9,2.8],t0:.4,t1:1.7,h:1.3},{a:[1.9,2.8],b:[6,.2],t0:1.7,t1:2.9,h:2}],pose:{[b[4]]:['up',.2,1],[b[3]]:['up',.2,1],[b[5]]:['pass',1.4,2.2]}},
   {k:'Lang in die Ecke',txt:`Lange Bälle gehören ${b[6]} auf der 6, von Ecke zu Ecke.`,dur:3.2,to:{...P(L),[b[6]]:[7,8.4,.6,.8]},t0:0,md:.4,opp:oL,zones:[6],hl:[b[6]],
    ball:[{a:[1.5,-1.9],b:[7.2,7.7],t0:.4,t1:1.6,h:1.6},{a:[7.2,7.7],b:[6,.2],t0:1.6,t1:3,h:2.4}],pose:{[b[6]]:['pass',1.3,2]}}]}
function rotate(z){const a=[];let p=z;
  a.push({k:'Startaufstellung',txt:'Z und D stehen sich immer diagonal gegenüber, genauso A1 und A2 sowie M1 und M2.',dur:4.4,from:place(lineup(z,'pure'),GRID),to:place(lineup(z,'pure'),GRID),num:lineup(z,'pure'),diag:1});
  for(let i=0;i<6;i++){p=p==1?6:p-1;const lu=lineup(p,'pure');
    a.push({k:`Läufer ${p}`,txt:i==0?'Aufschlag zurückgewonnen: Alle rücken eine Position im Uhrzeigersinn weiter.':`Z steht auf ${p}, also Läufer ${p}. ${lu[1]} schlägt auf.`,dur:i==0?3:2.1,to:place(lu,GRID),t0:.2,md:.9,num:lu,hl:['Z'],z:p})}
  return a}
function libero(z){const lu=lineup(z,'pure'),l2=lineup(z,'rec');
  return[{k:'Der Libero',txt:'L ersetzt hinten immer den Mittelblocker. Rückt die Mitte nach vorne auf die 4, geht L wieder raus.',dur:4.6,from:place(lu,GRID),to:place(l2,GRID),t0:.9,md:.8,num:l2,hl:['L']}]}
function overlap(z){return[
  {k:'Links und rechts',txt:'Entscheidend sind nur die direkten Nachbarn: 4 links von 3, 3 links von 2. Genauso 5, 6 und 1.',dur:5,from:place(lineup(z,'rec'),GRID),to:place(lineup(z,'rec'),GRID),num:lineup(z,'rec'),ov:'h'},
  {k:'Vorne und hinten',txt:'Und: 4 steht vor 5, 3 vor 6, 2 vor 1. Das gilt, bis der Gegner den Ball schlägt. Danach dürfen alle laufen.',dur:5.4,to:place(lineup(z,'rec'),GRID),num:lineup(z,'rec'),ov:'v'}]}
const build=(m,z)=>resolve({rec:receive,srv:serve,def:defend,rot:rotate,lib:libero,ov:overlap}[m](z));
function resolve(st){let cur=null;for(const s of st){s.A=s.from||cur;s.B={};
  const all=s.full||Object.keys(s.to).length>=6;
  for(const i in s.A)if(!all||s.to[i])s.B[i]=(s.to[i]||s.A[i]).slice(0,2);
  for(const i in s.to)s.B[i]=s.to[i].slice(0,2);cur=s.B}return st}
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=t=>t<.5?2*t*t:1-(2-2*t)**2/2;
function at(s,t){const o={};for(const i of new Set([...Object.keys(s.A),...Object.keys(s.B)])){
   const a=s.A[i],b=s.B[i],v=s.to[i]||[],t0=v[2]??s.t0??0,md=v[3]??s.md??1,u=clamp((t-t0)/md);
   if(!a){o[i]={x:b[0],y:b[1],al:u};continue}if(!b){o[i]={x:a[0],y:a[1],al:1-u};continue}
   const e=ease(u),d=Math.hypot(b[0]-a[0],b[1]-a[1]);
   o[i]={x:a[0]+(b[0]-a[0])*e,y:a[1]+(b[1]-a[1])*e,al:1,run:u>0&&u<1&&d>.3,d,u}}
  let ball=null;for(const g of s.ball||[])if(t>=g.t0&&t<=g.t1+1e-6){const u=(t-g.t0)/(g.t1-g.t0);
    ball={x:g.a[0]+(g.b[0]-g.a[0])*u,y:g.a[1]+(g.b[1]-g.a[1])*u,h:4*g.h*u*(1-u)}}
  return{p:o,ball}}
// ---------- Zeichnen ----------
const VW=11,VH=14.1;let floorC=null,floorK='';
function floor(w){if(floorK==w)return floorC;const c=document.createElement('canvas'),S=w/VW,h=Math.round(VH*S);c.width=w;c.height=h;
  const g=c.getContext('2d'),X=x=>Math.round((x+1)*S),Y=y=>Math.round((y+3.6)*S),R=(x,y,a,b,f)=>{g.fillStyle=f;g.fillRect(X(x),Y(y),X(x+a)-X(x),Y(y+b)-Y(y))};
  R(-1,-3.6,11,14.1,'#17495f');
  for(let i=0;i<40;i++)R(-1+(i*37%110)/10,-3.6+(i*53%141)/10,.16,.08,'#1c556d');
  R(0,-3.6,9,12.6,'#e98f52');R(0,-3,9,6,'#df7c3f');
  for(let r=0;r<21;r++)for(let k=0;k<3;k++)R(((r*2.7+k*3.1)%8.2),-3.5+r*.6,.7,.05,'rgba(120,50,10,.13)');
  const W='#fff6e6',l=.09;R(0,-3.6,l,12.6,W);R(9-l,-3.6,l,12.6,W);R(0,9-l,9,l,W);R(0,3-l,9,l,W);R(0,-3,9,l,W);
  floorC=c;floorK=w;return c}
function net(g,X,Y,S){g.fillStyle='rgba(60,20,0,.22)';g.fillRect(X(-.4),Y(.05),9.8*S,.22*S);
  g.fillStyle='rgba(20,24,40,.55)';g.fillRect(X(-.4),Y(-.5),9.8*S,.55*S);
  g.fillStyle='rgba(255,255,255,.28)';const q=.22*S;for(let x=0;x<9.8*S;x+=q)g.fillRect(X(-.4)+x,Y(-.5),Math.max(1,S*.025),.55*S);
  g.fillRect(X(-.4),Y(-.25),9.8*S,Math.max(1,S*.025));
  g.fillStyle='#fff6e6';g.fillRect(X(-.4),Y(-.6),9.8*S,.13*S);
  g.fillStyle='#ffd23f';for(const x of[-.5,9.32])g.fillRect(X(x),Y(-.9),.18*S,1.15*S);
  g.fillStyle='#e23b4e';for(const x of[.0,8.93])for(let i=0;i<3;i++)g.fillRect(X(x),Y(-1.2+i*.24),.07*S,.12*S)}
const SKIN='#f3c49a',HAIR={Z:'#5b3420',D:'#23202e',A1:'#a8552a',A2:'#e0b050',M1:'#2b2230',M2:'#7a4a28',L:'#c4622d',O:'#444a58'};
function sprite(g,id,px,x,y,o={}){ // x,y = Füße, Raster 14×16
  const c=COL[id]||COL.O,k='#1a1a2e',r=(a,b,w,h,f)=>{g.fillStyle=f;g.fillRect(Math.round(x+(a-7)*px),Math.round(y+(b-16)*px),Math.ceil(w*px),Math.ceil(h*px))};
  g.fillStyle='rgba(60,20,0,.28)';g.beginPath();g.ellipse(x,y,px*6,px*1.8,0,0,7);g.fill();
  const j=o.pose=='up'?-3:0;y+=j*px;const f=o.run?Math.floor(o.t*9)%2:-1;
  const La=f==0?1:0,Lb=f==1?1:0;
  r(3,13,3,3-La,k);r(8,13,3,3-Lb,k);r(4,12,2,3-La,SKIN);r(8,12,2,3-Lb,SKIN);r(3.6,15-La,2.6,1,'#fff');r(7.8,15-Lb,2.6,1,'#fff');
  if(o.pose=='up'){r(0,-1,3,8,k);r(11,-1,3,8,k);r(.7,-.3,1.6,7,SKIN);r(11.7,-.3,1.6,7,SKIN)}
  else if(o.pose=='pass'){r(-1,7,3,5,k);r(12,7,3,5,k);r(-.4,7.6,2,4,SKIN);r(12.4,7.6,2,4,SKIN)}
  else{r(0,6,3,6,k);r(11,6,3,6,k);r(.7,6.6,1.8,4.8,SKIN);r(11.5,6.6,1.8,4.8,SKIN)}
  r(1.4,4.6,11.2,8.8,k);r(2,5.2,10,6.4,c);r(2,11.4,10,1.5,'#2c2f4a');r(2,5.2,10,.8,'rgba(255,255,255,.3)');
  r(3.4,-.6,7.2,6,k);r(4,0,6,4.8,o.front?SKIN:HAIR[id]||HAIR.O);
  if(o.front){r(4,0,6,1.7,HAIR.O);r(5.2,2.6,.9,1,k);r(7.9,2.6,.9,1,k)}else r(4,0,6,1,'rgba(255,255,255,.18)');
  if(INK[id]){g.fillStyle=INK[id];g.font=`700 ${px*6.4}px "Atkinson Hyperlegible",Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(id,x,y-px*7.4)}}
function draw(g,w,s,t,o={}){const S=w/VW,X=x=>(x+1)*S,Y=y=>(y+3.6)*S,st=at(s,t),px=S*.082,F=o.focus,P=st.p,pos=s.num?inv(s.num):{};
  const mine=i=>!F||i==F;g.save();if(o.oy)g.translate(o.ox||0,o.oy);g.beginPath();g.rect(0,0,w,VH*S);g.clip();
  g.drawImage(floor(w),0,0);
  const Z={5:[0,1.7,4.5,4.6,'#ffffff'],1:[4.5,1.7,4.5,4.6,'#ffd23f'],6:[0,6.3,9,2.7,'#2f6fe4']};
  for(const z of s.zones||[]){const q=Z[z];g.globalAlpha=.3+.08*Math.sin(t*4);g.fillStyle=q[4];g.fillRect(X(q[0]),Y(q[1]),q[2]*S,q[3]*S)}g.globalAlpha=1;
  if(s.floor||s.zones){g.globalAlpha=.55;g.fillStyle='#7a3410';g.font=`400 ${S*1.15}px "Jersey 10",Arial`;g.textAlign='center';g.textBaseline='middle';
    const q={5:[.6,6],6:[4.5,8.6],1:[8.4,6],4:[.6,2.5],3:[4.5,2.5],2:[8.4,2.5]};for(const n in q)g.fillText(n,X(q[n][0]),Y(q[n][1]));g.globalAlpha=1}
  const line=(a,b,c,W,d)=>{g.strokeStyle=c;g.lineWidth=W;g.setLineDash(d||[]);g.beginPath();g.moveTo(X(a.x),Y(a.y-.45));g.lineTo(X(b.x),Y(b.y-.45));g.stroke();g.setLineDash([])};
  const by=n=>P[s.num?.[n]];
  if(s.ov)PAIRS.forEach(([a,b],i)=>{if((s.ov=='h'&&i>3)||(s.ov=='v'&&i<4))return;g.globalAlpha=.9;line(by(a),by(b),i>3?'#fff6e6':'#1a1a2e',S*.08,[S*.2,S*.14]);g.globalAlpha=1});
  if(s.diag)for(const[a,b]of[['Z','D'],['A1','A2'],['M1','M2']])line(P[a],P[b],COL[a],S*.12);
  if(!s.quiet)for(const i in P){const a=s.A[i],b=s.B[i];if(!a||!b||P[i].d<.7||!mine(i))continue;const al=1;
    g.globalAlpha=.85*al;line({x:a[0],y:a[1]+.4},{x:b[0],y:b[1]+.4},i=='L'?'#fff':COL[i],S*.09,[S*.09,S*.15]);g.globalAlpha=1}
  for(const q of s.opp||[])sprite(g,'O',px,X(q[0]),Y(q[1]),{front:1,pose:q[2]});
  const ids=Object.keys(P).sort((a,b)=>P[a].y-P[b].y);let nd=0;
  net(g,X,Y,S);
  for(const i of ids){const p=P[i];if(p.al<=0)continue;const q=s.pose?.[i],on=q&&t>=q[1]&&t<=q[2];
    g.globalAlpha=p.al*(mine(i)?1:.35);
    if((F==i)||(!F&&s.hl?.includes(i))){g.strokeStyle='#fff';g.lineWidth=S*.08;g.beginPath();g.ellipse(X(p.x),Y(p.y),S*(.66+.05*Math.sin(t*6)),S*.26,0,0,7);g.stroke()}
    sprite(g,i,px,X(p.x),Y(p.y),{run:p.run,t,pose:on?q[0]:null});
    if(pos[i]){const a=S*.42,x=X(p.x)+S*.42,y=Y(p.y)-S*.22;g.fillStyle='#1a1a2e';g.fillRect(x,y,a,a);g.fillStyle='#fff';g.font=`700 ${S*.36}px "Atkinson Hyperlegible",Arial`;g.textAlign='center';g.textBaseline='middle';g.fillText(pos[i],x+a/2,y+a*.54)}
    g.globalAlpha=1}
  if(st.ball){const b=st.ball,r=S*(.2+b.h*.035),x=X(b.x),y=Y(b.y)-b.h*S*.45;g.fillStyle='rgba(60,20,0,.3)';g.beginPath();g.ellipse(X(b.x),Y(b.y)+S*.5,S*.2,S*.08,0,0,7);g.fill();
    const u=r/3.5,m=['.22222.','2211332','2113332','2133112','2331112','2331122','.22222.'],c={1:'#ffd23f',2:'#1a1a2e',3:'#fff'};
    m.forEach((R,j)=>[...R].forEach((v,i)=>{if(c[v]){g.fillStyle=c[v];g.fillRect(x+(i-3.5)*u,y+(j-3.5)*u,Math.ceil(u),Math.ceil(u))}}))}
  g.restore()}
// Prüft alle Annahmeaufstellungen auf Stellungsfehler
function check(){const e=[];for(const z in REC){const l=lineup(+z,'rec'),q=n=>REC[z][l[n]];
  for(const[a,b]of PAIRS.slice(0,4))if(!(q(b)[0]-q(a)[0]>=.4))e.push(['LR',z,a,b]);
  for(const[a,b]of PAIRS.slice(4))if(!(q(b)[1]-q(a)[1]>=.25))e.push(['VH',z,a,b])}return e}
return{build,draw,check,lineup,base,NAME,COL,INK,VW,VH,at}})();
if(typeof module!='undefined')module.exports=VB;
