const $=i=>document.getElementById(i),hex=n=>'#'+n.toString(16).padStart(6,'0'),rar=p=>p<100?['Common','#9aa7b5']:p<300?['Rare','#4aa8ff']:p<800?['Epic','#b06bff']:['Legendary','#ffc93c'];
let tab='fur',cur=null,sel={...Save.d.eq},cs={...Save.d.col},dog,rot=0,drag=0,tm=0,ski=!!Save.d.set.gear;
const V=$('view'),R=new THREE.WebGLRenderer({antialias:true,alpha:true}),S=new THREE.Scene(),C=new THREE.PerspectiveCamera(35,1,.1,50);V.appendChild(R.domElement);
S.add(new THREE.HemisphereLight(0xffffff,0x8899aa,1.1));const dl=new THREE.DirectionalLight(0xffffff,1.3);dl.position.set(3,5,4);S.add(dl);
const fl=new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.4,.05,48),new THREE.MeshStandardMaterial({color:0xdff0ff,roughness:.3}));fl.position.y=-.03;S.add(fl);
const VW={head:[[0,1.9,2.9],[0,1.78,0]],body:[[0,1.2,4.6],[0,1,0]],feet:[[0,.55,3.6],[0,.4,0]],board:[[2.4,.9,3.4],[0,.1,0]],full:[[0,1.25,5.2],[0,.95,0]]},
FO={eyes:'head',ears:'head',hat:'head',face:'head',neck:'head',shoulder:'head',pattern:'body',body:'body',pants:'body',gloves:'body',pack:'body',held:'body',boots:'feet',board:'board',trail:'board'};
const cam=new THREE.Vector3(0,1.25,5.2),look_=new THREE.Vector3(0,.95,0);
function rebuild(){try{if(dog)S.remove(dog);dog=buildDog(sel,cs);dog.gear(ski?'ski':'board');S.add(dog);$('err').textContent=''}catch(e){$('err').textContent='Preview error: '+e.message;console.error(e)}}
function persist(){let n=0;for(const t in sel)if(Save.has(sel[t])){Save.d.eq[t]=sel[t];cs[t]?Save.d.col[t]=cs[t]:delete Save.d.col[t];n++}Save.write()}
const unowned=()=>Object.values(sel).map(item).filter(i=>i&&!Save.has(i.id));
function ui(){$('coins').textContent=Save.d.coins;$('gear').textContent=ski?'🏂 Switch to snowboard':'🎿 Switch to skis';
 $('tabs').innerHTML='';[['outfit','🎁 Outfits'],...TYPES].forEach(c=>{const b=document.createElement('button');b.textContent=c[1];b.className=tab===c[0]?'on':'';b.onclick=()=>{tab=c[0];ui()};$('tabs').appendChild(b)});
 $('items').innerHTML='';const inf=$('info');
 if(tab==='outfit'){OUTFITS.forEach(o=>{const b=document.createElement('button');b.className='it'+(cur===o?' on':'');b.innerHTML=o.emoji+' '+o.name+'<small>'+(Save.outfitOwned(o)?'Owned':'🪙 '+o.price+' · full set')+'</small>';
   b.onclick=()=>{TYPES.forEach(t=>{if(t[0]!=='board'&&t[0]!=='trail')sel[t[0]]=t[0]+'_0'});cs={};for(const t in o.items)sel[t]=idOf(t,o.items[t]);Object.assign(cs,o.col);cur=o;rebuild();ui()};$('items').appendChild(b)});
  const o=cur;inf.innerHTML=o?'<b>'+o.name+'</b> '+o.emoji+' · '+Object.keys(o.items).length+'-piece costume<br><br><button class=btn id=a>'+(Save.outfitOwned(o)?'Wear this outfit':Save.d.coins>=o.price?'Buy set 🪙 '+o.price:'Need '+(o.price-Save.d.coins)+' more 🪙')+'</button>':'Pick a costume to try it on.';
  if(o&&$('a'))$('a').onclick=()=>{if(Save.outfitOwned(o)||Save.buyOutfit(o)){persist();ui()}};look();return}
 CATALOG.filter(i=>i.type===tab).forEach(i=>{const b=document.createElement('button'),r=rar(i.price);b.className='it'+(sel[tab]===i.id?' on':'');b.style.boxShadow='inset 0 0 0 2px '+r[1];
  b.innerHTML='<i style="background:'+(i.c==null?'transparent':hex(i.c))+'"></i>'+i.name+'<small>'+(Save.d.eq[tab]===i.id?'✔ Equipped':Save.has(i.id)?'Owned':'🪙 '+i.price)+' · '+r[0]+'</small>';
  b.onclick=()=>{sel[tab]=i.id;persist();rebuild();ui()};$('items').appendChild(b)});
 const i=item(sel[tab]),own=Save.has(i.id),pick=TYPES.find(t=>t[0]===tab)[2]&&i.c!=null;
 let h='<b>'+i.name+'</b> · '+rar(i.price)[0]+' · '+(own?'equipped &amp; saved':'try-on only (not owned)');
 if(pick)h+='<br><br>Colour: <input type=color id=cp value="'+(cs[tab]||hex(i.c))+'"> <button class="btn ghost" id=cr>Reset</button>';
 if(!own)h+='<br><br><button class=btn id=a '+(Save.d.coins>=i.price?'':'disabled')+'>'+(Save.d.coins>=i.price?'Buy &amp; equip 🪙 '+i.price:'Need '+(i.price-Save.d.coins)+' more 🪙')+'</button>';
 inf.innerHTML=h;if(pick){$('cp').oninput=e=>{cs[tab]=e.target.value;rebuild();persist()};$('cr').onclick=()=>{delete cs[tab];rebuild();persist();ui()}}
 if($('a'))$('a').onclick=()=>{if(Save.buy(i.id)){persist();ui()}};look()}
function look(){const u=unowned(),tot=u.reduce((a,i)=>a+i.price,0);$('look').innerHTML=u.length>1?'Your look has <b>'+u.length+'</b> unowned items (🪙 '+tot+') <button class=btn id=ba '+(Save.d.coins>=tot?'':'disabled')+'>Buy all</button>':u.length?'':'✔ Whole look owned';
 if($('ba'))$('ba').onclick=()=>{u.forEach(i=>Save.buy(i.id));persist();ui()}}
$('gear').onclick=()=>{ski=!ski;Save.d.set.gear=ski?1:0;Save.write();rebuild();ui()};
$('rand').onclick=()=>{TYPES.forEach(t=>{const o=CATALOG.filter(i=>i.type===t[0]&&Save.has(i.id));sel[t[0]]=o[Math.random()*o.length|0].id});cs={};persist();rebuild();ui()};
$('reset').onclick=()=>{TYPES.forEach(t=>sel[t[0]]=t[0]+'_0');cs={};persist();rebuild();ui()};
V.onpointerdown=e=>{drag=e.clientX};addEventListener('pointerup',()=>drag=0);addEventListener('pointermove',e=>{if(drag){rot+=(e.clientX-drag)*.01;drag=e.clientX}});
function rs(){R.setSize(V.clientWidth,V.clientHeight);C.aspect=V.clientWidth/V.clientHeight;C.updateProjectionMatrix()}rs();addEventListener('resize',rs);
rebuild();ui();(function t(){tm+=.016;if(!drag)rot+=.006;const v=VW[FO[tab]||'full'];cam.lerp(new THREE.Vector3(...v[0]),.08);look_.lerp(new THREE.Vector3(...v[1]),.08);C.position.copy(cam);C.lookAt(look_);
 if(dog){dog.rotation.y=rot;dog.pose(tab==='board'||tab==='held'?{t:tm,grab:.7,gn:'Indy',crouch:.3}:{t:tm})}R.render(S,C);requestAnimationFrame(t)})();
