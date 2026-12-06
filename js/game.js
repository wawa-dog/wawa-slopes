(()=>{const M=MAPS[MAPID],$=i=>document.getElementById(i),G=20,K={},Y=new V3(0,1,0),X=new V3(1,0,0),H=M.height;
const SET=Save.d.set,R=new THREE.WebGLRenderer({antialias:SET.q>0});R.setPixelRatio(Math.min(devicePixelRatio,[.6,1,2][SET.q]));R.setSize(innerWidth,innerHeight);R.shadowMap.enabled=SET.q>0;document.body.prepend(R.domElement);
const S=new THREE.Scene();S.background=new THREE.Color(M.sky);S.fog=new THREE.Fog(M.sky,M.fog[0],M.fog[1]);
const C=new THREE.PerspectiveCamera(65,innerWidth/innerHeight,.1,2500);const skyU={top:{value:new THREE.Color()},bot:{value:new THREE.Color()}},sky=new THREE.Mesh(new THREE.SphereGeometry(1800,16,12),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:skyU,vertexShader:'varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 top,bot;varying float h;void main(){gl_FragColor=vec4(mix(bot,top,clamp(h*1.6,0.,1.)),1.);}'}));sky.renderOrder=-1;S.add(sky);const hemi=new THREE.HemisphereLight(0xdcecff,0x8091a8,.95);S.add(hemi);
const sun=new THREE.DirectionalLight(M.sun||0xfff1d6,1.2);sun.castShadow=true;sun.shadow.mapSize.set(SET.q>1?2048:1024,SET.q>1?2048:1024);Object.assign(sun.shadow.camera,{left:-50,right:50,top:50,bottom:-50,far:250});sun.shadow.camera.updateProjectionMatrix();S.add(sun,sun.target);{const tp=[[M.sky,M.sun||0xfff1d6,1.2,.95],[0xe9916a,0xffb070,1,.7],[0x0a1233,0x6f86ff,.5,.35]][SET.tod];S.background.set(tp[0]);S.fog.color.set(tp[0]);skyU.bot.value.set(tp[0]);skyU.top.value.set([0x4f8fd6,0x35508f,0x02040f][SET.tod]);sun.color.set(tp[1]);sun.intensity=tp[2];hemi.intensity=tp[3]}$('quests').style.display=$('help').style.display=SET.hud?'':'none';
const W=M.build(S),pivot=new THREE.Group(),dog=buildDog(Save.d.eq,Save.d.col);dog.position.y=-.9;dog.gear(SET.gear?'ski':'board');pivot.add(dog);S.add(pivot);
const P={imp:0,yv:0,sv:0,fv:0,p:new V3(),v:new V3(),yaw:0,gr:true,st:'ride',spin:0,flip:0,grab:0,gt:0,at:0,ch:0,ct:0,cool:0,tilt:new THREE.Quaternion(),cy:0,rel:0},
st={air:0,grabs:0,spin:0,flips:0,grind:0,score:0,rides:0,cork:0,man:0,gl:new Set(),kmh:0,portal:false};let paused=false,total=0,combo=0,comboT=0,gn=new Set(),gdt=0,gsc=0,T=0,sv=0,tt=0,pt=0;
const GR=[['KeyE','Indy'],['KeyQ','Melon'],['KeyR','Nose'],['KeyF','Tail'],['KeyZ','Mute'],['KeyX','Stalefish'],['KeyC','Method'],['KeyV','Japan'],['KeyB','Roast Beef']];
const nrm=(x,z)=>{const e=.6;return new V3(H(x-e,z)-H(x+e,z),2*e,H(x,z-e)-H(x,z+e)).normalize()};
function respawn(){P.p.set(W.spawn[0],H(W.spawn[0],W.spawn[1]),W.spawn[1]);P.v.set(0,0,0);P.yaw=W.yaw||0;P.st='ride';P.gr=true;P.spin=P.flip=P.fv=0;P.cy=P.yaw;P.cam=0}respawn();
const show=t=>{const e=$('trick');e.textContent=t;clearTimeout(pt);pt=setTimeout(()=>e.textContent='',2200)},toast=t=>{$('toast').textContent=t;clearTimeout(tt);tt=setTimeout(()=>$('toast').textContent='',3500)};
function quests(){let h='<b>'+M.name+' quests</b><br>';for(const q of M.quests){if(!Save.d.q[q.id]&&q.test(st)){Save.d.q[q.id]=1;Save.add(q.reward);toast('Quest complete: '+q.text+' +'+q.reward+' 🪙');beep(660,.15,'triangle');setTimeout(()=>beep(880,.2,'triangle'),150);if(q.gift){const id=idOf(q.gift[0],q.gift[1]);if(!Save.has(id)){Save.d.owned.push(id);Save.write();setTimeout(()=>toast('🎁 Unlocked: '+q.gift[1]+'!'),2500)}}}h+=(Save.d.q[q.id]?'✔ ':'○ ')+q.text+' (+'+q.reward+')'+(q.gift?' 🎁'+q.gift[1]:'')+'<br>'}$('quests').innerHTML=h}
addEventListener('keydown',e=>{K[e.code]=1;if(e.code==='Escape'){paused=!paused;$('pause').style.display=paused?'flex':'none'}if(e.code==='KeyT')respawn();if(e.code==='KeyL')P.lreq=1;if(e.code==='Space'&&P.st==='grind')P.rel=1;if(/Space|Arrow/.test(e.code))e.preventDefault()});
addEventListener('keyup',e=>{K[e.code]=0;if(e.code==='Space')P.rel=1});
addEventListener('resize',()=>{R.setSize(innerWidth,innerHeight);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix()});
function crash(){P.st='crash';P.ct=1.4;P.v.multiplyScalar(.35);combo=0;gn.clear();P.gt=0;show('Wipeout!');beep(110,.35,'sawtooth',.25)}
function land(n){const sd=Math.abs(P.spin),fl=Math.abs(P.flip),eS=Math.abs(P.spin-Math.round(P.spin/Math.PI)*Math.PI),eF=Math.abs(P.flip-Math.round(P.flip/6.2832)*6.2832),at=P.at;
 P.gr=true;const d=P.v.dot(n);if(d<0){P.imp=Math.min(1,-d/22*SET.wt);P.v.addScaledVector(n,-d);P.v.multiplyScalar(1-P.imp*.12)}P.sv=P.fv=0;st.air=Math.max(st.air,at);
 if(at>.35&&(eS>.9||eF>.9)){crash();P.spin=P.flip=P.fv=0;return}
 const half=Math.round(sd/Math.PI),fls=Math.round(fl/6.2832),deg=half*180,gs=[...gn],cork=half>=2&&!fls&&P.fmx>.45,perfect=eS<.25&&eF<.25;
 if(at>=.5||half||fls||gs.length){combo=comboT>0?combo+1:1;comboT=4;const pts=Math.round((at*60+deg*2+fls*500+gs.length*150+P.gt*80)*(1+.25*(combo-1))*(cork?1.3:1)*(perfect?1.15:1));total+=pts;
  st.score=Math.max(st.score,pts);st.spin=Math.max(st.spin,deg);st.flips+=fls;st.cork+=cork?1:0;gs.forEach(x=>st.gl.add(x));st.grabs+=gs.length;
  show((fls?(fls>1?fls+'x ':'')+(P.flip>0?'Front':'Back')+' Flip ':'')+(cork?'Cork ':'')+(deg?deg+' ':'')+gs.join('+')+(!deg&&!fls&&!gs.length?'Big Air':'')+'  +'+pts+(perfect?' ✨':'')+(combo>1?'  x'+combo:''));beep(cork?740:520,.14,'triangle')}
 P.spin=P.flip=P.fv=0;gn.clear();P.gt=0}
function up(dt){const p=P.p,v=P.v,sp=Math.hypot(v.x,v.z),steer=SET.air?(K.KeyA?1:0)-(K.KeyD?1:0):(K.KeyA||K.ArrowLeft?1:0)-(K.KeyD||K.ArrowRight?1:0),spIn=SET.air?(K.ArrowLeft?1:0)-(K.ArrowRight?1:0):steer;let cr=0,sit=0,near=null;comboT-=dt;const SHF=K.ShiftLeft||K.ShiftRight;
 if(P.st==='lift'){const L=P.L;P.u+=dt*(K.KeyL?4:1)*7/L.len;p.copy(L.A).addScaledVector(L.d,L.len*Math.min(P.u,1));p.y-=1.4;P.yaw=Math.atan2(L.d.x,L.d.z);sit=1;
  if(P.u>=1){if(L.portal){st.portal=true;quests();P.st='wait';setTimeout(()=>location.href='game.html?map='+L.portal,600)}else{st.rides++;P.st='ride';P.gr=false;P.at=0;v.set(L.d.x*3,0,L.d.z*3)}}}
 else if(P.st==='crash'){P.ct-=dt;v.multiplyScalar(1-2*dt);v.y-=G*dt;p.addScaledVector(v,dt);const h=H(p.x,p.z);if(p.y<h){p.y=h;v.y=0}P.flip+=dt*9;cr=1;if(P.ct<=0){P.st='ride';P.flip=0;P.gr=true;P.yaw=Math.atan2(v.x,v.z)||P.yaw}}
 else if(P.st==='grind'){const r=P.r;P.rt+=P.sg*P.gs*dt/r.len;p.copy(r.a).addScaledVector(r.d,r.len*P.rt);p.y+=.12;P.yaw=Math.atan2(r.d.x*P.sg,r.d.z*P.sg);gdt+=dt;gsc+=dt*120;st.grind=Math.max(st.grind,gdt);cr=.4;
  if(P.rt<0||P.rt>1||P.rel){P.rel=0;v.copy(r.d).multiplyScalar(P.sg*P.gs).add(new V3(0,P.rt<0||P.rt>1?3:8,0));P.gr=false;P.st='ride';P.cool=.5;P.at=0;P.spin=P.flip=0;P.sv=P.yv*.7;P.fmx=0;
   const pts=Math.round(gsc*(1+.25*combo));total+=pts;combo++;comboT=4;show('Rail Grind '+gdt.toFixed(1)+'s  +'+pts)}}
 else if(P.st==='ride'){P.cool-=dt;const n=nrm(p.x,p.z);
  if(P.gr){const brk=(K.KeyS||K.ArrowDown)&&!SHF,tuck=(K.KeyW||K.ArrowUp)&&!SHF;
   v.x+=G*n.y*n.x*dt;v.y+=(-G+G*n.y*n.y)*dt;v.z+=G*n.y*n.z*dt;P.yv+=(steer*2.4*SET.sens/(1+sp*.05)-P.yv)*Math.min(1,dt*7/SET.wt);P.yaw+=P.yv*dt;const bt=(K.ShiftLeft||K.ShiftRight)&&sp>3;if(bt){P.bacc=(P.bacc||0)+Math.abs(P.yv)*dt;P.yv*=1+dt*2}else if(P.bacc>0){const h=Math.floor(P.bacc/Math.PI);if(h>0){const pts=h*90;total+=pts;combo++;comboT=4;show('Butter '+h*180+'  +'+pts)}P.bacc=0}
   const pr=SHF&&sp>2&&!steer?((K.KeyW||K.ArrowUp?1:0)-(K.KeyS||K.ArrowDown?1:0)):0;if(pr){P.mt=(P.mt||0)+dt;P.mk=pr;st.man+=dt;v.multiplyScalar(1-.1*dt)}else if(P.mt>0){if(P.mt>.5){const nm=(P.mk<0?'Tail':'Nose')+(P.mt>1?' Walk ':' Press ')+P.mt.toFixed(1)+'s',pts=Math.round(P.mt*(P.mt>1?170:110)*(1+.25*combo));total+=pts;combo++;comboT=4;show(nm+'  +'+pts);beep(600,.12,'triangle')}P.mt=0}P.wk=pr&&P.mt>1?1:0;P.pr=pr;
   const f=new V3(Math.sin(P.yaw),0,Math.cos(P.yaw));f.addScaledVector(n,-f.dot(n)).normalize();const vf=v.dot(f),lat=v.clone().addScaledVector(f,-vf);
   v.copy(f).multiplyScalar(vf).addScaledVector(lat,Math.max(0,1-(brk?3:bt?1.5:(SET.gear?7:5.5))*dt));if(tuck&&vf<14)v.addScaledVector(f,5*dt);
   const s=v.length();if(s>.01){v.multiplyScalar(Math.max(0,1-((tuck?.0035:.0054)*s+(brk?1.4:.03))*dt))}
   if(K.Space)P.ch=Math.min(1,P.ch+1.25*dt);cr=P.ch+(tuck?.25:0);
   if(P.rel){P.rel=0;v.addScaledVector(n,6+P.ch*7);v.y+=1;P.gr=false;P.ch=0;P.at=0;P.spin=P.flip=0;P.sv=P.yv*.7;P.fmx=0}}
  else{P.at+=dt;v.y-=G*dt;v.multiplyScalar(1-.01*dt);P.sv=Math.max(-8,Math.min(8,(P.sv+spIn*14/SET.wt*dt)*Math.pow(.55,dt)));P.fv=Math.max(-6.5,Math.min(6.5,(P.fv+((K.KeyW?1:0)-(K.KeyS?1:0))*(SET.inv?-1:1)*9/SET.wt*dt)*Math.pow(.55,dt)));P.spin+=P.sv*dt;P.flip+=P.fv*dt;P.fmx=Math.max(P.fmx||0,Math.abs(P.flip));
   const g=(GR.find(x=>K[x[0]])||[0,''])[1];if(g)P.gn=g;P.grab+=((g?1:0)-P.grab)*Math.min(1,dt*10);if(g){gn.add(g);P.gt+=dt}cr=.3;P.rel=0}
  if(!P.gr&&P.cool<=0)for(const r of W.rails){const t0=p.clone().sub(r.a).dot(r.d),c=r.a.clone().addScaledVector(r.d,THREE.MathUtils.clamp(t0,0,r.len)),t=t0/r.len,dx=p.x-c.x,dz=p.z-c.z,dy=p.y-c.y;
   if(dx*dx+dz*dz<.8&&dy>-.3&&dy<1.1&&t>.02&&t<.98){P.st='grind';P.r=r;P.rt=t;P.sg=v.dot(r.d)>=0?1:-1;P.gs=Math.max(8,sp);gdt=0;gsc=0;break}}
  if(P.st==='ride'){p.addScaledVector(v,dt);const h=H(p.x,p.z),n2=nrm(p.x,p.z);
   if(P.gr){if(p.y-h<.4&&v.dot(n2)<2.6){p.y=h;const d=v.dot(n2);if(d<0)v.addScaledVector(n2,-d)}else{P.gr=false;P.at=0;P.spin=P.flip=0;P.sv=P.yv*.7;P.fmx=0;gn.clear();P.gt=0}}
   else if(p.y<=h){p.y=h;land(n2)}
   if(P.st==='ride'&&P.gr)for(const L of W.lifts)if(Math.hypot(p.x-L.A.x,p.z-L.A.z)<10)near=L;
   if(near&&P.lreq){P.st='lift';P.L=near;P.u=0}
   if(p.y<H(p.x,p.z)-20||p.z>M.b[3]-5||p.x>M.b[1]-5||p.x<M.b[0]+5||p.z<M.b[2]+5)respawn()}}
 P.lreq=0;st.kmh=Math.max(st.kmh,sp*3.6);
 $('prompt').textContent=near?'Press L to ride: '+near.name+' (hold L = faster)':'';
 const tq=new THREE.Quaternion();if(P.gr&&P.st==='ride')tq.setFromUnitVectors(Y,nrm(p.x,p.z));P.tilt.slerp(tq,Math.min(1,dt*(P.gr?10:3)));
 const q=new THREE.Quaternion().setFromAxisAngle(Y,P.yaw+P.spin),qx=new THREE.Quaternion().setFromAxisAngle(X,P.flip+(P.bp=(P.bp||0)+((P.gr&&P.pr?P.pr*(P.mt>1?.75:.5):0)-(P.bp||0))*.15));const lz=new THREE.Quaternion().setFromAxisAngle(new V3(0,0,1),P.gr?-P.yv*.1*Math.min(1,sp/15):0);pivot.quaternion.copy(P.tilt).multiply(q).multiply(lz).multiply(qx);
 pivot.position.copy(p).addScaledVector(Y.clone().applyQuaternion(P.tilt),.9);P.imp*=Math.exp(-dt*5);dog.pose({crouch:Math.min(1,cr+P.imp*1.3),grab:P.st==='ride'?P.grab:0,steer,sit,t:T,sp,gn:P.gn,walk:P.wk||0});if(P.gr)P.grab*=.8;
 const tgt=P.st==='ride'&&sp>6?Math.atan2(v.x,v.z):P.yaw;let df=tgt-P.cy;df=Math.atan2(Math.sin(df),Math.cos(df));P.cy+=df*Math.min(1,dt*3);
 const cp=p.clone().add(new V3(-Math.sin(P.cy)*SET.cam,SET.cam*.44-P.imp*1.5,-Math.cos(P.cy)*SET.cam));if(!P.cam){C.position.copy(cp);P.cam=1}else C.position.lerp(cp,1-Math.exp(-dt*8));C.lookAt(p.x,p.y+1.6,p.z);C.fov+=((SET.fov+sp*.35)-C.fov)*.1;C.updateProjectionMatrix();sky.position.copy(C.position);SN.update(dt,C.position);$('vig').style.opacity=Math.min(.85,Math.max(0,(sp-24)/28));
 sun.position.set(p.x+40,p.y+80,p.z+30);sun.target.position.copy(p);
 Save.d.play+=dt;if(Save.d.play>=1800){Save.d.play-=1800;Save.add(400);toast('30 minutes played! +400 🪙')}
 sv+=dt;if(sv>5){sv=0;Save.write()}
 fx(dt,sp);$('coins').textContent=Save.d.coins;$('pfill').style.width=Save.d.play/18+'%';$('spd').textContent=Math.round(sp*(SET.mph?2.237:3.6))+(SET.mph?' mph · ':' km/h · ')+total+' pts';}
let AC;function beep(f,d=.12,ty='sine',g=.15){if(!SET.vol)return;try{AC=AC||new AudioContext();const o=AC.createOscillator(),n=AC.createGain();o.type=ty;o.frequency.value=f;n.gain.value=g*SET.vol/100;n.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.connect(n);n.connect(AC.destination);o.start();o.stop(AC.currentTime+d)}catch(e){}}
const SN=(()=>{const n=SET.fx?500:0,g=new THREE.BufferGeometry(),a=new Float32Array(n*3);for(let i=0;i<n*3;i++)a[i]=(Math.random()-.5)*70;g.setAttribute('position',new THREE.BufferAttribute(a,3));const o=new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:.18,transparent:true,opacity:.8,depthWrite:false}));o.frustumCulled=false;S.add(o);
 return{update(dt,c){if(!n)return;const w=(v,m)=>m+(((v-m+35)%70)+70)%70-35;for(let i=0;i<n;i++){a[i*3+1]-=dt*(2+(i%5)*.4);a[i*3]+=Math.sin(T+i)*dt*.3;a[i*3]=w(a[i*3],c.x);a[i*3+1]=w(a[i*3+1],c.y);a[i*3+2]=w(a[i*3+2],c.z)}g.attributes.position.needsUpdate=true}}})();
const TR=(()=>{const n=240,g=new THREE.BufferGeometry(),pos=new Float32Array(n*3).fill(-1e4),m=new THREE.PointsMaterial({color:new THREE.Color(Save.d.col.trail||item(Save.d.eq.trail).c),size:.45,transparent:true,opacity:.85,depthWrite:false});
 g.setAttribute('position',new THREE.BufferAttribute(pos,3));const o=new THREE.Points(g,m);o.frustumCulled=false;S.add(o);return{pos,g,i:0,life:new Float32Array(n),n}})();
let wa;function audio(){if(wa||!SET.vol)return;try{const a=new AudioContext(),b=a.createBuffer(1,a.sampleRate*2,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=a.createBufferSource();s.buffer=b;s.loop=true;const f=a.createBiquadFilter();f.type='lowpass';const g=a.createGain();g.gain.value=0;s.connect(f);f.connect(g);g.connect(a.destination);s.start();wa={f,g}}catch(e){}}
addEventListener('keydown',audio);
function fx(dt,sp){if(wa){wa.g.gain.value=SET.vol/100*Math.min(.5,sp/60)*(P.gr?1.2:.6);wa.f.frequency.value=300+sp*40}
 if(SET.fx){if(P.gr&&sp>4){const i=TR.i++%TR.n,e=i*3;TR.pos[e]=P.p.x+(Math.random()-.5)*.6;TR.pos[e+1]=P.p.y+.15;TR.pos[e+2]=P.p.z+(Math.random()-.5)*.6;TR.life[i]=.9}
  for(let i=0;i<TR.n;i++)if(TR.life[i]>0){TR.life[i]-=dt;TR.pos[i*3+1]+=dt*.6;if(TR.life[i]<=0)TR.pos[i*3+1]=-1e4}TR.g.attributes.position.needsUpdate=true}
 if(W.pick)for(const c of W.pick)if(c.visible){c.rotation.z+=dt*3;if(c.position.distanceTo(P.p)<3){c.visible=false;Save.add(10);toast('+10 🪙');beep(990,.12,'square',.08);st.coins=(st.coins||0)+1}}}
let last=performance.now(),qt=0;
(function loop(n){const dt=Math.min(.05,(n-last)/1000);last=n;T+=dt;if(!paused)up(dt);W.upd(T);qt-=dt;if(qt<=0){qt=.4;quests()}R.render(S,C);requestAnimationFrame(loop)})(last);
addEventListener('beforeunload',()=>Save.write())})();
