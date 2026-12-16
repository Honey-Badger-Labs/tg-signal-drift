const el=id=>document.getElementById(id),modal=document.querySelector('dialog'),board=el('board'),xy=i=>Array.isArray(i)?i:[i%7,Math.floor(i/7)],pt=i=>xy(i).map(v=>50+100*v).join(','),num=i=>String(i+1).padStart(2,'0')
const lines=[
'D.O.T., can you hear me? It’s Vera. I’m looking at tomorrow’s front page. There’s a coffee stain where the date should be.',
'The headline reads “EARTH GOES QUIET”. Beneath it, a photograph of our studio. Empty.',
'I called the Council. They picked up before I dialled. I hate it when they do that.',
'They say the last sound anyone heard was a tiny mechanical sneeze. D.O.T., do you have something to tell me?',
'Found a speck of lunar dust in your microphone. Also a button labelled “Mute”.',
'Good news. It only mutes the studio. Bad news. Someone wired the studio to the Moon.',
'The Moon relays every broadcast on Earth. I’m starting to regret our exclusive distribution deal.',
'I’ve found the backup transmitter. It takes two batteries and a sincere apology.',
'I apologised to the Moon. The tide came in. I’m taking that as a yes.',
'The Council sent the original recording. Listen closely. That isn’t a sneeze. It’s a laugh.',
'Oh, D.O.T. You got the whole planet to keep a secret? What exactly happens at midnight?',
'Every speaker on Earth just sang Happy Birthday. You remembered. This is Vera, coming to you from the future… allegedly.']
let level=0,b,mask,historyStack,marked,won,results={},audio,on=false,timer
try{results=JSON.parse(localStorage.drift1||'{}')}catch{}
const day=new Date().toISOString().slice(0,10),key=i=>i===12?day:i
function note(f,t=0){if(!on||!audio)return;let a=audio.currentTime+t,o=audio.createOscillator(),g=audio.createGain();o.type='triangle';o.frequency.value=f;o.connect(g);g.connect(audio.destination);g.gain.setValueAtTime(.12,a);g.gain.exponentialRampToValueAtTime(.001,a+.4);o.start(a);o.stop(a+.41)}
el('sound').onclick=()=>{audio??=new AudioContext();audio.resume();on=!on;el('sound').textContent=on?'Sound on':'Sound off';note(660)}
function start(i){clearTimeout(timer);modal.close();level=i;b=create(i,i===12?Number(day.replaceAll('-','')):787+i);mask=b.mask;historyStack=[];marked=-1;won=false;draw()}
function draw(){
 let {path,lit,win}=trace(b,mask),p=path.map(pt).join(' '),s='<defs><filter id="glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="6"/></filter></defs>'
 for(let i=0;i<35;i++)s+='<circle cx="'+xy(i)[0]*100+'" cy="'+xy(i)[1]*100+'" r="2.4" fill="#696195"/>'
 for(let [width,color,extra] of [[19,'#00eaff','style="filter:blur(8px)"'],[9,'#1eeefe',''],[3,'white',''],[6,'white','class="stream" stroke-dasharray="12 88"']])s+='<polyline points="'+p+'" fill="none" stroke="'+color+'" stroke-width="'+width+'" '+extra+' />'
 function at(i,inner){s+='<g transform="translate('+pt(i)+')">'+inner+'</g>'}
 at(b.start,'<circle r="34" fill="#115372" stroke="#38ffff" stroke-width="3"/><circle r="25" fill="#102547" stroke="#25b0c8" stroke-width="4"/><path d="M-9 -15 L16 0 -9 15Z" fill="#73ffff"/>')
 at(b.end,'<path d="M0 0V-35" stroke="#ffd4a1" stroke-width="5"/><circle cy="-35" r="6" fill="#ff9476"/><rect x="-41" y="-8" width="82" height="25" rx="8" fill="#fc8357"/><rect x="-34" y="-25" width="68" height="57" rx="22" fill="#fff0cf" stroke="#c7acbd" stroke-width="4"/><rect x="-28" y="-14" width="56" height="36" rx="14" fill="#152141"/><path d="M-11 0v9 M11 0v9" stroke="'+(win?'#77ffab':'#5ff7ff')+'" stroke-width="8" stroke-linecap="round"/>')
 for(let i of b.keys)at(i,'<circle r="29" fill="#ffb53855" filter="url(#glow)"/><path d="M0 -28L22 0 0 28 -22 0Z" fill="'+(lit.has(i)?'#46ffef':'#ffae32')+'" stroke="#ffeb99" stroke-width="4"/><path d="M0 -15L7 0 0 15 -7 0Z" fill="#fff9c2"/>')
 b.m.forEach((i,j)=>at(i,'<rect x="-39" y="-39" width="78" height="78" rx="16" fill="#44417b" stroke="#918bd1" stroke-width="2"/><rect x="-35" y="-34" width="70" height="64" rx="13" fill="#282954"/><g transform="rotate('+(mask>>j&1?45:-45)+')"><rect x="-37" y="-7" width="74" height="15" rx="6" fill="#b484ff"/><rect x="-36" y="-6" width="72" height="8" rx="4" fill="white"/></g>'+(marked===j?'<circle r="46" stroke="#ffcc59" stroke-width="5" fill="none" class="hint"/>':'')))
 if(!board.firstChild)board.innerHTML='<svg viewBox="0 0 700 500"></svg>'
 board.firstChild.innerHTML=s
 if(board.dataset.level!=level){
 board.dataset.level=level;while(board.children.length>1)board.lastChild.remove()
 b.m.forEach((i,j)=>{let a=document.createElement('button');a.style.left=xy(i)[0]*100/7+'%';a.style.top=xy(i)[1]*20+'%';a.ariaLabel='Rotate mirror '+(j+1);a.onclick=()=>{if(won)return;historyStack.push(mask);mask^=1<<j;marked=-1;note(330+j*33);draw()};board.append(a)})}
 el('select').textContent=(level===12?'Daily':'Signal '+num(level))+' ▾'
 el('moves').textContent='Moves '+historyStack.length;el('stars').textContent='◆ '+lit.size+' / '+b.keys.length
 el('undo').disabled=el('reset').disabled=won||!historyStack.length
 el('hint').disabled=won
 el('tip').textContent=win?'Transmission received!':marked>=0?'Turn the highlighted mirror.':path.at(-1)===b.end?'D.O.T. needs every gold diamond.':'Tap mirrors to guide the beam through all ◆ to D.O.T.'
 if(win&&!won){won=true;let k=key(level);results[k]=Math.min(results[k]||9999,historyStack.length);try{localStorage.drift1=JSON.stringify(results)}catch{};[440,554,659,880].forEach((f,i)=>note(f,i*.11));timer=setTimeout(()=>{if(!modal.open)finish()},650)}
}
function show(html){modal.innerHTML=html;modal.showModal()}
function finish(){show('<small>'+ (level===12?'DAILY • '+day:'SIGNAL '+num(level)+' / 12')+'</small><h2>'+(level===12?'Daily decoded':'Vera on air')+'</h2><p>'+(lines[level]||'D.O.T. has filed your transmission. A new puzzle arrives at midnight UTC.')+'</p><p>'+historyStack.length+' moves · Par '+distance(b,b.mask)+' · Best '+results[key(level)]+'</p><button onclick="start(level)">Replay</button><button class=gold onclick="start((level+1)%13)">'+(level===12?'Story mode':level===11?'Daily puzzle':'Next signal')+'</button>')}
el('reset').onclick=()=>start(level)
el('undo').onclick=()=>{mask=historyStack.pop();marked=-1;draw()}
el('hint').onclick=()=>{let diff=nearest(b,mask)^mask;marked=b.m.findIndex((i,j)=>diff>>j&1&&trace(b,mask).path.includes(i));if(marked<0)marked=Math.log2(diff&-diff);draw()}
el('select').onclick=()=>show('<small>TOMORROW GAZETTE</small><h2>Lost signals</h2><div id=levels>'+lines.map((_,i)=>'<button onclick="start('+i+')">'+num(i)+(results[i]?' ✓':'')+'</button>').join('')+'</div><button class=gold onclick="start(12)">Daily puzzle'+(results[day]?' ✓':'')+'</button><button onclick="modal.close()">Close</button>')
el('help').onclick=()=>show('<small>FIELD MANUAL</small><h2>Find Vera</h2><p>Her broadcast is drifting through time. Send the blue beam through every gold diamond and into D.O.T., the little robot.</p><p>Tap a purple mirror to turn it 90°. A diamond turns blue when connected. Keep them all lit at once.</p><p>Try to match par, the fewest possible turns. Tap the signal number to pick a chapter or play today’s puzzle.</p><button class=gold onclick="modal.close()">Got it</button>')
modal.onclose=()=>{if(won)el('tip').innerHTML='<button onclick="finish()">Read transmission</button>'}
start(0)
