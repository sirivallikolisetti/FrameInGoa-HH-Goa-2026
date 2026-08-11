import { loadDataUrl } from './image';

const W = 1080;
const H = 1350;
const C = { navy:'#06245a', navy2:'#082e70', blue:'#00a9dc', cyan:'#52d9ee', orange:'#ff7416', yellow:'#ffb71b', cream:'#fff1d6', white:'#fff', sand:'#f7d5a0', ink:'#092b5d' };

function rr(ctx,x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r);}
function fillRR(ctx,x,y,w,h,r,fill){ctx.fillStyle=fill;rr(ctx,x,y,w,h,r);ctx.fill();}
function strokeRR(ctx,x,y,w,h,r,stroke,lw=2){ctx.strokeStyle=stroke;ctx.lineWidth=lw;rr(ctx,x,y,w,h,r);ctx.stroke();}
function line(ctx,x1,y1,x2,y2,stroke,lw=2){ctx.strokeStyle=stroke;ctx.lineWidth=lw;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();}
function text(ctx,s,x,y,size,fill,weight='700',align='left',font='Arial'){ctx.fillStyle=fill;ctx.font=`${weight} ${size}px ${font}`;ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillText(s,x,y);}

function drawPalm(ctx,x,y,scale,flip=false,color='#1b4574'){
  ctx.save();ctx.translate(x,y);ctx.scale(flip?-scale:scale,scale);ctx.fillStyle=color;
  ctx.fillRect(-3,0,6,120);
  const leaves=[[0,0,-1.3,-.5],[0,0,-.9,-1],[0,0,-.35,-1.25],[0,0,.3,-1.25],[0,0,.9,-.95],[0,0,1.35,-.45]];
  leaves.forEach(([sx,sy,ex,ey])=>{ctx.strokeStyle=color;ctx.lineWidth=10;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(sx,sy);ctx.quadraticCurveTo(ex*35,ey*30,ex*90,ey*65);ctx.stroke();});
  ctx.restore();
}

function drawSunset(ctx){
  const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,C.navy);g.addColorStop(.44,'#075b91');g.addColorStop(.72,'#f7c579');g.addColorStop(1,'#fff0d6');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  const sun=ctx.createRadialGradient(820,1030,10,820,1030,260);sun.addColorStop(0,'rgba(255,244,166,.95)');sun.addColorStop(.4,'rgba(255,183,27,.48)');sun.addColorStop(1,'rgba(255,183,27,0)');ctx.fillStyle=sun;ctx.fillRect(500,760,580,420);
  ctx.fillStyle='rgba(255,183,27,.95)';ctx.beginPath();ctx.arc(820,1040,55,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#ff9b2e';ctx.beginPath();ctx.moveTo(0,900);ctx.quadraticCurveTo(220,820,420,910);ctx.quadraticCurveTo(620,990,850,885);ctx.quadraticCurveTo(980,840,1080,870);ctx.lineTo(1080,1010);ctx.lineTo(0,1010);ctx.closePath();ctx.fill();
  const ocean=ctx.createLinearGradient(0,1010,0,1220);ocean.addColorStop(0,'#2cc6e6');ocean.addColorStop(1,'#007eb9');ctx.fillStyle=ocean;ctx.fillRect(0,1005,W,240);
  for(let i=0;i<10;i++){ctx.strokeStyle=`rgba(255,255,255,${.22+i*.025})`;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(500-i*35,1060+i*15);ctx.quadraticCurveTo(700,1040+i*22,1030,1070+i*15);ctx.stroke();}
  ctx.fillStyle='rgba(255,247,226,.75)';ctx.fillRect(0,1195,W,155);
}

function drawTopTech(ctx){
  ctx.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<4;i++)for(let j=0;j<6;j++){ctx.beginPath();ctx.arc(770+i*15,35+j*13,2,0,Math.PI*2);ctx.fill();}
  ctx.strokeStyle='rgba(82,217,238,.65)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(630,65);ctx.lineTo(720,65);ctx.lineTo(750,35);ctx.lineTo(860,35);ctx.stroke();ctx.beginPath();ctx.moveTo(700,100);ctx.lineTo(785,100);ctx.lineTo(815,72);ctx.lineTo(920,72);ctx.stroke();
  [720,785].forEach((x)=>{ctx.beginPath();ctx.arc(x,65,6,0,Math.PI*2);ctx.stroke();});
}

function drawPhoto(ctx,img, x,y,w,h, radius=45, zoom=1, ox=0, oy=0){
  ctx.save();rr(ctx,x,y,w,h,radius);ctx.clip();
  const scale=Math.max(w/img.naturalWidth,h/img.naturalHeight)*zoom;const dw=img.naturalWidth*scale,dh=img.naturalHeight*scale;
  ctx.drawImage(img,x+(w-dw)/2+ox,y+(h-dh)/2+oy,dw,dh);ctx.restore();
}

function drawPhotoShape(ctx,img,x,y,w,h,zoom,ox,oy){
  ctx.save();ctx.beginPath();ctx.moveTo(x+65,y);ctx.bezierCurveTo(x+230,y-25,x+w-40,y-10,x+w-15,y+125);ctx.bezierCurveTo(x+w+25,y+280,x+w-30,y+h-30,x+w-140,y+h);ctx.bezierCurveTo(x+w-280,y+h+25,x+70,y+h-10,x+15,y+h-120);ctx.bezierCurveTo(x-30,y+h-250,x-10,y+75,x+65,y);ctx.closePath();ctx.clip();
  const scale=Math.max(w/img.naturalWidth,h/img.naturalHeight)*zoom;const dw=img.naturalWidth*scale,dh=img.naturalHeight*scale;ctx.drawImage(img,x+(w-dw)/2+ox,y+(h-dh)/2+oy,dw,dh);ctx.restore();
  ctx.strokeStyle='rgba(255,255,255,.95)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x+65,y);ctx.bezierCurveTo(x+230,y-25,x+w-40,y-10,x+w-15,y+125);ctx.bezierCurveTo(x+w+25,y+280,x+w-30,y+h-30,x+w-140,y+h);ctx.stroke();
}

function drawLogo(ctx){
  text(ctx,'HH',945,120,78,C.white,'900','center');text(ctx,'GOA',945,210,110,C.white,'900','center');text(ctx,'2026',945,300,70,C.orange,'900','center');
  line(ctx,910,335,980,335,C.white,4);text(ctx,'〰',945,352,32,C.white,'700','center');
}

function drawBadge(ctx,label,x,y,w){const g=ctx.createLinearGradient(x,y,x+w,y);g.addColorStop(0,C.orange);g.addColorStop(1,C.blue);fillRR(ctx,x,y,w,56,28,g);text(ctx,label,x+w/2,y+29,25,C.white,'900','center');}

function drawIcons(ctx,x,y,type){ctx.fillStyle=C.navy;ctx.beginPath();ctx.arc(x,y,28,0,Math.PI*2);ctx.fill();ctx.strokeStyle=C.white;ctx.lineWidth=3;
  if(type==='role'){ctx.beginPath();ctx.arc(x,y-8,8,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.arc(x,y+14,14,Math.PI,0);ctx.stroke();}
  if(type==='stack'){text(ctx,'</>',x,y+2,20,C.white,'900','center');}
  if(type==='loc'){ctx.beginPath();ctx.arc(x,y-5,9,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.moveTo(x,y+5);ctx.lineTo(x,y+18);ctx.stroke();}
}

export async function generateBuilderId({photo,name,role,stack,location,title,qrDataUrl,zoom=1,offsetX=0,offsetY=0}){
  const img=await loadDataUrl(photo);const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;const ctx=canvas.getContext('2d');
  drawSunset(ctx);drawTopTech(ctx);drawPalm(ctx,0,10,1.05,false,'#1d4b73');drawPalm(ctx,1050,870,.7,true,'#183e67');drawPalm(ctx,55,1180,.75,false,'#183e67');
  drawBadge(ctx,'BUILDER ID',405,125,280);drawLogo(ctx);
  drawPhotoShape(ctx,img,85,315,650,565,zoom,offsetX,offsetY);
  text(ctx,name?.toUpperCase()||'YOUR NAME',85,920,42,C.navy,'900');
  drawIcons(ctx,110,985,'role');text(ctx,'ROLE',160,975,18,C.blue,'900');text(ctx,role?.toUpperCase()||'BUILDER',290,975,21,C.navy,'800');line(ctx,160,1012,720,1012,'rgba(9,43,93,.2)',2);
  drawIcons(ctx,110,1050,'stack');text(ctx,'STACK',160,1040,18,C.blue,'900');text(ctx,stack||'React • Node • Python',290,1040,18,C.navy,'800');line(ctx,160,1077,720,1077,'rgba(9,43,93,.2)',2);
  drawIcons(ctx,110,1115,'loc');text(ctx,'LOCATION',160,1105,18,C.blue,'900');text(ctx,location?.toUpperCase()||'INDIA',290,1105,18,C.navy,'800');
  fillRR(ctx,255,1160,610,115,34,C.orange);strokeRR(ctx,255,1160,610,115,34,C.white,4);text(ctx,'BUILDER TITLE',560,1185,19,C.white,'900','center');text(ctx,title||'THE CODE SURFER',560,1235,39,C.navy,'900','center');
  // surfboard accent
  ctx.save();ctx.translate(245,1180);ctx.rotate(-.1);fillRR(ctx,-25,-55,45,135,20,C.blue);ctx.fillStyle=C.navy;ctx.beginPath();ctx.arc(-2,0,16,0,Math.PI*2);ctx.fill();ctx.restore();
  // wave
  ctx.strokeStyle=C.blue;ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(790,1265);ctx.bezierCurveTo(820,1220,840,1300,875,1250);ctx.bezierCurveTo(900,1210,915,1270,945,1245);ctx.stroke();
  fillRR(ctx,300,1290,480,48,12,'rgba(255,255,255,.82)');text(ctx,'#FrameInGoa',540,1314,25,C.navy,'900','center');
  if(qrDataUrl){const qr=await loadDataUrl(qrDataUrl);fillRR(ctx,900,1170,125,125,10,C.white);ctx.drawImage(qr,910,1180,105,105);text(ctx,'SCAN TO CONNECT',962,1310,11,C.white,'900','center');}
  return canvas;
}

export async function generatePfp({photo,zoom=1,offsetX=0,offsetY=0}){
  const img=await loadDataUrl(photo);const s=1080;const canvas=document.createElement('canvas');canvas.width=s;canvas.height=s;const ctx=canvas.getContext('2d');
  ctx.fillStyle=C.navy;ctx.fillRect(0,0,s,s);drawPhoto(ctx,img,45,45,990,990,495,zoom,offsetX,offsetY);
  ctx.strokeStyle=C.orange;ctx.lineWidth=28;ctx.beginPath();ctx.arc(540,540,500,0,Math.PI*2);ctx.stroke();ctx.strokeStyle=C.yellow;ctx.lineWidth=6;ctx.beginPath();ctx.arc(540,540,470,0,Math.PI*2);ctx.stroke();
  fillRR(ctx,290,25,500,58,29,'rgba(6,36,90,.85)');text(ctx,'HH GOA 2026 • BUILDER',540,55,22,C.white,'900','center');
  return canvas;
}

export async function generateTeam({builders}){
  const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1350;const ctx=canvas.getContext('2d');drawSunset(ctx);drawPalm(ctx,0,0,.7,false);drawPalm(ctx,1080,0,.65,true);text(ctx,'HH GOA',80,95,66,C.white,'900');text(ctx,'2026',80,155,55,C.yellow,'900');text(ctx,'TEAM BUILDER FRAME',80,205,24,C.white,'900');
  const positions=[[80,285],[555,285],[80,760],[555,760]];
  for(let i=0;i<builders.length;i++){const b=builders[i];const img=await loadDataUrl(b.photo);const [x,y]=positions[i];fillRR(ctx,x,y,445,390,30,'rgba(255,255,255,.92)');drawPhoto(ctx,img,x+20,y+20,405,270,24,1,0,0);text(ctx,(b.name||'BUILDER').toUpperCase(),x+25,y+325,26,C.navy,'900');text(ctx,(b.role||'BUILDER').toUpperCase(),x+25,y+360,15,C.blue,'900');}
  fillRR(ctx,235,1220,610,70,35,C.orange);text(ctx,'BUILD • SHIP • SHARE   #FrameInGoa',540,1255,22,C.white,'900','center');return canvas;
}

export function downloadCanvas(canvas,filename){const a=document.createElement('a');a.download=filename;a.href=canvas.toDataURL('image/png');a.click();}
