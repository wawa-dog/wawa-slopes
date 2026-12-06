MAPS.polar=(()=>{const xc=z=>34*Math.sin(z*.007)+14*Math.sin(z*.021),
KS=[[120,0,10,18,7],[250,-10,9,20,10],[330,12,9,18,8],[430,0,11,26,14],[560,-8,10,22,11],[700,5,12,30,16]].map(a=>({z:a[0],x:xc(a[0]+a[3])+a[1],w:a[2],l:a[3],h:a[4]}));
const M={name:'Polar Peaks',sky:0x2a3f73,sun:0xcfd8ff,fog:[120,650],snow:0xe3eeff,rock:0x56627a,tree:0x9fd8ff,b:[-150,150,-80,900],res:2.5,
height(x,z){const s=z-50,sm=s>=30?s-15:s>0?s*s/60:0,d=Math.abs(x-xc(z));let y=-.42*sm+Math.max(0,-z)*.8+Math.pow(Math.max(0,d-50),2)*.04+Math.sin(x*.06)*Math.cos(z*.05)*1.2*Math.min(1,d/30);for(const k of KS)y+=MapKit.kick(k,x,z);return y},
build(S){MapKit.terrain(S,M);MapKit.chalet(S,M,xc(20)-40,20);MapKit.trees(S,M,160,(x,z)=>{const d=Math.abs(x-xc(z));return d>38&&d<110&&z>-30});
 const lifts=[MapKit.lift(S,M,{a:[xc(840)-14,840],b:[xc(70)-16,70],name:'Peak Lift'}),MapKit.lift(S,M,{a:[xc(34)+22,34],b:[xc(34)+22,-60],name:'Gondola to Alpine Resort',portal:'alpine'})];
 const rails=[];[[150,-12,205,-12],[150,14,200,16],[280,-3,325,3],[355,12,420,10],[470,-10,545,-6],[590,8,690,10]].forEach(r=>MapKit.rail(S,M,rails,xc(r[0])+r[1],r[0],xc(r[2])+r[3],r[2]));
 return{rails,lifts,spawn:[xc(30),30],upd(t){lifts.forEach(l=>l.upd(t))}}},
quests:[{id:'p_mute',text:'Land Mute + Stalefish',reward:300,test:s=>s.gl.has('Mute')&&s.gl.has('Stalefish')},{id:'p_air',text:'4s of airtime',reward:300,test:s=>s.air>=4},{id:'p_flip',gift:['trail','Pink Puff'],text:'Land a flip',reward:300,test:s=>s.flips>=1},{id:'p_720',gift:['aura','Ice Ring'],text:'Land a 720 spin',reward:350,test:s=>s.spin>=720},
{id:'p_rail',text:'Grind for 4s',reward:300,test:s=>s.grind>=4},{id:'p_score',gift:['hat','Crown'],text:'Single trick worth 3000+',reward:400,test:s=>s.score>=3000},{id:'p_grab',text:'Land 10 grabs',reward:250,test:s=>s.grabs>=10},{id:'p_speed',gift:['pack','Jetpack'],text:'Hit 110 km/h',reward:300,test:s=>s.kmh>=110}]};return M})();
