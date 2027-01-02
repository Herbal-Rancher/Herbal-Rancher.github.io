// A profile walk cycle. Each foot plants under the hip and lifts on alternate beats.
window.createWellnessWalker=function(canvas){
 const ctx=canvas.getContext('2d'), PI=Math.PI;
 const team=[
 ['#8f492e','#54271b','#241824','#cf3e71','#7b1847','#331f37','#ffc896'],
 ['#cb8056','#894528','#462329','#10877f','#10435c','#132f47','#8ce3d2'],
 ['#f1b687','#bd7857','#201829','#9261c7','#4e2d81','#2b214c','#e4caff'],
 ['#e3a582','#a75e4d','#b9aaa7','#c14b4e','#85203d','#3d243e','#ffdec0'],
 ['#b06b42','#723c29','#211626','#336ab8','#233870','#172441','#86ddec'],
 ['#ca8054','#8c432a','#33202a','#bb4c7c','#682250','#39213c','#feb18d'],
 ['#6e3a27','#3f2019','#17131c','#8f375b','#4b1740','#302338','#f3aecc'],
 ['#98542f','#62321d','#211724','#176969','#093f46','#183a40','#8be2d0'],
 ['#bd744e','#754228','#272029','#946326','#624314','#382f30','#ffdb8c']
 ];
 const oval=(x,y,w,h,c,r=0)=>{ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,w,h,r,0,PI*2);ctx.fill()};
 const ink=(d,c)=>{ctx.fillStyle=c;ctx.fill(new Path2D(d))};
 const stroke=(d,c,w)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.stroke(new Path2D(d))};
 const blend=(a,b,x,y)=>{const g=ctx.createLinearGradient(x,0,y,0);g.addColorStop(0,a);g.addColorStop(1,b);return g};
 function pose(x,y,a,fn){ctx.save();ctx.translate(x,y);ctx.rotate(a);fn();ctx.restore()}
 return function draw(t,i,mode,name,mat=false){
 const [skin,shade,hair,top,dark,pants,accent]=team[i],q=t*2*PI, step=Math.cos(q), sway=Math.sin(q),bob=3*Math.cos(2*q);
 // Distinct athletic builds; body width changes are local to the limbs and torso
 // so exercise joint geometry and timing remain the same.
 const build=[1.12,1.06,1.00,1.08,1.04,1.10,1.19,1.14,1.07][i]||1;
 const active=mode==='work';
 ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,300,360);
 oval(149,322,101,10,'#a0655c22');oval(147,322,65,5,'#71353124');
 const pulse=(1-step)/2,alt=Math.sin(q),up=s=>Math.max(0,s*alt)**2;
 if(mat){
  stroke('M46 317 L41 344 M254 317 L259 344 M88 330 L88 349 M212 330 L212 349','#392638',6);
  oval(150,320,123,18,'#4a3047');oval(150,316,123,17,'#a34d70');oval(150,316,109,13,'#342338');
  ctx.translate(0,-7);
 }
 function link(a,b,r,R,col){
  const x=b[0]-a[0],y=b[1]-a[1],d=Math.hypot(x,y);
  pose(...a,Math.atan2(-x,y),()=>{
   ink('M'+(-r)+' 0 L'+(-R)+' '+d+' L'+R+' '+d+' L'+r+' 0Z',col);
   oval(0,0,r,r,col);oval(0,d,R,R,col);
  });
 }
 // Facial features use the same local coordinate system for every pose.
 function hairBack(front){
  const x=front?0:-15;
  if(i===0||i===6){
   pose(x-1,-19,.07*sway,()=>{
    oval(0,0,19,16,hair);
    for(let j=0;j<19;j++){
     const a=j*.33;
     oval(Math.cos(a)*15,Math.sin(a)*12,5.5+1.5*Math.cos(a*5),5,hair);
     stroke('M'+(Math.cos(a)*16)+' '+(Math.sin(a)*12)+'q-3 -3 1 -4','#f4bd8b35',1);
    }
   });
  }else if(i===1||i===5||i===8){
   pose(front?15:-13,-12,front?-.1:-.03+.12*sway,()=>{
    if(front)ctx.scale(-.8,1);
    ink('M0 0C-26 -12 -15 23 -34 39C-8 44 -13 12 2 8Z',hair);
    stroke('M-1 3Q-13 -2 -16 20Q-18 32 -26 36','#f0b69447',1.3);
    if(i===5||i===8)for(let j=0;j<9;j++)oval(-7-2*j-3*Math.sin(j*.65),4*j+3,7,6,hair);
    stroke('M-1 0L-4 7',accent,3);
   });
  }else if(i===2){
   oval(front?0:-7,2,front?22:14,18,hair);
   if(front)ink('M-20 -7Q-26 7 -20 19Q-10 22 19 19Q26 16 18 -10Z',hair);
  }else if(i===4||i===7){
   oval(x,-16,13,13,hair);stroke('M'+(x-8)+' -12q-3 -9 7 -13','#ffe0b542',1.6);
   stroke('M'+(x-7)+' -9q6 -5 12 -2',accent,2.5);
  }
 }
 function face(front){
  hairBack(front);
  const light=ctx.createRadialGradient(6,-4,2,4,-1,23);
  light.addColorStop(0,skin);light.addColorStop(.64,skin);light.addColorStop(1,shade);
  const brow=i===3?'#806060':'#391e26';
  function eye(x,y){
   pose(x,y,0,()=>{
    stroke('M-4 -4Q0 -6 4 -4',brow,1.35);
    ink('M-3 0Q0 -3 3 0Q0 2 -3 0','#fff7f0');
    oval(.4,0,1.65,1.8,'#311924');oval(1,-.65,.6,.6,'white');
    stroke('M-3 0Q0 -2.6 2.5 -.25L4 -1','#351824',.8);
   });
  }
  if(front){
   oval(0,-4,20.5,21,hair);
   for(const x of [-17,17]){oval(x,2,3.7,5.6,skin);oval(x,7,1.8,1.8,'#ffdf99')}
   ink('M-17 -5Q-18 -17 0 -19Q19 -19 17 -1Q17 10 8 16Q1 22 -7 17Q-18 11 -17 -5Z',light);
   ink('M-18 4Q-25 -18 -7 -23Q18 -30 19 2Q14 -9 6 -8Q-3 -9 -9 -16Q-9 -9 -18 4',hair);
   stroke('M-17 -9Q-11 -24 10 -17',i===3?'#f3e5dc':accent,2);
   for(const side of [-1,1]){
    pose(7.2*side,-1,0,()=>{ctx.scale(side,1);eye(0,0)});
    oval(side*10,5,4.5,2,'#db496a30');
   }
   stroke('M-.5 0L-1 4Q0 5 1 4',shade,1);
   ink('M-7 8Q0 9 7 8Q0 18 -7 8','#842d40');
   ink('M-5 8.4Q0 9 5 8.4Q0 13 -5 8.4','#fffaf1');
  }else{
   ink('M-13 -8Q-8 -25 12 -17Q19 -13 18 -3L22 3Q22 4 18 5Q19 13 14 17Q11 20 2 16L-11 6Z',light);
   ink('M-10 11C-23 6 -24 -14 -11 -21Q10 -30 18 -14L18 -9Q11 -17 4 -10L-3 1Q-8 0 -10 11Z',hair);
   stroke('M-17 -7Q-13 -23 8 -20',i===3?'#f4e2df':accent,2.3);
   stroke('M-17 -10Q-14 -22 0 -23','#ffffff48',1.3);
   if(i===5||i===8)for(let j=0;j<7;j++)oval(-14+j*4,-16-Math.sin(j*.5)*5,4.5,4.5,hair);
   oval(-5,2,4,5,skin);stroke('M-6 3Q-7 -1 -4 1',shade,1);
   oval(-5,7,2,2,'#ffda97');oval(-4.5,6.5,.65,.65,'#fff7ec');
   eye(13,-1.5);oval(9,5,4,2.3,'#da536033');
   ink('M10 7Q15 9 18.6 7Q17 14 10 7','#81253c');
   ink('M11 7.5Q15 9 18 7.6Q16 11 11 7.5','#fff5ee');
  }
 }
 const front=['Arm circles','Shoulder blade squeeze','Standing abdominal brace','Step jack','Side step','Cross-body knee lift'];
 if(front.includes(name)){
  const side=name==='Side step',jack=name==='Step jack',cross=name==='Cross-body knee lift',brace=name==='Standing abdominal brace',squeeze=name==='Shoulder blade squeeze';
  const shift=side?(mat?12:23)*alt:jack?10*alt:cross?-6*alt:0;
  const X=150+shift,Y=174+(jack||side?4*alt*alt:0);
 
  for(const s of [-1,1]){
   const reach=side?(mat?24:46):50;
   const foot=[150+s*22+s*up(s)*(jack||side?reach:0),310-(cross?76*up(s):(side||jack)&&s*alt>0?8*Math.abs(Math.sin(q*2)):0)];
   const knee=[(X+s*18+foot[0])/2-(cross?16*s*up(s):0),242-(cross?65*up(s):0)];
   const yoga=blend(pants,dark,X+s*18-12,X+s*18+12);
   link([X+s*15,Y],knee,16*build,10.5*build,yoga);link(knee,foot,10.5*build,6.3*build,pants);
   oval(knee[0]+(foot[0]-knee[0])*.33,knee[1]+(foot[1]-knee[1])*.33,10,Math.max(11,(foot[1]-knee[1])*.3),pants,-Math.atan2(foot[0]-knee[0],foot[1]-knee[1]));
   stroke('M'+(X+s*26)+' '+Y+' L'+(knee[0]+s*8)+' '+knee[1]+' L'+(foot[0]+s*4)+' '+foot[1],accent,1.45);
   oval(foot[0]+s*3,foot[1]+6,12,8,'#fff');oval(foot[0]+s*3,foot[1]+11,12,2,dark);oval(foot[0],foot[1]+3,5,1.8,top);
  }
  pose(X,Y,0,()=>{
   oval(0,0,30*build,21,pants);
   ink('M-8 -109H8V-93L18 -86L0 -70L-18 -86L-8 -93Z',skin);
   ctx.save();ctx.scale(build,1);
   ink('M-12 -91 Q0 -79 12 -91 L31 -84 Q34 -74 23 -39 L29 -7 Q0 -1 -29 -7 L-23 -39 Q-34 -74 -31 -84 Z',blend(dark,top,-25,20));
   stroke('M-26 -10 Q0 -6 26 -10','#da8fa9',2);
   ink('M-30 -76L-20 -61L-17 -24L-25 -18Z M30 -76L20 -61L17 -24L25 -18Z',dark);
   stroke('M-16 -88Q0 -66 16 -88',accent,2.1);
   stroke('M-26 -10Q0 -2 26 -10',accent,1.8);
   stroke('M9 -67h8M13 -71v8',accent,1.65);
   ctx.restore();
   pose(0,-116,0,()=>face(true));
  });
  for(const s of [-1,1]){
   const a=[X+s*(squeeze?31-6*pulse:29),Y-77];
   let b=[X+s*39,Y-37],f=[X+s*28,Y-12];
   if(jack){const angle=.23+2.3*alt**2; b=[a[0]+s*45*Math.sin(angle),a[1]+45*Math.cos(angle)];f=[a[0]+s*91*Math.sin(angle),a[1]+91*Math.cos(angle)]}
   if(squeeze){b=[X+s*(35+15*pulse),Y-34];f=[X+s*(25+39*pulse),Y-72]}
   if(name==='Arm circles'){b=[X+s*(73+3*step),Y-77+6*alt];f=[X+s*(118+6*step),Y-77+14*alt]}
   if(brace){b=[X+s*(40+pulse*3),Y-33];f=[X+s*(9+3*pulse),Y-30]}
   if(cross){const v=up(-s);b=[X+s*(49-55*v),Y-58+42*v];f=[X+s*(33-26*v),Y-98+37*v]}
   if(side)f=[X+s*16,Y-56];
   link(a,b,10.3*build,7.3*build,shade);link(b,f,7.3*build,4.8,skin);oval(...f,6,8,skin);
   link(a,[a[0]*.66+b[0]*.34,a[1]*.66+b[1]*.34],12*build,10.5*build,top);
   if(s===1)oval(f[0]*.8+b[0]*.2,f[1]*.8+b[1]*.2,5.6,5.6,pants);
  }
  if(brace){ctx.globalAlpha=.3+.6*pulse;oval(X,Y-31,18+pulse*4,10,'#ffd9a8');ctx.globalAlpha=1}
  return;
 }
 const squat=name==='Squat',calf=name==='Calf raise',lunge=name==='Supported reverse lunge',ext=name==='Standing hip extension',wall=name==='Wall push-up'||name==='Wall shoulder tap',tap=name==='Wall shoulder tap',box=name==='Shadowboxing',bounce=name==='Health bounce',heel=name==='Heel dig',high=name==='Standing knee lift';
 const walking=!name||name==='March'||name==='Rebounder march'||high;
 const bend=lunge?alt**2:pulse,tilt=wall?.15+(tap?0:.21*pulse):squat?.53*pulse:lunge?.1*bend:ext?.06:0;
 const base=wall?105:lunge?157:ext?139:148;
 const H=base+(wall?134*Math.sin(tilt):squat?-44*pulse:lunge?-8*bend:0);
 const hip=walking?176+bob:174+(squat?61*pulse:lunge?47*bend:calf?-15*pulse:bounce?12*pulse:wall?136*(1-Math.cos(tilt)):box?4:0);
 const head=hip-116*Math.cos(tilt);
 if(wall){stroke('M222 23V326','#b99185',7);stroke('M226 23V326','#fdf9f1',3)}
 if(lunge||ext||calf){stroke('M222 320 V127 H237 M236 320V129','#73465c',5);stroke('M214 127 H241','#4a2a42',9)}
 function leg(s){
  const lift=walking?up(s):0,x=H+s*5,y=hip;
  let ankleX=base+s*5,ankleY=310,rot=0;
  if(walking){ankleX+=lift*(high?32:active?13:8)-sway*s*6;ankleY-=lift*(high?60:mat?18:active?34:24);rot=lift*.12}
  if(lunge){ankleX-=96*up(s);ankleY-=23*up(s);rot=.92*up(s)}
  if(ext){ankleX-=51*up(s);ankleY-=14*up(s);rot=.3*up(s)}
  if(calf){rot=.52*pulse;ankleY-=12*pulse;ankleX+=8*pulse}
  if(heel){ankleX+=38*up(s);ankleY-=4*up(s);rot=-.43*up(s)}
  const dx=ankleX-x,dy=ankleY-y,d=Math.hypot(dx,dy);
  const h=Math.sqrt(Math.max(0,69*69-d*d/4)),kx=(x+ankleX)/2+h*dy/d,ky=(y+ankleY)/2-h*dx/d;
  const a=Math.atan2(x-kx,ky-y),b=Math.atan2(kx-ankleX,ankleY-ky);
  const fabric=s===1?blend(pants,dark,-19,25):pants;
  pose(x,y,a,()=>{
   ctx.scale(build,1);
   ink('M-18 -5 Q-28 10 -16 36 L-10 69 Q-3 77 10 70 Q20 37 18 12 Q17 -13 -1 -15 Z',fabric);
   if(s===1)ink('M-18 6Q-19 29 -11 46L-7 36Q-14 16 -12 4Z',top);
   if(s===1)stroke('M-14 2 Q-18 16 -9 58',accent,1.25);
  });
  pose(kx,ky,b,()=>{
   ctx.scale(build,1);
   ink('M-10 0 Q-16 21 -10 39 L-6 65 L6 65 Q6 45 10 8 Q12 -7 1 -9 Q-9 -9 -10 0',fabric);
   ink('M-6 61 L6 61 L6 71 L-6 71 Z','#fff6ed');
   if(s===1)stroke('M-9 6 Q-10 20 -6 39',accent,1.25);
  });
  pose(ankleX,ankleY,rot,()=>{
   ink('M-8 -4 Q-4 1 5 -5 L15 2 Q20 5 28 6 Q32 11 27 13 L-9 13 Q-11 8 -8 -4','#fefcf7');
   ink('M-9 9 Q9 12 29 8 L29 12 Q24 15 -9 13Z',dark);
   stroke('M-6 2 L1 6 L14 4',top,2.7);
   stroke('M7 -1 L4 2 M11 1 L8 4','#b7a5aa',1.5);
  });
 }
 function arm(s){
  const x=H+1+s*7+77*Math.sin(tilt),y=hip-77*Math.cos(tilt);
  let a=s*step*.52+.17,fore=-1.14+.16*s*step;
  if(wall||lunge||ext||calf||box||squat||tap){
   let tx=wall?216:222,ty=wall?101:121;
   if(tap){tx+=(H+77*Math.sin(tilt)+16-tx)*up(s);ty+=2*up(s)}
   if(box){tx=x+26+65*up(s);ty=y-16+14*up(s)}
   if(squat){tx=x+24+63*pulse;ty=y+66-70*pulse}
   const dx=tx-x,dy=ty-y,d=Math.min(92.9,Math.max(3.1,Math.hypot(dx,dy)));
   const u=Math.acos((48*48+d*d-45*45)/(96*d));
   a=Math.atan2(-dx,dy)+u;fore=-u-Math.acos((45*45+d*d-48*48)/(90*d));
  }else if(!walking){a=.12;fore=bounce?-.85:-.32}
  pose(x,y,a,()=>{
   const c=s===1?blend(shade,skin,-10,9):shade;
   ctx.save();ctx.scale(build,1);
   ink('M-10 1 Q-15 16 -8 48 Q-5 56 6 51 Q15 24 11 1 Q8 -13 -2 -11 Q-11 -10 -10 1',c);
   ctx.restore();
   pose(0,48,fore,()=>{
    ctx.scale(build,1);
    ink('M-7 0 Q-9 15 -4 40 L4 40 Q10 18 7 0 Q5 -10 -2 -7 Q-7 -6 -7 0',c);
    oval(0,45,6,9,c,-.18);oval(4,43,3,6,c,.1);
    if(s===1){ink('M-5 31 L5 31 L5 36 L-5 36 Z','#fff3dd');oval(0,33,3.7,3.8,'#402535')}
   });
   ink('M-12 0 Q-11 -15 1 -14 Q14 -13 12 15 L-12 15Z',s===1?blend(dark,top,-10,10):dark);
   stroke('M-11 12Q0 15 11 12',accent,1.8);
  });
 }
 leg(-1);arm(-1);
 pose(H,hip,tilt,()=>{
  ctx.scale(build,1);
  ink('M-5 -110 L9 -111 L10 -94 L18 -86 L-9 -73 L-15 -85 L-6 -96Z',blend(shade,skin,-5,10));
  ink('M-14 -90 Q-4 -84 11 -91 C17 -87 34 -70 25 -57 Q19 -46 21 -22 L25 -6 Q0 2 -23 -6 Q-16 -32 -21 -58 Q-27 -81 -14 -90',blend(dark,top,-16,17));
  ink('M-18 -67Q-8 -36 -16 -14L-5 -16Q1 -39 -15 -75Z',dark);
  stroke('M-11 -67Q-1 -46 -8 -20',accent,1.3);
  stroke('M-13 -87 Q-4 -81 12 -89',accent,2);
  ink('M-22 -16 Q-6 -12 21 -19 Q29 -3 21 10 Q-12 29 -25 8 Q-29 0 -22 -16',blend(pants,dark,-18,35));
  stroke('M-20 -11 Q3 -7 21 -14',accent,1.6);
 });
 leg(1);
 pose(H+2+116*Math.sin(tilt),head,tilt*.4,()=>{
  face(false);
 });
 arm(1);
 };
};
