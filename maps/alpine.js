MAPS.alpine=(()=>{const xc=z=>26*Math.sin(z*.011)+10*Math.sin(z*.027),
KS=[[250,-8,7,12,3.2],[290,7,7,12,3.8],[345,-3,9,16,5.2],[420,0,8,14,3.5]].map(a=>({z:a[0],x:xc(a[0]+a[3])+a[1],w:a[2],l:a[3],h:a[4]}));
const M={name:'Alpine Resort',sky:0xaed4f2,fog:[150,700],snow:0xf4f8fc,rock:0x7a8089,tree:0x1f5a3a,b:[-140,140,-80,580],res:2,
height(x,z){const s=z-50,sm=s>=30?s-15:s>0?s*s/60:0,d=Math.abs(x-xc(z));let y=-.27*sm+Math.max(0,-z)*.6+Math.pow(Math.max(0,d-42),2)*.035+Math.sin(x*.08)*Math.cos(z*.06)*.9*Math.min(1,d/25);for(const k of KS)y+=MapKit.kick(k,x,z);return y},
build(S){MapKit.terrain(S,M);[[-34,12],[-40,34],[36,20],[44,40],[-52,26]].forEach(a=>MapKit.chalet(S,M,xc(a[1])+a[0],a[1]));
 MapKit.trees(S,M,700,(x,z)=>{const d=Math.abs(x-xc(z));return d>30&&d<90&&z>-30&&z<550});
 const lifts=[MapKit.lift(S,M,{a:[xc(520)-12,520],b:[xc(60)-14,60],name:'Chairlift'}),MapKit.lift(S,M,{a:[xc(34)+22,34],b:[xc(34)+22,-60],name:'Gondola to Polar Peaks',portal:'polar'})];
 const rails=[];[[300,-16,330,-16],[270,18,300,18],[360,16,395,16],[440,-14,480,-14]].forEach(r=>MapKit.rail(S,M,rails,xc(r[0])+r[1],r[0],xc(r[2])+r[3],r[2]));
 return{rails,lifts,spawn:[xc(30),30],upd(t){lifts.forEach(l=>l.upd(t))}}},
quests:[{id:'a_melon',text:'Land a Melon grab',reward:150,test:s=>s.gl.has('Melon')},{id:'a_lift',text:'Ride the chairlift',reward:100,test:s=>s.rides>0},{id:'a_air',text:'2s of airtime',reward:150,test:s=>s.air>=2},{id:'a_grab',text:'Land 5 grabs',reward:150,test:s=>s.grabs>=5},
{id:'a_rail',gift:['neck','Medal'],text:'Grind a rail for 2s',reward:200,test:s=>s.grind>=2},{id:'a_540',gift:['trail','Ice Sparkle'],text:'Land a 540 spin',reward:300,test:s=>s.spin>=540},{id:'a_speed',gift:['boots','Neon Boots'],text:'Hit 90 km/h',reward:250,test:s=>s.kmh>=90},
{id:'a_polar',text:'Gondola to Polar Peaks',reward:200,test:s=>s.portal}]};return M})();
