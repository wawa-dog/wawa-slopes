const MAPS={},V3=THREE.Vector3;
const MapKit={
kick(k,x,z){const a=k.a||0,X=x-k.x,Z=z-k.z,lx=X*Math.cos(a)-Z*Math.sin(a),lz=X*Math.sin(a)+Z*Math.cos(a),dx=Math.abs(lx),u=lz/k.l;if(dx>=k.w||u<0||u>1)return 0;return k.h*Math.pow(u,1.7)*Math.min(1,(1-dx/k.w)*3)},
pipe(k,x,z){const sm=THREE.MathUtils.smoothstep,d=Math.abs(x-k.x),u=(z-k.z)/k.l;if(u<-.05||u>1.05)return 0;const e=sm(u,-.05,.05)*(1-sm(u,.95,1.05)),q=d<k.w?0:d<k.w+k.r?k.h*Math.pow((d-k.w)/k.r,2):k.h*(1-sm(d,k.w+k.r,k.w+k.r+14));return q*e},
terrain(S,M){const b=M.b,r=M.res||2,w=b[1]-b[0],d=b[3]-b[2],g=new THREE.PlaneGeometry(w,d,w/r|0,d/r|0);g.rotateX(-Math.PI/2);g.translate((b[0]+b[1])/2,0,(b[2]+b[3])/2);
 const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,M.height(p.getX(i),p.getZ(i)));g.computeVertexNormals();
 const n=g.attributes.normal,col=new Float32Array(p.count*3),sn=new THREE.Color(M.snow),rk=new THREE.Color(M.rock),c=new THREE.Color();
 for(let i=0;i<p.count;i++){const t=THREE.MathUtils.smoothstep(1-n.getY(i),.2,.42);c.copy(sn).lerp(rk,t).multiplyScalar(.95+.05*Math.sin(p.getX(i)*.7+p.getZ(i)*.5));if(M.tint)M.tint(c,p.getX(i),p.getY(i),p.getZ(i));col.set([c.r,c.g,c.b],i*3)}
 g.setAttribute('color',new THREE.BufferAttribute(col,3));const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95}));m.receiveShadow=true;S.add(m)},
rail(S,M,out,x1,z1,x2,z2){const a=new V3(x1,M.height(x1,z1)+1,z1),b=new V3(x2,M.height(x2,z2)+1,z2),d=b.clone().sub(a),len=d.length();d.normalize();
 const m=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,len,8),new THREE.MeshStandardMaterial({color:0xcfd6e0,metalness:.8,roughness:.3}));
 m.position.copy(a).addScaledVector(d,len/2);m.position.y-=.07;m.quaternion.setFromUnitVectors(new V3(0,1,0),d);m.castShadow=true;S.add(m);
 for(let t=0;t<=len+.1;t+=len/4){const q=a.clone().addScaledVector(d,t),h=Math.max(.1,q.y-M.height(q.x,q.z));const s=new THREE.Mesh(new THREE.BoxGeometry(.12,h,.12),new THREE.MeshStandardMaterial({color:0x333a44}));s.position.set(q.x,q.y-h/2-.07,q.z);S.add(s)}
 out.push({a,d,len})},
trees(S,M,n,ok){if(Assets.get('tree')){let k=0,t=0;const b=M.b;while(k<Math.min(n,300)&&t++<9000){const x=b[0]+Math.random()*(b[1]-b[0]),z=b[2]+Math.random()*(b[3]-b[2]);if(!ok(x,z))continue;Assets.place(S,'tree',x,M.height(x,z),z,.7+Math.random()*.9,Math.random()*6.28);k++}return}
 const g=new THREE.InstancedMesh(new THREE.ConeGeometry(1.7,6,8),new THREE.MeshStandardMaterial({color:M.tree}),n),tr=new THREE.InstancedMesh(new THREE.CylinderGeometry(.25,.3,1.5,6),new THREE.MeshStandardMaterial({color:0x4a3524}),n),m=new THREE.Matrix4(),b=M.b;let k=0,t=0;
 while(k<n&&t++<n*30){const x=b[0]+Math.random()*(b[1]-b[0]),z=b[2]+Math.random()*(b[3]-b[2]);if(!ok(x,z))continue;const y=M.height(x,z),s=.7+Math.random()*.9;
  m.makeScale(s,s,s).setPosition(x,y+3.6*s,z);g.setMatrixAt(k,m);m.makeScale(s,s,s).setPosition(x,y+.7*s,z);tr.setMatrixAt(k,m);k++}
 g.count=tr.count=k;g.castShadow=true;S.add(g,tr)},
chalet(S,M,x,z,w=9){if(Assets.place(S,'chalet',x,M.height(x,z),z,w/9,Math.random()*6.28))return;const y=M.height(x,z),a=new THREE.Mesh(new THREE.BoxGeometry(w,4,w*.8),new THREE.MeshStandardMaterial({color:0x8a5a3a}));a.position.set(x,y+2,z);a.castShadow=a.receiveShadow=true;
 const r=new THREE.Mesh(new THREE.ConeGeometry(w*.75,2.8,4),new THREE.MeshStandardMaterial({color:0xe9eef3}));r.position.set(x,y+5.4,z);r.rotation.y=Math.PI/4;r.castShadow=true;S.add(a,r)},
lift(S,M,d){const gy=(x,z)=>M.height(x,z),A=new V3(d.a[0],gy(...d.a)+6,d.a[1]),B=new V3(d.b[0],gy(...d.b)+6,d.b[1]),dir=B.clone().sub(A),len=dir.length();dir.normalize();
 const mt=new THREE.MeshStandardMaterial({color:0x44505e}),cab=new THREE.MeshStandardMaterial({color:d.portal?0x8a63e8:0xd33a3a});
 const post=P=>{const h=Math.max(.5,P.y-gy(P.x,P.z));const m=new THREE.Mesh(new THREE.CylinderGeometry(.2,.3,h,6),mt);m.position.set(P.x,P.y-h/2,P.z);m.castShadow=true;S.add(m)};
 post(A);post(B);for(let t=45;t<len-20;t+=45)post(A.clone().addScaledVector(dir,t));
 S.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([A,B]),new THREE.LineBasicMaterial({color:0x222222})));
 const hut=new THREE.Mesh(new THREE.BoxGeometry(5,3,5),cab);hut.position.set(A.x,A.y-4.5,A.z);S.add(hut);
 const ch=[];for(let i=0;i<Math.max(2,len/40|0);i++){const c=new THREE.Mesh(new THREE.BoxGeometry(1.8,.2,.8),cab);S.add(c);ch.push(c)}
 return{A,B,d:dir,len,name:d.name,portal:d.portal,upd(t){ch.forEach((c,i)=>{c.position.copy(A).addScaledVector(dir,len*((t*7/len+i/ch.length)%1));c.position.y-=.8})}}}};
