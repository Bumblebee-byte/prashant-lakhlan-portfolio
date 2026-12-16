const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d');
const tau=2*Math.PI, rings=144, sides=20;
function path(t){const r=1.22+.54*Math.cos(3*t);return [r*Math.cos(2*t),r*Math.sin(2*t),.73*Math.sin(3*t)]}
function unit(v){return v.map(n=>n/Math.hypot(...v))}
function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
const mesh=Array.from({length:rings},(_,i)=>{
 const t=tau*i/rings,c=path(t),ahead=path(t+.001),axis=unit(ahead.map((n,j)=>n-c[j])),u=unit(cross(axis,[0,0,1])),v=cross(axis,u);
 return Array.from({length:sides},(_,j)=>c.map((n,k)=>n+.31*(Math.cos(tau*j/sides)*u[k]+Math.sin(tau*j/sides)*v[k])));
});
let yaw=.25,pitch=.62,drag=null;
function render(){
 const w=canvas.clientWidth,h=canvas.clientHeight,dpr=Math.min(devicePixelRatio,2);
 canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.scale(dpr,dpr);
 const scale=Math.min(w/4.65,h/4.2),sy=Math.sin(yaw),cy=Math.cos(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch);
 const pts=mesh.map(r=>r.map(([x,y,z])=>{let a=x*cy-z*sy,b=x*sy+z*cy;return [w/2+a*scale,h/2+(y*cp-b*sp)*scale,y*sp+b*cp]}));
 const faces=[];for(let i=0;i<rings;i++)for(let j=0;j<sides;j++){const row=pts[(i+1)%rings],k=(j+1)%sides,p=[pts[i][j],row[j],row[k],pts[i][k]];faces.push({p,z:p.reduce((s,a)=>s+a[2],0)})}
 faces.sort((a,b)=>a.z-b.z);ctx.lineWidth=.78;ctx.strokeStyle='#294a3b';
 for(const {p,z} of faces){ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);for(let n=1;n<4;n++)ctx.lineTo(p[n][0],p[n][1]);ctx.closePath();const tone=Math.round(197+z*3);ctx.fillStyle='rgb('+tone+','+(tone+11)+','+(tone-4)+')';ctx.fill();ctx.stroke()}
}
new ResizeObserver(render).observe(canvas);
canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)};
canvas.onpointermove=e=>{if(!drag)return;yaw+=(e.clientX-drag[0])*.012;pitch+=(e.clientY-drag[1])*.012;drag=[e.clientX,e.clientY];render()};
canvas.onlostpointercapture=()=>drag=null;
canvas.onkeydown=e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();yaw+=e.key==='ArrowLeft'?-.12:e.key==='ArrowRight'?.12:0;pitch+=e.key==='ArrowUp'?-.12:e.key==='ArrowDown'?.12:0;render()};
