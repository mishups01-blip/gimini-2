const {createCanvas,GlobalFonts}=require('../node_modules/@napi-rs/canvas');
GlobalFonts.registerFromPath(__dirname+'/Anton.ttf','Anton');
GlobalFonts.registerFromPath('/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf','PopB');
const PI=Math.PI, FLOOR=1500, K='#14141a', CY='#4fd8ff';
const C={ikaw:['#ffffff','#eeeef3','#a7a7b6'],kai:['#fff0b8','#ffcb47','#b97d12'],abo:['#c9c9d2','#8b8b99','#4b4b58'],asul:['#c4d8ff','#7397d6','#344c80']};
const EXPR={neutral:{e:'dot',b:[0,0],m:'flat'},ngiti:{e:'dot',b:[0,0],m:'smile'},saya:{e:'happy',b:[-8,0],m:'open'},
nalilito:{e:'dot',b:[-4,.05],m:'wavy',x:'odd'},kaba:{e:'wide',b:[-5,-.3],m:'wavy',x:'sweat'},isip:{e:'up',b:[-5,.1],m:'side',x:'odd'},
dismayado:{e:'half',b:[6,-.15],m:'frown'},malungkot:{e:'dot',b:[0,-.35],m:'frown'},gulat:{e:'wide',b:[-22,0],m:'o'},
alanganin:{e:'dot',b:[-4,-.25],m:'small'},pilyo:{e:'dot',b:[2,.2],m:'smirk'},hinga:{e:'happy',b:[-6,0],m:'smile'},determinado:{e:'dot',b:[6,.18],m:'smile'},nagsasalita:{e:'dot',b:[-8,0],m:'open'}};
let X;
const setX=c=>X=c;
function grad(c,x,y,r){const g=X.createRadialGradient(x-r*.4,y-r*.5,r*.05,x,y,r*1.35);g.addColorStop(0,c[0]);g.addColorStop(.55,c[1]);g.addColorStop(1,c[2]);return g}
function ell(x,y,rx,ry,col){X.fillStyle=col;X.beginPath();X.ellipse(x,y,rx,ry,0,0,PI*2);X.fill()}
function line(pts,w,col){X.strokeStyle=col;X.lineWidth=w;X.lineCap=X.lineJoin='round';X.beginPath();X.moveTo(...pts[0]);
 if(pts.length==3)X.quadraticCurveTo(...pts[1],...pts[2]);else for(const p of pts.slice(1))X.lineTo(...p);X.stroke()}
function box(x,y,w,h,r,col,stroke,sw=2){X.beginPath();X.roundRect(x,y,w,h,r);if(col){X.fillStyle=col;X.fill()}if(stroke){X.strokeStyle=stroke;X.lineWidth=sw;X.stroke()}}
function text(s,x,y,size,col,font='PopB',align='center'){X.font=`${size}px ${font}`;X.fillStyle=col;X.textAlign=align;X.textBaseline='middle';X.fillText(s,x,y)}
function face(e,c,lx,ly){
 X.save();X.scale(1.14,1.14);lx/=1.14;ly/=1.14;
 for(const s of [-1,1]){const x=s*46+lx,y=-12+ly;
  if(e.e=='happy')line([[x-18,y+6],[x,y-16],[x+18,y+6]],9,K);
  else{const w=e.e=='wide',up=e.e=='up';ell(x+(up?6:0),y-(up?8:0),w?18:13,w?23:18,K);ell(x-4+(up?6:0),y-7-(up?8:0),4.5,4.5,'#fff');
   if(e.e=='half'){X.fillStyle=c[1];X.fillRect(x-20,y-24,40,20);line([[x-17,y-3],[x+17,y-3]],6,K)}}
  const by=-52+ly+e.b[0]-(e.x=='odd'&&s>0?16:0),a=e.b[1]*s*-1;line([[x-20,by-a*20],[x+20,by+a*20]],8,K)}
 const x=lx,y=42+ly,m=e.m;
 if(m=='smile')line([[x-30,y-4],[x,y+30],[x+30,y-4]],9,K);
 if(m=='frown')line([[x-28,y+20],[x,y-10],[x+28,y+20]],9,K);
 if(m=='flat')line([[x-24,y+8],[x+24,y+8]],9,K);
 if(m=='side')line([[x,y+12],[x+34,y+2]],9,K);
 if(m=='smirk')line([[x-26,y+8],[x+8,y+24],[x+34,y-4]],9,K);
 if(m=='small')line([[x-13,y+8],[x,y+16],[x+13,y+8]],8,K);
 if(m=='wavy'){line([[x-30,y+10],[x-15,y-4],[x,y+10]],7,K);line([[x,y+10],[x+15,y+22],[x+30,y+10]],7,K)}
 if(m=='o')ell(x,y+14,17,21,K);
 if(m=='open'){X.fillStyle=K;X.beginPath();X.moveTo(x-34,y-2);X.lineTo(x+34,y-2);X.bezierCurveTo(x+30,y+44,x-30,y+44,x-34,y-2);X.fill();ell(x,y+23,15,7,'#ff6b7d')}
 if(e.x=='sweat')ell(100,-48,10,16,'#69c6ff');
 X.restore()}
// Character in local space: origin = floor point between the feet
function body(o){
 const c=C[o.who||'ikaw'];const sit=o.sit||0,view=o.view||'front';
 const drop=sit?-15:0, L=o.l||[-200,-175], R=o.r||[200,-175];
 const look=o.look||0, ly=o.ly||0, hr=o.hr||0, walk=o.walk||0;
 const bw=view=='side'?125:view=='34'?155:170;
 // legs and feet
 if(!sit)for(const s of [-1,1]){const fx=(view=='side'?s*22:s*74)+s*walk, lift=(walk&&s>0)?28:0;
  line([[(view=='side'?s*14:s*66),-90],[fx,-28-lift]],56,c[2]);ell(fx+(view=='side'?14:0),-20-lift,48,25,grad(c,fx,-20,48))}
 X.save();X.translate(0,drop);X.translate(0,-70);X.rotate(o.rot||0);X.translate(0,70);
 const arm=(s,h)=>{const sh=view=='side'?[0,-320]:[s*(bw-20),-335];
  line([sh,[(sh[0]+h[0])/2+s*34,(sh[1]+h[1])/2+34],h],40,c[2])};
 if(view!='side'){arm(-1,L);arm(1,R)}else arm(-1,L);
 const p=()=>{X.beginPath();X.moveTo(-bw+18,-385);X.quadraticCurveTo(0,-412,bw-18,-385);X.quadraticCurveTo(bw,-380,bw,-360);
  X.lineTo(bw-10,-100);X.quadraticCurveTo(bw-12,-70,bw-42,-70);X.lineTo(-bw+42,-70);X.quadraticCurveTo(-bw+12,-70,-bw+10,-100);X.lineTo(-bw,-360);X.quadraticCurveTo(-bw,-380,-bw+18,-385);X.closePath()};
 p();X.fillStyle=grad(c,0,-250,220);X.fill();X.strokeStyle=c[2]+'99';X.lineWidth=2.5;X.stroke();
 X.save();p();X.clip();ell(0,-395,128,46,'#00000030');if(view=='34'){X.fillStyle='#00000018';X.fillRect(bw*.55,-420,bw,370)}X.restore();
 X.save();X.translate(o.hx||0,-502);X.rotate(hr);
 ell(0,0,137,137,grad(c,0,0,137));X.strokeStyle=c[2]+'88';X.lineWidth=2.5;X.beginPath();X.arc(0,0,136,0,PI*2);X.stroke();
 ell(-55,-80,34,18,'#ffffffaa');
 const e=EXPR[o.expr||'neutral'];
 if(view=='front')face(e,c,look,ly);
 else if(view=='34'){X.save();X.translate(42,0);X.scale(.9,1);face(e,c,look,ly);X.restore()}
 else if(view=='side'){X.save();X.beginPath();X.arc(0,0,136,0,PI*2);X.clip();ell(88,-14,12,20,K);ell(85,-21,4.5,4.5,'#fff');line([[66,-60],[108,-64]],9,K);line([[84,56],[108,62],[128,46]],9,K);X.restore()}
 X.restore();
 if(view=='side')arm(1,R);
 if(sit){if(view=='side'){line([[10,-95],[95,-92],[104,-28]],56,c[2]);ell(118,-20,48,25,grad(c,118,-20,48))}else for(const s of [-1,1]){line([[s*78,-98],[s*104,-28]],56,c[2]);ell(s*110,-20,48,25,grad(c,s*110,-20,48))}}
 for(const h of [L,R])ell(h[0],h[1],38,38,grad(c,h[0],h[1],38));
 if(o.thumb){box(R[0]-12,R[1]-76,26,56,13,c[1])}
 if(o.point){line([R,[R[0]+o.point[0],R[1]+o.point[1]]],24,c[1])}
 X.restore()}
function shadow(x,s=1,y=FLOOR){ell(x,y-2,200*s,26*s,'#ffffff1c');ell(x,y-6,130*s,17*s,'#000000aa')}
function spot(x,who='ikaw',a=1,y=FLOOR){const col=who=='kai'?'255,203,71':'225,230,255';
 const g=X.createLinearGradient(0,y-1100,0,y);g.addColorStop(0,`rgba(${col},0)`);g.addColorStop(1,`rgba(${col},${.13*a})`);
 X.fillStyle=g;X.beginPath();X.moveTo(x-80,y-1100);X.lineTo(x+80,y-1100);X.lineTo(x+270,y);X.lineTo(x-270,y);X.fill();ell(x,y,270,30,`rgba(${col},${.07*a})`)}
function person(x,o={},y=FLOOR,s=o.s||1){
 if(o.ghost){const cv=createCanvas(900,1100),old=X;const g=cv.getContext('2d');X=g;g.translate(450,900);body(o);X=old;
  X.save();X.globalAlpha*=o.ghost;X.translate(x,y);X.scale(s,s);X.drawImage(cv,-450,-900);X.restore();return}
 shadow(x,s,y);X.save();X.translate(x,y);X.scale(s,s);body(o);X.restore()}
// back view for over-the-shoulder
function back(x,y,s,who='ikaw'){const c=C[who];X.save();X.translate(x,y);X.scale(s,s);
 X.beginPath();X.roundRect(-190,40,380,600,[90,90,0,0]);X.fillStyle=grad(c,0,200,260);X.fill();ell(0,58,130,40,'#00000040');
 ell(0,-80,150,150,grad(c,0,-80,150));ell(-60,-170,34,18,'#ffffff88');X.restore()}
function hand(x,y,who='ikaw',r=38,from){const c=C[who];if(from)line([from,[x,y]],r*1.05,c[2]);ell(x,y,r,r,grad(c,x,y,r))}
function desk(x=500,w=320,top=1270){for(const lx of [x+22,x+w-40]){box(lx,top+20,20,FLOOR-top-20,6,'#33241b')}
 const g=X.createLinearGradient(0,top,0,top+34);g.addColorStop(0,'#7a5a42');g.addColorStop(1,'#46311f');box(x,top,w,34,9,g,'#8d6b50');
 line([[x+30,top+13],[x+w*.5,top+11]],2,'#00000040');ell(x+w/2,FLOOR,w/2,14,'#00000088')}
// side-view laptop on a surface; ang = lid opening in degrees
function laptop(x,y,ang,w=220,glow=1){box(x,y-16,w,16,5,'#3a3a47','#6a6a7c');
 X.save();X.translate(x+w,y-14);X.rotate(ang*PI/180);box(-w,-13,w,13,5,'#2b2b36','#8a8a9e');
 if(ang>30){X.fillStyle='rgba(160,200,255,'+(.8*glow)+')';X.fillRect(-w+8,-2,w-16,4)}X.restore();
 if(ang>30){const g=X.createRadialGradient(x+w-30,y-90,5,x+w-30,y-90,190);g.addColorStop(0,`rgba(140,185,255,${.16*glow})`);g.addColorStop(1,'rgba(140,185,255,0)');X.fillStyle=g;X.fillRect(x+w-230,y-290,400,400)}}
function block(x,y,w,label,h=74,fs=30,col=['#8d7bbd','#544378']){const g=X.createLinearGradient(0,y,0,y+h);g.addColorStop(0,col[0]);g.addColorStop(1,col[1]);
 box(x-w/2,y,w,h,12,g,'#b3a3dd55');text(label,x,y+h/2+2,fs,'#fff')}
function tower(x,n=9,a=1,base=FLOOR){const L=['BAYARIN','EMAIL','MODULE','REPORT','PROJECT','REVIEW','ASSIGNMENT','DEADLINE','THESIS','FORMS','QUIZ'];
 X.save();X.globalAlpha=a;ell(x,base,170,20,'#000000aa');for(let i=0;i<n;i++)block(x+[0,9,-11,6,-5,12,-8,4,-12,7,0][i],base-(i+1)*72,270-i*5,L[i],70,28);X.restore()}
function phone(x,y,rot=0,s=1){X.save();X.translate(x,y);X.rotate(rot);X.scale(s,s);box(-42,-72,84,144,14,'#171720','#7b7b8e',3);box(-33,-60,66,116,8,'#22365a');
 for(let i=0;i<4;i++){box(-27,-52+i*28,54,20,5,['#ff8cbc','#7fd6a4','#ffcb47','#7397d6'][i])}X.restore()}
function stand(x=60,top=1300){box(x-90,top,180,22,8,'#53392a','#7a5a42');box(x-10,top+20,20,FLOOR-top-20,5,'#33241b');box(x-60,FLOOR-12,120,12,6,'#33241b')}
function plant(x,y){box(x-32,y-56,64,56,10,'#8a5240');for(const [dx,dy,a] of [[-30,-100,-.7],[0,-122,0],[30,-96,.7],[-14,-80,-.3]]){X.save();X.translate(x+dx,y+dy);X.rotate(a);ell(0,0,17,34,'#4f8a62');X.restore();line([[x,y-56],[x+dx*.7,y+dy+20]],5,'#3c6b4c')}}
function bench(x,w=420,top=1400){box(x-w/2,top,w,26,9,'#2e2e40','#55556c');for(const s of [-1,1])box(x+s*(w/2-40)-9,top+20,18,FLOOR-top-20,5,'#22222f')}
function clock(x,y,m){ell(x,y,66,66,'#2a2a34');ell(x,y,56,56,'#c9c9d2');const a=m/60*PI*2-PI/2;line([[x,y],[x+Math.cos(a)*44,y+Math.sin(a)*44]],6,K);const h=a/12+.9;line([[x,y],[x+Math.cos(h)*28,y+Math.sin(h)*28]],9,K);ell(x,y,6,6,K)}
function note(x,y){box(x,y,116,88,6,'#e8c65a');text('GAWIN',x+58,y+30,22,K);text('NA!',x+58,y+60,22,K)}
function bubble(x,y,s,a=1,dash=false){X.save();X.globalAlpha=a;X.font='30px PopB';const w=X.measureText(s).width+48;if(dash)X.setLineDash([10,9]);
 box(x-w/2,y-34,w,68,30,dash?null:'#f0f0f5',dash?'#f0f0f5':null,3);if(!dash){X.beginPath();X.moveTo(x-16,y+30);X.lineTo(x-34,y+56);X.lineTo(x+14,y+32);X.fill()}text(s,x,y+2,30,dash?'#f0f0f5':K);X.restore()}
// annotation layer (not part of the artwork)
function arrow(pts,label,lp){X.save();X.setLineDash([16,12]);line(pts,7,CY);X.setLineDash([]);const b=pts[pts.length-1],a=pts[pts.length-2],t=Math.atan2(b[1]-a[1],b[0]-a[0]);
 X.fillStyle=CY;X.beginPath();X.moveTo(b[0]+Math.cos(t)*18,b[1]+Math.sin(t)*18);X.lineTo(b[0]+Math.cos(t+2.5)*30,b[1]+Math.sin(t+2.5)*30);X.lineTo(b[0]+Math.cos(t-2.5)*30,b[1]+Math.sin(t-2.5)*30);X.fill();X.restore();
 if(label)tag(label,...lp)}
function tag(s,x,y){X.font='27px PopB';const w=X.measureText(s).width+24;box(x-w/2,y-22,w,44,9,'#04222ddd',CY,2);text(s,x,y+2,27,CY)}
function horizon(y=FLOOR){const g=X.createLinearGradient(0,y,0,y+420);g.addColorStop(0,'#101016');g.addColorStop(1,'#000');X.fillStyle=g;X.fillRect(-700,y,2500,900);line([[-700,y],[1800,y]],2,'#ffffff24')}
function caption(str,gold=[]){const words=str.toUpperCase().split(' ');X.font='86px Anton';const lines=[[]];
 for(const w of words){const l=lines[lines.length-1];if(l.length&&X.measureText([...l,w].join(' ')).width>920)lines.push([w]);else l.push(w)}
 X.textBaseline='middle';X.textAlign='left';X.shadowColor='#000c';X.shadowBlur=18;
 lines.forEach((l,i)=>{let x=540-X.measureText(l.join(' ')).width/2;for(const w of l){const bare=w.replace(/[^A-ZÑ\-]/g,'');X.fillStyle=gold.includes(bare)?'#FFCB47':'#fff';X.fillText(w,x,200+i*108);x+=X.measureText(w+' ').width}});X.shadowBlur=0;return lines.length}
module.exports={createCanvas,PI,FLOOR,K,CY,C,setX,get X(){return X},grad,ell,line,box,text,body,person,back,hand,desk,laptop,block,tower,phone,stand,plant,bench,clock,note,bubble,arrow,tag,shadow,spot,horizon,caption};
