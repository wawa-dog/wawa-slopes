// WaWa Dog v2: detailed standing sighthound. eq = equipped ids, col = custom colour overrides
function buildDog(eq,col={}){
const I=t=>item(eq[t]||t+'_0'),C=t=>col[t]||I(t).c,mt=(c,r=.7,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m}),blk=mt(0x0a0a0c,.25),
cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t},
rn=(a,b)=>a+Math.random()*(b-a);
const fc=new THREE.Color(C('fur')),pc=new THREE.Color(C('pattern')||0xffffff),pt=I('pattern').s;
const furTex=cv(256,256,(g,w,h)=>{g.fillStyle=fc.getStyle();g.fillRect(0,0,w,h);
 if(pt==='belly'||pt==='tux'){const gr=g.createLinearGradient(0,h,0,pt==='tux'?h*.4:h*.65);gr.addColorStop(0,pc.getStyle());gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)}
 g.fillStyle=pc.getStyle();if(pt==='spots')for(let i=0;i<22;i++){g.beginPath();g.ellipse(rn(0,w),rn(0,h),rn(8,22),rn(6,16),rn(0,3),0,7);g.fill()}
 if(pt==='stripes')for(let i=0;i<9;i++)g.fillRect(i*30+rn(0,8),0,rn(8,14),h);
 for(let i=0;i<1500;i++){g.fillStyle=Math.random()<.5?'rgba(255,255,255,.07)':'rgba(0,0,0,.07)';g.fillRect(rn(0,w),rn(0,h),2,2)}});
const fur=new THREE.MeshStandardMaterial({map:furTex,roughness:.92}),pink=mt(0xd98a8a,.8);
const Sp=(r,w=20,h=16)=>new THREE.SphereGeometry(r,w,h),Cy=(a,b,h,s=16)=>new THREE.CylinderGeometry(a,b,h,s),Lt=(pts,s=24)=>new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(p[0],p[1])),s),
add=(p,g,m,x=0,y=0,z=0,sx=1,sy=1,sz=1)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;p.add(o);return o},
grp=(p,x=0,y=0,z=0)=>{const g=new THREE.Group();g.position.set(x,y,z);p.add(g);return g};
const root=new THREE.Group(),body=grp(root);body.rotation.y=Math.PI/2;const hip=grp(body,0,1,0);
// torso (deep chest, tucked waist) + pelvis
add(hip,Lt([[0,-.05],[.13,-.04],[.18,.06],[.16,.22],[.15,.34],[.19,.48],[.225,.6],[.2,.72],[.12,.78],[0,.8]]),fur,0,0,0,.9,1,1.05);
add(hip,Sp(.17),fur,0,.02,-.02,1,.9,1.05);
const jt=I('body').s,jc=C('body'),jm=jc!=null&&jt!=='none'?mt(jc,.55):null;
if(jm){add(hip,Lt([[0,-.03],[.2,-.02],[.2,.08],[.185,.24],[.175,.34],[.215,.48],[.245,.6],[.22,.72],[.15,.8],[0,.82]]),jm,0,0,0,.9,1,1.05);
 add(hip,new THREE.TorusGeometry(.2,.02,8,24),jm,0,.02,0).rotation.x=Math.PI/2;
 if(jt==='puffer')for(let y=.12;y<.7;y+=.13)add(hip,new THREE.TorusGeometry(.175+(y>.4?.06:0)+.01,.012,6,24),jm,0,y,0,.9,1,1.05).rotation.x=Math.PI/2;
 if(jt==='race'){add(hip,new THREE.BoxGeometry(.04,.8,.5),mt(0xffffff,.5),0,.38,.1);add(hip,new THREE.BoxGeometry(.5,.04,.5),mt(0xff3a3a,.5),0,.5,0)}
 add(hip,new THREE.TorusGeometry(.1,.03,8,18),jm,0,.74,0).rotation.x=Math.PI/2;add(hip,new THREE.BoxGeometry(.012,.5,.01),mt(0xcccccc,.3,.8),0,.45,.235)}
// neck
const neck=grp(hip,0,.76,0);add(neck,Lt([[0,0],[.1,0],[.075,.2],[.062,.4],[.07,.56],[0,.6]],18),fur);
const nk=I('neck');if(nk.s==='scarf'||nk.s==='bandana'||nk.s==='collar'){const o=add(neck,new THREE.TorusGeometry(.085,nk.s==='collar'?.015:.04,10,22),mt(C('neck'),.9),0,.14,0);o.rotation.x=Math.PI/2;if(nk.s==='scarf')add(neck,Cy(.04,.03,.3,8),mt(C('neck'),.9),.08,.0,.07)}
if(nk.s==='bandana')add(neck,new THREE.ConeGeometry(.07,.12,3),mt(C('neck'),.9),0,.12,.09).rotation.x=2.6;
if(nk.s==='chain')add(hip,new THREE.TorusGeometry(.21,.012,8,30),mt(C('neck'),.2,1),0,.68,.05).rotation.x=Math.PI/2;
// head
const hy=grp(neck,0,.62,0);hy.rotation.y=-Math.PI/2;const head=grp(hy);
add(head,Sp(.145),fur,0,0,-.01,1,.95,1.1);add(head,Sp(.1),fur,0,.1,-.03,1.1,.7,1);
add(head,Lt([[.0,-.14],[.07,-.14],[.052,-.04],[.04,.06],[.028,.14],[0,.15]],14),fur,0,0,0).rotation.set(Math.PI/2+.12,0,0);
const mz=head.children[head.children.length-1];mz.position.set(0,-.05,.2);
add(head,Sp(.045,12,10),blk,0,-.02,.35,1.2,.8,1);add(head,Cy(.045,.04,.2,10),fur,0,-.095,.21,1,.45,1).rotation.x=Math.PI/2;
add(head,new THREE.BoxGeometry(.1,.006,.15),blk,0,-.085,.22);
const ec=new THREE.Color(C('eyes'));
[1,-1].forEach(s=>{add(head,Sp(.062),mt(ec,.15),s*.108,.05,.085);add(head,Sp(.04),blk,s*.118,.05,.12);add(head,Sp(.016,8,8),mt(0xffffff,.1),s*.122,.075,.145);add(head,Sp(.008,8,8),mt(0xffffff,.1),s*.112,.03,.15);
 add(head,Sp(.07,12,8),fur,s*.108,.085,.075,1,.35,1);
 for(let k=0;k<3;k++){const w=add(head,Cy(.002,.002,.12,4),blk,s*.07,-.065-k*.012,.3);w.rotation.set(0,0,s*(1.1+k*.25))}
 const es=I('ears').s,e=grp(head,s*.12,.09,-.06);
 if(es==='rose'){add(e,Sp(.1),fur,s*.04,0,0,.22,.75,.5);add(e,Sp(.07),pink,s*.03,0,.012,.12,.55,.3);e.rotation.z=-s*.8;e.rotation.x=.4}
 else if(es==='perk'){add(e,new THREE.ConeGeometry(.07,.2,8),fur,0,.1,0,.7,1,.35);add(e,new THREE.ConeGeometry(.045,.14,8),pink,0,.09,.02,.6,1,.3);e.rotation.z=-s*.25}
 else{add(e,Sp(.1),fur,s*.06,-.1,0,.3,1,.6);e.rotation.z=s*.25}
 e.userData.s=s;(root.ears=root.ears||[]).push(e)});
const H=I('hat'),F=I('face'),hc=C('hat'),hm=hc!=null?mt(hc,.7):null;
if(H.s==='beanie'){add(head,new THREE.SphereGeometry(.17,20,12,0,6.3,0,1.6),hm,0,.06,-.02);add(head,new THREE.TorusGeometry(.165,.02,8,24),hm,0,.07,-.02).rotation.x=Math.PI/2;add(head,Sp(.05),mt(0xffffff),0,.24,-.02)}
if(H.s==='helmet'){add(head,new THREE.SphereGeometry(.18,20,12,0,6.3,0,1.75),mt(hc,.2,.3),0,.05,-.02);add(head,Cy(.17,.17,.02,20),blk,0,.1,.09,1,1,.5)}
if(H.s==='cap'){add(head,new THREE.SphereGeometry(.16,20,12,0,6.3,0,1.5),hm,0,.07,-.02);add(head,Cy(.12,.12,.012,16),hm,0,.1,.18,1,1,.8)}
if(H.s==='band')add(head,new THREE.TorusGeometry(.15,.022,8,24),hm,0,.07,-.01).rotation.x=Math.PI/2;
if(H.s==='tophat'){add(head,Cy(.2,.2,.02),hm,0,.14,0);add(head,Cy(.11,.11,.26),hm,0,.27,0);add(head,Cy(.112,.112,.04),mt(0xd33a3a),0,.18,0)}
if(H.s==='crown'){const m=mt(hc,.25,.9);add(head,Cy(.12,.14,.1),m,0,.17,0);for(let i=0;i<6;i++){const a=i*1.0472;add(head,new THREE.ConeGeometry(.03,.1,6),m,Math.sin(a)*.125,.27,Math.cos(a)*.125)}}
const gold=mt(0xffd23f,.25,.9),brn=mt(hc||0x6b4a2a,.9),wht=mt(0xffffff,.9);
if(H.s==='cowboy'){add(head,Cy(.27,.27,.014,28),hm,0,.12,0).scale.z=.85;add(head,Cy(.12,.15,.15,20),hm,0,.2,0);add(head,Cy(.152,.152,.03,20),blk,0,.15,0)}
if(H.s==='santa'){add(head,new THREE.ConeGeometry(.15,.34,18),hm,0,.26,-.04).rotation.x=-.25;add(head,new THREE.TorusGeometry(.15,.04,8,22),wht,0,.09,-.01).rotation.x=Math.PI/2;add(head,Sp(.05),wht,0,.42,-.12)}
if(H.s==='party'){add(head,new THREE.ConeGeometry(.1,.3,16),hm,0,.27,0);add(head,Sp(.035),gold,0,.43,0)}
if(H.s==='antlers')[1,-1].forEach(s=>{const a=grp(head,s*.09,.13,-.03);a.rotation.z=-s*.5;add(a,Cy(.012,.016,.28,6),brn,0,.14,0);[.08,.18].forEach(y=>{add(a,Cy(.008,.012,.14,6),brn,s*.05,y+.04,0).rotation.z=-s*.9})});
if(H.s==='halo')add(head,new THREE.TorusGeometry(.13,.015,8,28),new THREE.MeshBasicMaterial({color:hc}),0,.36,-.02).rotation.x=Math.PI/2;
if(H.s==='phones'){const hp=mt(hc,.4,.3);add(head,new THREE.TorusGeometry(.17,.012,8,24,Math.PI),hp,0,0,-.02);[1,-1].forEach(s=>add(head,Cy(.06,.06,.04,16),hp,s*.17,0,-.02).rotation.z=Math.PI/2)}
if(H.s==='bunny')[1,-1].forEach(s=>{add(head,Sp(.05),fur,s*.06,.32,-.04,.6,3.2,.4).rotation.z=-s*.15;add(head,Sp(.03),pink,s*.06,.32,-.025,.5,2.6,.2).rotation.z=-s*.15});
if(H.s==='prop'){add(head,new THREE.SphereGeometry(.16,16,10,0,6.3,0,1.4),hm,0,.07,-.02);add(head,Cy(.01,.01,.06,6),blk,0,.22,0);root.prop=grp(head,0,.25,0);add(root.prop,new THREE.BoxGeometry(.3,.008,.04),mt(0xd33a3a),0,0,0);add(root.prop,new THREE.BoxGeometry(.04,.008,.3),mt(0x2d6cdf),0,0,0)}
if(H.s==='chef'){add(head,Cy(.15,.15,.08,18),wht,0,.12,0);add(head,Sp(.17),wht,0,.26,0,1,.8,1)}
if(H.s==='space'){add(head,Sp(.23,24,18),new THREE.MeshStandardMaterial({color:0xbfe6ff,transparent:true,opacity:.28,roughness:.05,metalness:.2}),0,0,0);add(head,new THREE.TorusGeometry(.2,.03,10,24),mt(0xeeeeee,.4),0,-.12,-.02).rotation.x=Math.PI/2}
if(['goggles','shades','round'].includes(F.s)){const fcl=C('face'),lm=F.s==='goggles'?new THREE.MeshStandardMaterial({color:fcl,roughness:.1,metalness:.6,transparent:true,opacity:.85}):F.s==='round'?mt(fcl,.1,.4):blk;
 [1,-1].forEach(s=>{const l=add(head,F.s==='round'?Sp(.062,16,12):Cy(.075,.075,.035),lm,s*.085,.06,.14,1,1,F.s==='round'?.4:1);if(F.s!=='round')l.rotation.x=Math.PI/2;
  if(F.s==='goggles')add(head,new THREE.TorusGeometry(.078,.01,8,18),blk,s*.085,.06,.155)});
 add(head,new THREE.BoxGeometry(.06,.01,.01),blk,0,.065,.16);if(F.s==='goggles')add(head,new THREE.TorusGeometry(.155,.014,8,24),blk,0,.06,-.01).rotation.x=Math.PI/2}
const fcc=C('face')||0xffd23f;
if(F.s==='monocle'){add(head,new THREE.TorusGeometry(.065,.01,8,20),gold,.108,.05,.15);add(head,Cy(.06,.06,.005,16),new THREE.MeshStandardMaterial({color:0xcfefff,transparent:true,opacity:.4}),.108,.05,.15).rotation.x=Math.PI/2;add(head,Cy(.003,.003,.3,4),gold,.12,-.1,.12)}
if(F.s==='stache')[1,-1].forEach(s=>add(head,Sp(.04),mt(fcc,.9),s*.035,-.045,.345,1.7,.6,1).rotation.z=s*.35);
if(F.s==='clown')add(head,Sp(.05),mt(fcc,.3),0,-.015,.375);
if(F.s==='patch'){add(head,Cy(.07,.07,.012,16),blk,-.108,.05,.15).rotation.x=Math.PI/2;add(head,new THREE.TorusGeometry(.15,.006,6,24),blk,0,.08,-.01).rotation.x=Math.PI/2-.2}
if(F.s==='vr'){add(head,new THREE.BoxGeometry(.3,.1,.1),blk,0,.055,.14);add(head,new THREE.BoxGeometry(.26,.03,.01),new THREE.MeshBasicMaterial({color:fcc}),0,.055,.195);add(head,new THREE.TorusGeometry(.155,.015,8,24),blk,0,.06,-.01).rotation.x=Math.PI/2}
const nc=C('neck')||0xffffff,nm=mt(nc,.7);
if(nk.s==='bow'){[1,-1].forEach(s=>add(neck,new THREE.ConeGeometry(.05,.1,10),nm,s*.06,.1,.09).rotation.z=s*Math.PI/2);add(neck,Sp(.025),nm,0,.1,.09)}
if(nk.s==='tie'){add(hip,new THREE.ConeGeometry(.04,.3,8),nm,0,.52,.225,1,1,.4).rotation.z=Math.PI;add(hip,Sp(.035),nm,0,.7,.215)}
if(nk.s==='medal'){add(hip,Cy(.06,.06,.012,16),mt(nc,.25,.9),0,.5,.235).rotation.x=Math.PI/2;add(hip,Cy(.015,.015,.15,6),mt(0xd33a3a),0,.6,.23)}
if(nk.s==='lei')for(let i=0;i<12;i++){const a=i*.5236;add(neck,Sp(.028),mt([0xff5fa8,0xffd23f,0xffffff,0xff8a1e][i%4],.6),Math.sin(a)*.1,.12,Math.cos(a)*.1)}
// limbs
const bt=I('boots').c!=null,gl=I('gloves').c!=null,pn=I('pants'),pm=pn.c!=null?mt(C('pants'),.8):null;
const legs=[1,-1].map(s=>{const t=grp(hip,s*.2,0,0);add(t,Lt([[0,.05],[.085,.03],[.075,-.2],[.052,-.5],[0,-.52]],14),fur);if(pm&&pn.s!=='none')add(t,Cy(.098,.084,pn.s==='short'?.28:.5,14),pm,0,pn.s==='short'?-.14:-.25,0);
 const k=grp(t,0,-.5,0);add(k,Sp(.058),fur);add(k,Lt([[0,0],[.058,-.02],[.052,-.25],[.04,-.48],[0,-.5]],14),fur);if(pm&&pn.s==='long')add(k,Cy(.082,.07,.48,14),pm,0,-.25,0);
 const f=grp(k,0,-.5,0);add(f,Sp(.05,12,10),fur,0,0,.04,1,.8,1.9);for(let i=-1;i<2;i++)add(f,Sp(.017,8,8),fur,i*.028,-.012,.135);
 if(bt){const bm=mt(C('boots'),.6);add(f,Cy(.075,.085,.2,14),bm,0,.06,0);add(f,Sp(.075,14,10),bm,0,-.02,.07,1,.7,1.7);add(f,new THREE.BoxGeometry(.15,.025,.3),blk,0,-.06,.06)}return[t,k,f]});
const arms=[1,-1].map(s=>{const a=grp(hip,s*.25,.62,0);add(a,Sp(.06),jm||fur);add(a,Lt([[0,0],[.055,-.02],[.048,-.27],[0,-.28]],12),jm||fur);
 const e=grp(a,0,-.28,0);add(e,Sp(.042),fur);add(e,Lt([[0,0],[.045,-.02],[.035,-.26],[0,-.27]],12),fur);const h=grp(e,0,-.27,0);
 if(gl){const gm=mt(C('gloves'),.7);add(h,Sp(.07,14,10),gm,0,-.03,0,1,1.1,1);add(h,Cy(.065,.06,.08,12),gm,0,.03,0)}else{add(h,Sp(.045),fur,0,-.03,0,1,1.1,1);for(let i=-1;i<2;i++)add(h,Sp(.014,8,8),fur,i*.022,-.07,.01)}
 a.s=s;a.e=e;a.h=h;return a});
// tail
const tail=grp(hip,0,.05,-.18);const tl=[];let tp=tail;for(let i=0;i<6;i++){const g=grp(tp,0,i?-.09:0,i?0:0);add(g,Cy(.03-i*.004,.026-i*.004,.1,8),fur,0,-.05,0);tp=g;tl.push(g)}tail.rotation.x=.4;
// back items
const pk=I('pack'),pc2=C('pack');if(pk.s==='pack'){const m=mt(pc2,.8);add(hip,new THREE.BoxGeometry(.26,.34,.14),m,0,.5,-.25);add(hip,new THREE.BoxGeometry(.2,.1,.02),blk,0,.45,-.33);[1,-1].forEach(s=>add(hip,new THREE.BoxGeometry(.03,.3,.02),blk,s*.1,.55,-.2))}
if(pk.s==='cape')add(hip,new THREE.PlaneGeometry(.45,.8),new THREE.MeshStandardMaterial({color:pc2,side:2,roughness:.8}),0,.35,-.27).rotation.x=.1;
if(pk.s==='wings')[1,-1].forEach(s=>{const w=add(hip,new THREE.ConeGeometry(.12,.5,4),mt(pc2,.5),s*.28,.62,-.26,.3,1,1);w.rotation.z=-s*.9;w.scale.z=.2});
if(pk.s==='jet')[1,-1].forEach(s=>{add(hip,Cy(.06,.06,.4,14),mt(pc2,.4,.6),s*.09,.5,-.27);add(hip,new THREE.ConeGeometry(.045,.15,10),new THREE.MeshBasicMaterial({color:0xff9a2a}),s*.09,.22,-.27).rotation.x=Math.PI});
if(pk.s==='angel')[1,-1].forEach(s=>{const w=grp(hip,s*.12,.68,-.27);for(let i=0;i<5;i++){add(w,Sp(.07),mt(pc2,.6),s*(.14+i*.07),.05+i*.015,0,.45,2.3-i*.22,.25).rotation.z=-s*(.95+i*.12)}});
if(pk.s==='dragon')[1,-1].forEach(s=>{const w=grp(hip,s*.12,.68,-.27);w.rotation.z=-s*.3;for(let i=0;i<3;i++)add(w,Cy(.012,.008,.55,5),mt(pc2,.5),s*(.12+i*.12),.1,0).rotation.z=-s*(.9+i*.35);add(w,new THREE.ConeGeometry(.28,.55,3),mt(pc2,.7),s*.25,.12,0,1,1,.06).rotation.z=-s*1.3});
const pe=I('shoulder').s;if(pe!=='none'){const q=grp(hip,.25,.84,0);root.pet=q;q.rotation.y=-.4;const wh=mt(0xffffff,.9),bk=mt(0x16161c,.8),or=mt(0xff8a1e,.6),cy=new THREE.MeshBasicMaterial({color:0x5ee1ff});
 if(pe==='penguin'){add(q,Sp(.07),bk,0,.08,0,1,1.3,.9);add(q,Sp(.05),wh,0,.07,.03,1,1.2,.8);add(q,Sp(.045),bk,0,.2,0);add(q,new THREE.ConeGeometry(.015,.04,8),or,0,.195,.045).rotation.x=Math.PI/2;[1,-1].forEach(s=>{add(q,Sp(.012),wh,s*.015,.215,.035);add(q,Sp(.02),or,s*.03,0,.03,1,.4,1.5)})}
 if(pe==='snowman'){add(q,Sp(.07),wh,0,.07,0);add(q,Sp(.05),wh,0,.18,0);add(q,new THREE.ConeGeometry(.01,.05,6),or,0,.18,.055).rotation.x=Math.PI/2;[1,-1].forEach(s=>add(q,Sp(.007),bk,s*.02,.195,.045))}
 if(pe==='duck'){const y=mt(0xffd23f,.5);add(q,Sp(.06),y,0,.06,0,1,.9,1.2);add(q,Sp(.04),y,0,.14,.04);add(q,new THREE.BoxGeometry(.04,.015,.04),or,0,.135,.085)}
 if(pe==='robot'){const m=mt(0xb8c4d0,.3,.8);add(q,new THREE.BoxGeometry(.1,.1,.1),m,0,.07,0);add(q,new THREE.BoxGeometry(.08,.07,.08),m,0,.17,0);add(q,Cy(.004,.004,.07,4),m,0,.24,0);add(q,Sp(.012),cy,0,.28,0);add(q,new THREE.BoxGeometry(.06,.015,.01),cy,0,.17,.042)}}
const hd=I('held');if(hd.s!=='none')arms.forEach(a=>{const hc2=C('held')||0x333333,m=mt(hc2,.5);
 if(hd.s==='poles'){add(a.h,Cy(.012,.012,1.2,6),m,0,-.1,.1).rotation.x=.45;add(a.h,Cy(.07,.07,.01,12),blk,0,-.1-.6*Math.cos(.45),.1-.6*Math.sin(.45)).rotation.x=Math.PI/2}
 if(hd.s==='glow')add(a.h,Cy(.02,.02,.3,8),new THREE.MeshBasicMaterial({color:hc2}),0,-.02,0).rotation.z=a.s*.6;
 if(hd.s==='flag'){add(a.h,Cy(.012,.012,.9,6),blk,0,.3,0);add(a.h,new THREE.PlaneGeometry(.3,.2),new THREE.MeshStandardMaterial({color:hc2,side:2}),.15,.62,0)}
 if(hd.s==='ball')add(a.h,Sp(.07),wht,0,-.08,.05)});
const au=I('aura');if(au.s!=='none'){const am=new THREE.MeshBasicMaterial({color:C('aura'),transparent:true,opacity:.7});root.orb=grp(hip,0,.4,0);
 if(au.s==='ring')[0,1].forEach(i=>add(root.orb,new THREE.TorusGeometry(.62+i*.12,.012,8,48),am).rotation.set(Math.PI/2+i*.5,i*.4,0));
 else for(let i=0;i<7;i++){const a=i*.8976;add(root.orb,Sp(.035,8,8),am,Math.sin(a)*.65,Math.sin(i*1.7)*.4,Math.cos(a)*.65)}}
// board
const nb=root.children.length;const bd=I('board'),bcol=new THREE.Color(C('board')),bt2=cv(256,512,(g,w,h)=>{g.fillStyle=bcol.getStyle();g.fillRect(0,0,w,h);g.fillStyle='rgba(255,255,255,.85)';
 if(bd.s==='stripes')for(let i=0;i<6;i++)g.fillRect(0,40+i*80,w,18);
 if(bd.s==='flames'){g.fillStyle='#ffd23f';for(let i=0;i<7;i++){g.beginPath();g.moveTo(i*40,h);g.quadraticCurveTo(i*40+10,h-120-i*20,i*40+20,h-200-(i%3)*50);g.quadraticCurveTo(i*40+30,h-100,i*40+40,h);g.fill()}}
 if(bd.s==='stars')for(let i=0;i<60;i++){g.fillRect(rn(0,w),rn(0,h),rn(1,4),rn(1,4))}});
const sh=new THREE.Shape();sh.moveTo(-.17,-.65);sh.lineTo(.17,-.65);sh.quadraticCurveTo(.2,-.8,0,-.84);sh.quadraticCurveTo(-.2,-.8,-.17,-.65);sh.moveTo(-.17,-.65);
const sh2=new THREE.Shape();sh2.moveTo(-.17,-.65);sh2.quadraticCurveTo(-.2,-.8,0,-.84);sh2.quadraticCurveTo(.2,-.8,.17,-.65);sh2.lineTo(.17,.65);sh2.quadraticCurveTo(.2,.8,0,.84);sh2.quadraticCurveTo(-.2,.8,-.17,.65);sh2.closePath();
const bg=new THREE.ExtrudeGeometry(sh2,{depth:.035,bevelEnabled:true,bevelSize:.01,bevelThickness:.008,bevelSegments:2,curveSegments:8});bg.rotateX(-Math.PI/2);bg.translate(0,.035,0);
bt2.repeat.set(1/.4,1/1.7);bt2.offset.set(.5,.5);
const bo=add(root,bg,[new THREE.MeshStandardMaterial({map:bt2,roughness:.35,metalness:.1}),mt(0x222428,.4,.6)],0,0,0);
[1,-1].forEach(s=>{add(root,new THREE.BoxGeometry(.2,.05,.16),blk,0,.1,s*.22);add(root,new THREE.BoxGeometry(.22,.02,.05),mt(0xcccccc,.3,.8),0,.13,s*.22);add(root,new THREE.BoxGeometry(.04,.1,.08),blk,0,.12,s*.15*0+s*.3)});
const bn=root.children.slice(nb),sk=grp(root),sm=new THREE.MeshStandardMaterial({color:bcol,roughness:.35,metalness:.3});
[1,-1].forEach(s=>{add(sk,new THREE.BoxGeometry(.1,.025,1.5),sm,s*.17,.03,0);add(sk,new THREE.BoxGeometry(.1,.025,.22),sm,s*.17,.07,.8).rotation.x=-.35;add(sk,new THREE.BoxGeometry(.12,.05,.2),blk,s*.17,.07,0)});
root.gear=m=>{const k=m==='ski';bn.forEach(o=>o.visible=!k);sk.visible=k;body.rotation.y=k?0:Math.PI/2;hy.rotation.y=k?0:-Math.PI/2};root.gear('board');
const GP={Indy:{1:[-1.15,-.45,-1],'-1':[-.2,-.9,-.2]},Melon:{'-1':[.55,.45,-.8],1:[-.1,.9,-.2]},Mute:{'-1':[-1.15,.45,-1],1:[-.1,.9,-.2]},Stalefish:{1:[.7,.15,-.8],'-1':[-.2,-.95,-.2]},Nose:{'-1':[-.3,-1.15,-.5],1:[-.1,.9,-.2]},Tail:{1:[-.3,1.15,-.5],'-1':[-.1,-.9,-.2]},Method:{'-1':[.8,.3,-.6],1:[0,1.4,-.2]},Japan:{'-1':[-1.05,.1,-.9],1:[-.1,.9,-.2]},'Roast Beef':{1:[.9,-.5,-.5],'-1':[-.1,-.9,-.2]}},TUCK={Japan:.4,Method:-.2,'Roast Beef':.2,Stalefish:.1};
root.pose=(o={})=>{const c=o.crouch||0,g=o.grab||0,sit=o.sit||0,t=o.t||0,sp=o.sp||0,a=.1+c*.75+g*(.6+(TUCK[o.gn]||0))+sit*.9;body.position.y=.07;hip.position.y=.07+Math.cos(a)*1+ (Math.sin(t*2)*.004);hip.rotation.x=c*.15+g*(o.gn==='Method'?-.35:0);
 legs.forEach(([th,k,f],i)=>{const ph=Math.sin(t*9+i*Math.PI)*(o.walk||0);th.rotation.x=-a-ph*.45;k.rotation.x=(sit?0:2*a)+Math.max(0,ph)*.9;f.rotation.x=(sit?.3:-a)+ph*.2});
 arms.forEach(m=>{const gp=GP[o.gn],tg=(gp&&gp[m.s])||[-.2,m.s*.95,-.2],dx=-c*.25,dz=m.s*(.55+Math.abs(o.steer||0)*.2),k=Math.min(1,g);m.rotation.set(dx+(tg[0]-dx)*k,0,dz+(tg[1]-dz)*k);m.e.rotation.x=-.3+(tg[2]+.3)*k});
 tail.rotation.z=Math.sin(t*(4+sp*.2))*.3;tl.forEach((g,i)=>g.rotation.x=.25+Math.sin(t*3+i)*.1);if(root.orb)root.orb.rotation.y=t*1.8;if(root.prop)root.prop.rotation.y=t*25;if(root.pet)root.pet.position.y=.84+Math.sin(t*3)*.012;
 (root.ears||[]).forEach(e=>e.rotation.x=.4+Math.min(.8,sp*.02)+Math.sin(t*5+e.userData.s)*.05)};
root.scale.setScalar(.75);root.pose();return root}
