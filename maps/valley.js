MAPS.valley=(()=>{const sm=THREE.MathUtils.smoothstep,hs=(x,z)=>{const s=Math.sin(x*127.1+z*311.7)*43758.5453;return s-Math.floor(s)},
vn=(x,z)=>{const xi=Math.floor(x),zi=Math.floor(z),xf=x-xi,zf=z-zi,u=xf*xf*(3-2*xf),v=zf*zf*(3-2*zf);return hs(xi,zi)*(1-u)*(1-v)+hs(xi+1,zi)*u*(1-v)+hs(xi,zi+1)*(1-u)*v+hs(xi+1,zi+1)*u*v},
fbm=(x,z)=>{let a=1,f=.006,s=0;for(let i=0;i<4;i++){s+=a*vn(x*f,z*f);a*=.5;f*=2}return s},mix=(a,b,t)=>a+(b-a)*t;
const KS=[[150,-230,8,14,3.5,0],[135,-190,7,12,3,0],[165,-160,9,16,5,0],[150,-110,8,14,3.5,0],[-100,60,9,20,6,1.5708],[110,-40,9,20,6,-1.5708]].map(a=>({x:a[0],z:a[1],w:a[2],l:a[3],h:a[4],a:a[5]})),PIPE={x:205,z:-230,w:7,r:8,h:5,l:120};
const M={name:'Frostline Valley',sky:0xaed4f2,fog:[200,900],snow:0xf4f8fc,rock:0x7a8089,tree:0x1f5a3a,b:[-380,380,-380,380],res:3,
height(x,z){const r=Math.hypot(x,z);let y=fbm(x,z)*16+Math.max(0,r-170)*.001*r*.25*(fbm(x+99,z)+.4)*2;
 y=mix(y,0,1-sm(r,45,85));y=mix(y,1.5,1-sm(Math.hypot(x,(z-115)*1.4),55,85));y=mix(y,18-(z+150)*.3,1-sm(Math.hypot(x-150,z+150),95,150));
 const e=Math.max(Math.abs(x),Math.abs(z));y+=Math.pow(Math.max(0,e-330),2)*.08;for(const k of KS)y+=MapKit.kick(k,x,z);return y+MapKit.pipe(PIPE,x,z)},
tint(c,x,y,z){if(y<.35&&Math.hypot(x,z)<78)c.lerp(new THREE.Color(0x9fd4ff),.85);else c.lerp(new THREE.Color(M.rock),sm(y,40,75)*.8)},
build(S){MapKit.terrain(S,M);[[-70,100],[70,105],[0,140],[-95,130],[95,135],[-40,60]].forEach(a=>MapKit.chalet(S,M,a[0],a[1],8+hs(a[0],a[1])*3));
 MapKit.trees(S,M,900,(x,z)=>{const y=M.height(x,z);return y>2&&y<42&&Math.hypot(x,z)>95&&Math.hypot(x-150,z+150)>70&&Math.abs(x)<340&&Math.abs(z)<340});
 const lifts=[MapKit.lift(S,M,{a:[20,150],b:[-150,-170],name:'Summit Lift'}),MapKit.lift(S,M,{a:[110,-30],b:[110,-250],name:'Park Lift'})],rails=[];
 [[125,-215,125,-170],[175,-215,175,-175],[128,-140,128,-100],[-30,60,-30,95],[30,60,30,95],[-8,-45,-8,-12]].forEach(r=>MapKit.rail(S,M,rails,...r));
 const pick=[],gm=new THREE.MeshStandardMaterial({color:0xffd23f,metalness:.9,roughness:.2,emissive:0x664400}),gg=new THREE.CylinderGeometry(.7,.7,.15,20);
 for(let i=0;i<45;i++){const x=(hs(i,1)-.5)*640,z=(hs(i,2)-.5)*640,m=new THREE.Mesh(gg,gm);m.rotation.x=Math.PI/2;m.position.set(x,M.height(x,z)+1.6,z);S.add(m);pick.push(m)}
 return{rails,lifts,pick,spawn:[0,115],yaw:Math.PI,upd(t){lifts.forEach(l=>l.upd(t))}}},
quests:[{id:'v_tail',text:'Tail/Nose walk 3s',reward:250,gift:['hat','Antlers'],test:s=>s.man>=3},{id:'v_coin',text:'Collect 10 coins',reward:100,test:s=>s.coins>=10},{id:'v_lift',text:'Ride a lift',reward:100,test:s=>s.rides>0},{id:'v_air',text:'3s of airtime',reward:200,test:s=>s.air>=3},
{id:'v_360',gift:['hat','Propeller Cap'],text:'Land a 360',reward:200,test:s=>s.spin>=360},{id:'v_rail',text:'Grind for 3s',reward:200,test:s=>s.grind>=3},{id:'v_flip',gift:['trail','Fire'],text:'Land a flip',reward:300,test:s=>s.flips>=1},{id:'v_coin2',gift:['shoulder','Penguin'],text:'Collect 40 coins',reward:400,test:s=>s.coins>=40}]};return M})();
