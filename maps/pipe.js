MAPS.pipe=(()=>{const P1={x:0,z:20,w:9,r:10,h:7,l:640},KS=[{x:0,z:700,w:14,l:40,h:16,a:0}];
const M={name:'Superpipe',sky:0x9fd0f2,fog:[200,900],snow:0xf4f8fc,rock:0x7a8089,tree:0x1f5a3a,b:[-160,160,-100,900],res:2.5,
height(x,z){const s=z-30,sm=s>=30?s-15:s>0?s*s/60:0;let y=-.2*sm+Math.max(0,-z)*.6+Math.pow(Math.max(0,Math.abs(x)-80),2)*.03;for(const k of KS)y+=MapKit.kick(k,x,z);return y+MapKit.pipe(P1,x,z)},
build(S){MapKit.terrain(S,M);MapKit.trees(S,M,500,(x,z)=>Math.abs(x)>45&&Math.abs(x)<110&&z>0&&z<850);MapKit.chalet(S,M,-60,20,10);MapKit.chalet(S,M,60,26,10);
 const lifts=[MapKit.lift(S,M,{a:[40,690],b:[40,40],name:'Pipe Lift'})],rails=[];[[-26,670,-26,725],[26,670,26,725],[-26,760,-26,810]].forEach(r=>MapKit.rail(S,M,rails,...r));
 return{rails,lifts,spawn:[0,70],yaw:0,upd(t){lifts.forEach(l=>l.upd(t))}}},
quests:[{id:'s_method',text:'Land a Method grab',reward:300,gift:['face','Monocle'],test:s=>s.gl.has('Method')},{id:'s_air',text:'3s of airtime',reward:200,test:s=>s.air>=3},{id:'s_720',text:'Land a 720',reward:250,test:s=>s.spin>=720},{id:'s_cork',text:'Land a cork spin',reward:400,gift:['hat','Headphones'],test:s=>s.cork>=1},
{id:'s_score',text:'Single trick worth 4000+',reward:500,gift:['aura','Orbit Stars'],test:s=>s.score>=4000},{id:'s_flip',text:'Land a flip',reward:250,test:s=>s.flips>=1},{id:'s_rail',text:'Grind for 3s',reward:200,test:s=>s.grind>=3}]};return M})();
