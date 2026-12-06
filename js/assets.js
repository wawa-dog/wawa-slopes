// Optional free-model loader. Missing files fall back to the built-in shapes.
const Assets={cache:{},get(n){return this.cache[n]},
preload(){const m=window.ASSET_MANIFEST||{},L=THREE.GLTFLoader?new THREE.GLTFLoader():null;
 return Promise.all(Object.keys(m).map(n=>new Promise(r=>{if(!L)return r();try{L.load(m[n].file,g=>{g.scene.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true}});this.cache[n]=g.scene;r()},undefined,()=>r())}catch(e){r()}})))},
place(S,n,x,y,z,s=1,ry=0){const b=this.cache[n];if(!b)return null;const o=b.clone(true),m=ASSET_MANIFEST[n];o.scale.setScalar((m.scale||1)*s);o.position.set(x,y+(m.y||0),z);o.rotation.y=ry;S.add(o);return o}};
