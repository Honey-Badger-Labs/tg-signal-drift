function landscape(){
let c=document.querySelector('canvas'),g=c.getContext('2d'),h=c.height=450,w=c.width=Math.round(innerWidth/innerHeight*h),s=17,r=()=>((s=Math.imul(s,16807)>>>0)/4294967296)
function grad(y,z,...cols){let a=g.createLinearGradient(0,y,0,z);cols.forEach((v,i)=>a.addColorStop(i/(cols.length-1),v));return a}
function box(x,y,b,t,col){g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),Math.ceil(b),Math.ceil(t))}
box(0,0,w,h,grad(0,340,'#090c2b','#221c55','#663588','#df5e91','#ffad70'))
for(let i=0;i<w*.84;i++){let x=r()*w,y=r()*260;box(x,y,1,1,'rgba(255,235,210,'+r()+')');if(r()<.052){box(x-2,y,5,1,'#ffd8cb77');box(x,y-2,1,5,'#ffedd5aa')}}
let x=w*.84,y=w<430?86:141,R=Math.min(63,w*.097)
g.save();g.translate(x,y);g.rotate(-.31)
function ring(a,b){for(let k=1.42;k<1.98;k+=.026){
g.beginPath();g.ellipse(0,0,R*k,R*k*.164,0,a,b);g.strokeStyle=k>1.8?'#ffab9577':k>1.71?'#63296a66':'#ffddaace';g.stroke()}}
ring(Math.PI,Math.PI*2);g.beginPath();g.arc(0,0,R,0,7);g.clip()
box(-R,-R,2*R+2,2*R+2,grad(-R,R,'#ffedaa','#ff9474','#cd497b','#642d81'))
for(let i=0;i<34;i++)box(-R,r()*2*R-R,2*R,3*r(),'#ffce9326')
g.restore();g.save();g.translate(x,y);g.rotate(-.31);ring(0,Math.PI);g.restore()
for(let i=0;i<65;i++)box(r()*w,198+r()*116,r()*66,r()*2,'#ffb29138')
for(let layer=0;layer<5;layer++){
 let col=['#a64e81','#6d3978','#432861','#291d50','#121534'][layer],noise=0
 for(let i=0;i<w;i++){
 noise=noise*.95+3*r()-1.5
 let j=278+layer*19-65*Math.abs(i/w-.5)*2+18*Math.sin(i*.025+layer*4)+8*Math.sin(.066*i+layer)+noise
 box(i,j,1,365-j,col)
 if(layer>=3&&r()<.29)tree(i,j+3,6+r()*16,col)
 }}
function tree(x,y,l,col){box(x,y-l,1,l,col);for(let k=1;k<l*.91;k++){let a=k*(.08+.12*r());box(x-a,y-l+k,a*2,1,col)}}
for(let i=0;i<85;i++){let y=364-i*.79;g.drawImage(c,0,y,w,1,Math.floor((r()-.5)*i*.3),364+i,w,1)}
box(0,364,w,90,grad(364,450,'#ec7c9b55','#35195499','#080d2b'))
for(let i=0;i<500;i++)box(r()*w,364+r()*80,r()*15,1,'#ffc59833')
for(let i=0;i<w;i++){let j=456-120*Math.pow(Math.abs(i/w-.5)*2,5)+6*Math.sin(i*.07);box(i,j,1,460-j,'#080d25');if(r()<.18)tree(i,j+10,(r()*100+20)*Math.pow(Math.abs(i/w-.5)*2,3),'#080d25')}
}
landscape();addEventListener('resize',landscape)
