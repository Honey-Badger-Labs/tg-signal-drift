const step=[1,7,-1,-7]
function trace(b,mask){
 let i=b.start,d=0,lit=new Set(),path=[i],seen=new Set(),win=false
 while(!seen.has(i*4+d)){
 seen.add(i*4+d)
 let j=i+step[d]
 if(j<0||j>=35||(!(d%2)&&Math.floor(i/7)!=Math.floor(j/7))){path.push([i%7+.52*step[d]*(d%2?0:1),Math.floor(i/7)+(d%2?.52*step[d]/7:0)]);break}
 i=j;path.push(i)
 if(i===b.end){win=lit.size===b.keys.length;break}
 if(i===b.start)break
 if(b.keys.includes(i))lit.add(i)
 let m=b.m.indexOf(i)
 if(m>=0)d^=(mask>>m&1)?1:3
 }
 return {path,lit,win}
}
function create(level,seed){
 let rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),pick=a=>a[Math.floor(rand()*a.length)]
 let n=[2,3,4,4,5,6,6,7,8,8,9,9][level]||8
 if(level===0)return {start:21,end:13,m:[24,10],keys:[17],mask:3,answers:[0]}
 for(;;){
 let start=pick([0,7,14,21,28]),p=[start],i=start,d=0,m=[],end
 for(let t=0;t<=n;t++){
 let a=[],j=i
 while(true){
 let k=j+step[d]
 if(k<0||k>=35||(!(d%2)&&Math.floor(k/7)!=Math.floor(j/7))||p.includes(k))break
 a.push(k);j=k
 }
 if(!a.length)break
 if(t===n){
 if(j%7<5||j%7===0||p.length+a.length<9+n)break
 end=j;p.push(...a);break
 }
 let next=pick(a);p.push(...a.slice(0,a.indexOf(next)+1));i=next;m.push(i);d^=pick([1,3])
 }
 if(!end)continue
 let free=p.filter(x=>x!==start&&x!==end&&!m.includes(x)),keys=[]
 while(keys.length<Math.ceil(level/4))keys.push(free.splice(Math.floor(rand()*free.length),1)[0])
 for(let k=0;k<Math.min(4,level);k++){let x;do{x=Math.floor(rand()*35)}while(p.includes(x)||m.includes(x));m.push(x)}
 let b={start,end,m,keys,answers:[]}
 for(let x=0;x<1<<m.length;x++)if(trace(b,x).win)b.answers.push(x)
 b.mask=Math.floor(rand()*(1<<m.length))
 if(distance(b,b.mask)>=Math.ceil(n*.65))return b
 }
}
function bits(x){let c=0;while(x){x&=x-1;c++}return c}
function nearest(b,x){return b.answers.reduce((a,v)=>bits(x^v)<bits(x^a)?v:a)}
function distance(b,x){return bits(nearest(b,x)^x)}
