const T=(t,l)=>l.map((a,i)=>({id:t+'_'+i,type:t,name:a[0],price:a[1],c:a[2],s:a[3]}));
// [type, label, hasColourPicker]
const TYPES=[['fur','Fur',1],['pattern','Markings',1],['eyes','Eyes',1],['ears','Ears',0],['hat','Hats',1],['face','Face',1],['neck','Neck',1],['body','Jackets',1],['pants','Pants',1],['gloves','Gloves',1],['boots','Boots',1],['pack','Back',1],['board','Boards',1],['trail','Trail',1],['held','Hand items',1],['shoulder','Buddies',0],['aura','Auras',1]];
const CATALOG=[...T('fur',[['Classic Grey',0,0x6e7480],['Midnight',150,0x262a33],['Snow White',150,0xe9eef3],['Fawn',200,0xb08a62],['Arctic Blue',250,0x7fa6d6],['Bubblegum',300,0xe79ac1],['Gold',900,0xd4af37]]),
...T('pattern',[['Plain',0,0xffffff,'none'],['White Belly',100,0xf2f2f2,'belly'],['Tuxedo',150,0xf6f6f6,'tux'],['Spots',200,0x2b2b2b,'spots'],['Stripes',250,0x222222,'stripes'],['Galaxy Dots',400,0x8a63e8,'spots']]),
...T('eyes',[['Classic Dark',0,0x14110f],['Hazel',80,0x6b4a22],['Ice Blue',120,0x5fb8e8],['Emerald',150,0x2fbf71],['Gold',200,0xe0b030]]),
...T('ears',[['Rose',0,null,'rose'],['Perky',100,null,'perk'],['Floppy',100,null,'flop']]),
...T('hat',[['None',0,null,'none'],['Red Beanie',120,0xd33a3a,'beanie'],['Snow Helmet',250,0x2d6cdf,'helmet'],['Cap',150,0x1f8f5f,'cap'],['Headband',90,0xff5fa8,'band'],['Top Hat',400,0x151515,'tophat'],['Crown',1200,0xffd23f,'crown'],['Cowboy Hat',200,0x8a5a3a,'cowboy'],['Santa Hat',150,0xd33a3a,'santa'],['Party Hat',90,0xff5fa8,'party'],['Antlers',180,0x6b4a2a,'antlers'],['Halo',700,0xffe27a,'halo'],['Headphones',220,0x2d6cdf,'phones'],['Bunny Ears',160,null,'bunny'],['Propeller Cap',140,0x2d6cdf,'prop'],['Chef Hat',100,0xffffff,'chef'],['Space Helmet',500,0xffffff,'space']]),
...T('face',[['None',0,null,'none'],['Orange Goggles',150,0xff8a1e,'goggles'],['Ice Goggles',200,0x6fd3ff,'goggles'],['Shades',180,0x111111,'shades'],['Round Shades',220,0xd33a3a,'round'],['Monocle',200,0xffd23f,'monocle'],['Mustache',120,0x2b2018,'stache'],['Clown Nose',80,0xd33a3a,'clown'],['Eye Patch',100,0x111111,'patch'],['VR Visor',350,0x39ff88,'vr']]),
...T('neck',[['None',0,null,'none'],['Red Scarf',100,0xd33a3a,'scarf'],['Bandana',90,0x2d6cdf,'bandana'],['Collar',60,0xffd23f,'collar'],['Gold Chain',500,0xffd23f,'chain'],['Bow Tie',110,0xd33a3a,'bow'],['Necktie',120,0x2d6cdf,'tie'],['Medal',300,0xffd23f,'medal'],['Flower Lei',130,null,'lei']]),
...T('body',[['Fur Only',0,null,'none'],['Puffer',120,0xd33a3a,'puffer'],['Hoodie',150,0x2d6cdf,'hoodie'],['Racing Suit',250,0x161616,'race'],['Neon Puffer',250,0x39ff88,'puffer'],['Gold Puffer',1000,0xd4af37,'puffer']]),
...T('pants',[['None',0,null,'none'],['Snow Pants',100,0x2a3550,'long'],['Cargo',150,0x6b7a45,'long'],['Shorts',80,0xe0a030,'short'],['Gold Pants',900,0xd4af37,'long']]),
...T('gloves',[['None',0,null],['Mitts',60,0xd33a3a],['Black Gloves',90,0x161616],['Neon Gloves',120,0x39ff88]]),
...T('boots',[['Bare Paws',0,null],['Snow Boots',100,0x4a3524],['Neon Boots',150,0xff5fa8],['Gold Boots',700,0xd4af37]]),
...T('pack',[['None',0,null,'none'],['Backpack',120,0xe07a30,'pack'],['Cape',300,0x8a63e8,'cape'],['Mini Wings',600,0xffffff,'wings'],['Jetpack',500,0x9aa7b5,'jet'],['Angel Wings',800,0xffffff,'angel'],['Dragon Wings',900,0x8a2be2,'dragon']]),
...T('board',[['Wood',0,0xb98b5a,'plain'],['Pink Stripes',250,0xff5fa8,'stripes'],['Ice',250,0x6fd3ff,'plain'],['Flame',500,0xff5a1f,'flames'],['Galaxy',800,0x5b2fd6,'stars'],['Gold',1500,0xd4af37,'plain']]),
...T('trail',[['Snow Dust',0,0xffffff],['Ice Sparkle',150,0x9fe8ff],['Fire',300,0xff6a1f],['Pink Puff',300,0xff5fa8],['Gold Dust',600,0xffd23f]]),
...T('held',[['Nothing',0,null,'none'],['Ski Poles',80,0x2b2b30,'poles'],['Glow Sticks',200,0x39ff88,'glow'],['Flag',250,0xd33a3a,'flag'],['Snowballs',60,0xffffff,'ball']]),
...T('shoulder',[['Nobody',0,null,'none'],['Penguin',300,null,'penguin'],['Snowman',250,null,'snowman'],['Rubber Duck',200,null,'duck'],['Robot Buddy',500,null,'robot']]),
...T('aura',[['None',0,null,'none'],['Ice Ring',250,0x6fd3ff,'ring'],['Fire Ring',400,0xff6a1f,'ring'],['Gold Aura',900,0xffd23f,'ring'],['Orbit Stars',600,0xffffff,'orbit']])];
const idOf=(t,n)=>CATALOG.find(i=>i.type===t&&i.name===n).id;
const OUTFITS=[
{name:'Space Pup',emoji:'🚀',price:1400,items:{hat:'Space Helmet',body:'Racing Suit',gloves:'Mitts',boots:'Neon Boots',pack:'Jetpack',aura:'Ice Ring'},col:{body:'#f2f4f8',gloves:'#f2f4f8',boots:'#f2f4f8',pack:'#9aa7b5',aura:'#7fe3ff'}},
{name:'Santa Dog',emoji:'🎅',price:900,items:{hat:'Santa Hat',body:'Puffer',pants:'Snow Pants',boots:'Snow Boots',face:'Mustache',held:'Snowballs'},col:{body:'#c0262b',pants:'#c0262b',face:'#ffffff'}},
{name:'Cowboy',emoji:'🤠',price:800,items:{hat:'Cowboy Hat',neck:'Bandana',face:'Mustache',body:'Hoodie',boots:'Snow Boots',held:'Flag'},col:{body:'#7a4a2a',face:'#3b2a1a'}},
{name:'Gentleman',emoji:'🎩',price:1000,items:{fur:'Midnight',pattern:'Tuxedo',hat:'Top Hat',face:'Monocle',neck:'Bow Tie'},col:{}},
{name:'Party Animal',emoji:'🎉',price:700,items:{hat:'Party Hat',face:'Clown Nose',neck:'Flower Lei',aura:'Orbit Stars',shoulder:'Rubber Duck'},col:{}},
{name:'Angel',emoji:'😇',price:1600,items:{fur:'Snow White',hat:'Halo',pack:'Angel Wings',aura:'Gold Aura'},col:{}},
{name:'Snow Ranger',emoji:'🧭',price:900,items:{hat:'Snow Helmet',face:'Orange Goggles',body:'Puffer',pants:'Cargo',boots:'Snow Boots',held:'Ski Poles',shoulder:'Penguin'},col:{body:'#2f6b3a'}}];
const item=id=>CATALOG.find(i=>i.id===id);
const DEF={q:1,wt:1,air:0,gear:0,fov:65,cam:9.5,sens:1,inv:0,mph:0,hud:1,tod:0,vol:50,fx:1,acc:'#5ee1ff'};
const Save={d:null,
load(){let d;try{d=JSON.parse(localStorage.getItem('wawa_save'))}catch(e){}d=d||{};const fresh=CATALOG.filter(i=>!i.price).map(i=>i.id);
 if(d.v!==2){d={coins:d.coins??100,play:d.play||0,q:d.q||{},set:d.set}}
 this.d=Object.assign({v:2,coins:100,play:0,q:{},eq:{},col:{},owned:fresh},d);this.d.set=Object.assign({},DEF,d.set);
 for(const t of TYPES)if(!this.d.eq[t[0]])this.d.eq[t[0]]=t[0]+'_0';for(const i of CATALOG)if(!i.price&&!this.d.owned.includes(i.id))this.d.owned.push(i.id);
 document.documentElement.style.setProperty('--a',this.d.set.acc)},
write(){try{localStorage.setItem('wawa_save',JSON.stringify(this.d))}catch(e){}},
has(id){return this.d.owned.includes(id)},add(n){this.d.coins+=n;this.write()},
buy(id){const i=item(id);if(this.has(id)||this.d.coins<i.price)return false;this.d.coins-=i.price;this.d.owned.push(id);this.write();return true},
equip(t,id){if(this.has(id)){this.d.eq[t]=id;this.write()}},outfitOwned(o){return Object.entries(o.items).every(([t,n])=>this.has(idOf(t,n)))},buyOutfit(o){if(this.d.coins<o.price||this.outfitOwned(o))return false;this.d.coins-=o.price;Object.entries(o.items).forEach(([t,n])=>{const id=idOf(t,n);if(!this.has(id))this.d.owned.push(id)});this.write();return true},reset(){localStorage.removeItem('wawa_save');this.load()}};
Save.load();
