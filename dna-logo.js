(function(){
var c=document.getElementById('dnaLogo');if(!c)return;
c.width=160;c.height=160;
c.style.width='94px';c.style.height='94px';
c.style.display='block';c.style.margin='0 auto 6px';
c.style.filter='drop-shadow(0 6px 10px rgba(0,0,0,.45)) drop-shadow(0 0 12px rgba(34,211,238,.35))';
var ctx=c.getContext('2d'),W=c.width,H=c.height;
var R=0.40,turns=1.55,N=80,rungN=7;
var ptsA=[],ptsB=[],rungs=[];
for(var i=0;i<=N;i++){
var t=i/N,y=-1.05+2.1*t,th=t*turns*6.283185;
ptsA.push([R*Math.cos(th),y,R*Math.sin(th)]);
ptsB.push([R*Math.cos(th+3.14159),y,R*Math.sin(th+3.14159)]);
}
for(var r=0;r<rungN;r++){
var t=(r+0.5)/rungN,y=-1.05+2.1*t,th=t*turns*6.283185;
rungs.push([[R*Math.cos(th),y,R*Math.sin(th)],[R*Math.cos(th+3.14159),y,R*Math.sin(th+3.14159)]]);
}
function proj(p,spin){
var x=p[0]*Math.cos(spin)-p[2]*Math.sin(spin);
var z=p[0]*Math.sin(spin)+p[2]*Math.cos(spin);
var y=p[1];
var rz=0.78;
var x1=x*Math.cos(rz)-y*Math.sin(rz);
var y1=x*Math.sin(rz)+y*Math.cos(rz);
var z1=z;
var rx=0.28;
var y2=y1*Math.cos(rx)-z1*Math.sin(rx);
var z2=y1*Math.sin(rx)+z1*Math.cos(rx);
var sc=1.65/(3.2-z2);
return {x:W/2+x1*sc*W*0.46,y:H/2+y2*sc*H*0.46,z:z2};
}
function strokePts(pts,spin,ox,oy,style,lw){
ctx.beginPath();
for(var i=0;i<pts.length;i++){
var p=proj(pts[i],spin);
if(i===0)ctx.moveTo(p.x+ox,p.y+oy);else ctx.lineTo(p.x+ox,p.y+oy);
}
ctx.lineCap='round';ctx.lineJoin='round';
ctx.strokeStyle=style;ctx.lineWidth=lw;ctx.stroke();
}
function drawTube(pts,spin,cols){
var w=11;
strokePts(pts,spin,0,0,cols.dark,w+3);
strokePts(pts,spin,0,0,cols.base,w);
strokePts(pts,spin,-w*0.16,-w*0.16,cols.mid,w*0.55);
strokePts(pts,spin,-w*0.24,-w*0.24,cols.hi,w*0.28);
strokePts(pts,spin,-w*0.28,-w*0.28,cols.spec,w*0.10);
}
var cyan={dark:'#074b5e',base:'#18b8dc',mid:'#4cd8f5',hi:'#d9fbff',spec:'#ffffff'};
var coral={dark:'#7a1b24',base:'#f4515b',mid:'#ff858d',hi:'#ffe1e3',spec:'#ffffff'};
function splitDepth(pts,spin,cols){
var chunks=[],cur=[],prev=null;
for(var i=0;i<pts.length;i++){
var z=proj(pts[i],spin).z,s=z>=0?1:0;
if(prev!==null&&s!==prev){
cur.push(pts[i]);
chunks.push({front:prev===1,pts:cur,cols:cols});
cur=[pts[i]];
}else cur.push(pts[i]);
prev=s;
}
if(cur.length)chunks.push({front:prev===1,pts:cur,cols:cols});
return chunks;
}
var spin=0.3;
function loop(){
ctx.clearRect(0,0,W,H);
var ch=splitDepth(ptsA,spin,cyan).concat(splitDepth(ptsB,spin,coral));
var back=ch.filter(function(x){return !x.front;});
var front=ch.filter(function(x){return x.front;});
back.forEach(function(x){drawTube(x.pts,spin,x.cols);});
rungs.forEach(function(rg){
var a=proj(rg[0],spin),b=proj(rg[1],spin);
ctx.lineCap='round';
ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);
ctx.strokeStyle='#475569';ctx.lineWidth=8;ctx.stroke();
ctx.strokeStyle='#e2e8f0';ctx.lineWidth=5.5;ctx.stroke();
ctx.beginPath();ctx.moveTo(a.x-1.2,a.y-1.2);ctx.lineTo(b.x-1.2,b.y-1.2);
ctx.strokeStyle='#ffffff';ctx.lineWidth=2.2;ctx.stroke();
});
front.forEach(function(x){drawTube(x.pts,spin,x.cols);});
spin+=0.028;
requestAnimationFrame(loop);
}
loop();
})();
