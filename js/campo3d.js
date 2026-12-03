/* ===================== CAMPO REALISTA: SUELO, HIERBA, DETALLES Y PERROS =====================
   Se suma a modelos3d.js. Todo lo de aquí solo se usa con calidad Alta o Media
   y si los modelos han cargado; si no, la finca queda como antes. */
function modFinca2(FX){
 try{modTerreno(FX)}catch(e){console.warn('terreno',e)}
 try{modCampo(FX)}catch(e){console.warn('campo',e)}
 try{modPerros(FX)}catch(e){console.warn('perros',e)}
 try{modCercas()}catch(e){console.warn('cercas',e)}}

/* ---------- suelo con fotos reales (Poly Haven, CC0) ----------
   El terreno conserva el color de cada estación y suma el detalle de la foto:
   hierba en el campo y tierra pisada en caminos, patio y junto a las cercas. */
function modTerreno(FX){const ter=FX.ter;if(!ter||ter.userData.foto)return;ter.userData.foto=true;
 const tG=modTex(MODB+'suelo/hierba.webp'),tD=modTex(MODB+'suelo/tierra.webp');for(const t of [tG,tD])t.wrapS=t.wrapT=THREE.RepeatWrapping;
 const pos=ter.geometry.attributes.position,dw=new Float32Array(pos.count);
 for(let i=0;i<pos.count;i++){const x=pos.getX(i),z=pos.getZ(i);let w=(Math.abs(x)<3.2&&z>12)?.95:Math.max(0,1-Math.hypot(x,z-2)/26)*.9;
  for(const Rc of Object.values(RECTS)){if(x>Rc.x0&&x<Rc.x1&&z>Rc.z0&&z<Rc.z1){const e=Math.min(x-Rc.x0,Rc.x1-x,z-Rc.z0,Rc.z1-z);if(e<3)w=Math.max(w,.6*(1-e/3))}}
  dw[i]=w}
 ter.geometry.setAttribute('dw',new THREE.BufferAttribute(dw,1));
 const m=ter.material;
 m.onBeforeCompile=sh=>{sh.uniforms.tG={value:tG};sh.uniforms.tD={value:tD};
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float dw;\nvarying float vDw;\nvarying vec2 vXZ;')
   .replace('#include <begin_vertex>','#include <begin_vertex>\nvDw=dw;vXZ=position.xz;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D tG;\nuniform sampler2D tD;\nvarying float vDw;\nvarying vec2 vXZ;')
   .replace('#include <map_fragment>',`
    vec3 g1=texture2D(tG,vXZ/3.2).rgb, g2=texture2D(tG,vXZ/19.0+.37).rgb;
    vec3 g=mix(g1,g2,.4)/vec3(.446,.382,.143);
    float lg=dot(g,vec3(.3,.59,.11));
    vec3 grass=mix(vec3(lg),g,.18);
    vec3 d1=texture2D(tD,vXZ/2.6).rgb, d2=texture2D(tD,vXZ/15.0+.21).rgb;
    vec3 dirt=mix(d1,d2,.35)/vec3(.517,.477,.413);
    float n=texture2D(tD,vXZ/41.0).r;
    float k=smoothstep(.15,.85,vDw+(n-.5)*.35);
    diffuseColor.rgb*=clamp(mix(grass,dirt,k),0.,2.2);`)};
 m.needsUpdate=true}

/* ---------- instancias con variantes (cada pieza de un GLB es una variante) ---------- */
function modVar(k){const g=MOD.lib['finca/'+k];if(!g)return [];g.scene.updateMatrixWorld(true);const out=[];
 g.scene.traverse(o=>{if(!o.isMesh)return;o.geometry.computeBoundingBox();const c=o.geometry.boundingBox.getCenter(new THREE.Vector3()).applyMatrix4(o.matrixWorld);
  const M0=o.matrixWorld.clone().premultiply(new THREE.Matrix4().makeTranslation(-c.x,0,-c.z));out.push({geo:o.geometry,mat:o.material,M0})});return out}
function modInstVar(k,list,parent,tint){const vs=modVar(k);if(!vs.length||!list.length)return [];const per=vs.map(()=>[]);
 list.forEach(t=>per[Math.floor((t[5]??Math.random())*vs.length)%vs.length].push(t));
 const out=[],M4=new THREE.Matrix4(),q=new THREE.Quaternion(),S3=new THREE.Vector3(),P3=new THREE.Vector3(),up=new THREE.Vector3(0,1,0);
 vs.forEach((v,j)=>{const L=per[j];if(!L.length)return;let mat=v.mat;if(tint){mat=v.mat.clone();mat.color.multiply(new THREE.Color(tint))}
  const im=new THREE.InstancedMesh(v.geo,mat,L.length);
  L.forEach(([x,y,z,ry,s],i)=>{q.setFromAxisAngle(up,ry);S3.set(s,s,s);P3.set(x,y,z);M4.compose(P3,q,S3).multiply(v.M0);im.setMatrixAt(i,M4)});
  im.castShadow=false;im.receiveShadow=true;parent.add(im);out.push(im)});return out}

/* ---------- hierba, monte, herradero, aperos y nave ---------- */
function modCampo(FX){const sc=FX.sc,fx=FX.glb||(FX.glb=[]),L=MOD.lib,has=k=>!!L['finca/'+k];
 const put=(k,p,x,y,z,ry,s)=>{const o=modPut('finca/'+k,p,x,y,z,ry,s);if(o)fx.push(o);return o};
 const rr=mulberry(S.g.name.length*13+5),m=S.month;
 const tint=m>=5&&m<=8?'#e3cf93':m>=9&&m<=10?'#cfc48e':m>=2&&m<=4?'#ffffff':'#dfe3b6';   // la hierba se agosta en verano
 const busy=(x,z)=>(Math.abs(x)<10.5&&z>-7&&z<12.5)||(Math.abs(x)<4.5&&z>10&&z<100)||Math.hypot(x+30,z-24)<PLR+1.6||(x>-26&&x<-15&&z>-3&&z<6)
  ||(x>-5&&x<24&&z>-34&&z<-18)||Math.hypot(x-32,z-24)<5.5||Math.hypot(x+15.5,z+13)<3||(Math.abs(x-11)<4&&Math.abs(z-12)<4)||(x>22&&x<34&&z>-44&&z<-28);
 // matas de hierba en rodales
 if(has('hierba_1')){const N=W3.q==='alta'?1600:800,list=[];
  for(let i=0;i<N*3&&list.length<N;i++){const cx=(rr()-.5)*180,cz=(rr()-.5)*180;for(let k=0;k<5&&list.length<N;k++){const x=cx+(rr()-.5)*4.5,z=cz+(rr()-.5)*4.5;if(busy(x,z))continue;list.push([x,gH(x,z)-.02,z,rr()*6.3,.8+rr()*.9,rr()])}}
  const a=Math.floor(list.length*.45),b=Math.floor(list.length*.8);
  fx.push(...modInstVar('hierba_1',list.slice(0,a),sc,tint),...modInstVar('hierba_2',list.slice(a,b),sc,tint),...modInstVar('hierba_3',list.slice(b),sc,tint))}
 // bajo las encinas: ramas caídas, troncos y tocones
 const pick=(k,pts,s0,s1)=>{if(has(k))fx.push(...modInstVar(k,pts.map(([x,z])=>[x,gH(x,z)-.03,z,rr()*6.3,s0+rr()*(s1-s0),rr()]),sc))};
 const under=[];(FX.tp||[]).forEach(([x,z])=>{if(Math.hypot(x,z)<150&&rr()<.4){const p=[x+(rr()-.5)*6,z+(rr()-.5)*6];if(!busy(...p))under.push(p)}});
 pick('ramas_secas',under.filter((_,i)=>i%3===0),.9,1.5);pick('tronco_seco',under.filter((_,i)=>i%3===1).slice(0,12),.8,1.2);pick('tocon_2',under.filter((_,i)=>i%3===2).slice(0,10),.9,1.3);
 // roquedos en el monte
 const far=[];for(let i=0;i<60&&far.length<36;i++){const x=(rr()-.5)*320,z=(rr()-.5)*320;if(Math.hypot(x,z)>70&&!busy(x,z)&&!Object.values(RECTS).some(Rc=>x>Rc.x0-3&&x<Rc.x1+3&&z>Rc.z0-3&&z<Rc.z1+3))far.push([x,z])}
 pick('rocas_1',far.slice(0,12),.6,1.1);pick('rocas_2',far.slice(12,24),.6,1.1);pick('pena_2',far.slice(24),1.2,2.4);
 // herradero: lumbre de piedra (las llamas del juego siguen encima)
 if(has('lumbre_piedra')&&FX.lum){FX.lum.children.forEach(c=>{if(!(W3.flames||[]).includes(c))c.visible=false});const o=modPut('finca/lumbre_piedra',FX.lum,0,.02,0,0,1);if(o)fx.push(o);
  for(const [k,x,z,r] of [['caja_madera',-17.6,-14.8,.3],['cubo_2',-13.8,-14.6,0]])put(k,sc,x,gH(x,z),z,r,1)}
 // cuarto de aperos de mampostería (el botiquín y el colgador de herramientas siguen en su sitio)
 if(has('aperos')&&FX.ap){FX.ap.children.slice(0,3).forEach(c=>c.visible=false);const o=modPut('finca/aperos',FX.ap,0,0,0,0,1);if(o)fx.push(o);
  put('escalera',sc,-23.35,0,.35,Math.PI,1);put('cesta_mimbre',sc,-18.5,0,4.3,0,1);put('regadera',sc,-23.9,0,4.6,.4,1)}
 // nave de pienso con silos
 if(has('nave')&&FX.nv){FX.nv.children.forEach(c=>c.visible=false);const o=modPut('finca/nave',FX.nv,0,0,0,0,1);if(o)fx.push(o);
  put('estufa_bidon',sc,-1.8,0,-20.4,0,1);put('bidon',sc,-1.1,0,-20.1,.6,1)}
 put('bota_vino',sc,-3.3,0,6.5,1.2,1)}

/* ---------- perros de la finca ----------
   Dos perros de campo acompañan al ganadero: le siguen a pie, a caballo o en la camioneta,
   olfatean el suelo, se echan cuando él se para y se apartan cuando una res se arranca. */
function modPerros(FX){FX.perros=null;const src=MOD.lib.perro;if(!src||!MODQ()||!W3.F)return;FX.perros=[];
 [[null,.44,[-1.5,-1.6]],['#7c5a44',.4,[1.6,-1.2]]].forEach(([col,sc,off],i)=>{
  const model=THREE.SkeletonUtils.clone(src.scene);model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.frustumCulled=false;if(col){o.material=o.material.clone();o.material.color.set(col)}}});
  model.scale.setScalar(sc);const root=new THREE.Group();root.add(model);
  const mixer=new THREE.AnimationMixer(model),act={};for(const cl of src.animations)act[cl.name]=mixer.clipAction(cl);
  const F=W3.F,x=F.p.x+off[0],z=F.p.z+off[1];root.position.set(x,gH(x,z),z);FX.sc.add(root);
  const P={root,mixer,act,cur:null,curA:null,x,z,yaw:0,st:'sigue',t:R(2,5)+i*2,off,v:0,still:0};personPlay(P,'Idle');P.curA.time=Math.random();FX.perros.push(P)})}
function perrosTick(FX,dt){const F=W3.F;if(!F)return;
 const ax=W3.drive?W3.truck.x:W3.ride?W3.horse.x:F.p.x,az=W3.drive?W3.truck.z:W3.ride?W3.horse.z:F.p.z,ayaw=W3.drive?W3.truck.yaw:W3.ride?W3.horse.yaw:W3.yaw+Math.PI;
 const moving=Math.hypot(ax-(FX.pax??ax),az-(FX.paz??az))>dt*.4;FX.pax=ax;FX.paz=az;
 for(const P of FX.perros){P.t-=dt;
  // sitio de cada perro: a un lado y un poco por detrás del amo
  const c=Math.cos(ayaw),s=Math.sin(ayaw);let tx=ax+P.off[0]*c+P.off[1]*s,tz=az-P.off[0]*s+P.off[1]*c;
  if(W3.drive||W3.ride){tx=ax+P.off[0]*2*c+P.off[1]*2.2*s;tz=az-P.off[0]*2*s+P.off[1]*2.2*c}
  // se apartan de una res que embiste o se espanta cerca
  let fx2=0,fz2=0;for(const h of W3.herd||[]){const dx=P.x-h.x,dz=P.z-h.z,d=Math.hypot(dx,dz)||1;if(d<5&&(h.mode==='charge'||h.mode==='flee'||h.mode==='acoso')){fx2+=dx/d;fz2+=dz/d}}
  const flee=fx2||fz2;if(flee){tx=P.x+fx2*5;tz=P.z+fz2*5}
  else if(P.st==='olfatea'&&!moving){tx=P.sx;tz=P.sz}
  const dx=tx-P.x,dz=tz-P.z,d=Math.hypot(dx,dz);
  let want=0;if(flee)want=7.5;else if(d>10)want=8.5;else if(d>4)want=4.5;else if(d>1.2)want=1.7;
  P.v+=(want-P.v)*Math.min(1,dt*3);
  if(P.v>.15&&d>.05){const st=Math.min(d,P.v*dt);P.x+=dx/d*st;P.z+=dz/d*st;P.yaw+=angD(P.yaw,Math.atan2(dx,dz))*Math.min(1,dt*6)}
  else{const lx=ax-P.x,lz=az-P.z;if(Math.hypot(lx,lz)<8)P.yaw+=angD(P.yaw,Math.atan2(lx,lz))*Math.min(1,dt*1.5)}
  if(P.t<=0){P.t=R(4,9);if(!moving&&Math.random()<.55){P.st='olfatea';P.sx=ax+R(-6,6);P.sz=az+R(-6,6)}else P.st='sigue'}
  P.still=moving||P.v>.3?0:P.still+dt;
  let clip='Idle',ts=1;
  if(P.v>5.5){clip='Gallop';ts=clamp(P.v/7,.8,1.4)}
  else if(P.v>.3){clip='Walk';ts=clamp(P.v/1.7,.7,2.3)}
  else if(P.st==='olfatea')clip='Eating';
  else if(P.still>8)clip='Idle_2_HeadLow';
  else clip=P.still>3?'Idle_2':'Idle';
  personPlay(P,clip);if(P.curA)P.curA.setEffectiveTimeScale(ts);
  P.root.position.set(P.x,gH(P.x,P.z),P.z);P.root.rotation.y=P.yaw;P.mixer.update(dt)}}

/* ---------- muros de piedra y madera de las cercas con textura real ----------
   Proyección triplanar en espacio mundo: sirve para las cajas de los muros y los postes,
   sean del largo que sean, sin estirar la foto. */
function modTriplanar(mat,tex,scale,avg){if(!mat||mat.userData.tri)return;mat.userData.tri=true;tex.wrapS=tex.wrapT=THREE.RepeatWrapping;
 mat.onBeforeCompile=sh=>{sh.uniforms.tTri={value:tex};
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vTW;\nvarying vec3 vTN;')
   .replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvec4 twp=vec4(transformed,1.0);\n#ifdef USE_INSTANCING\ntwp=instanceMatrix*twp;\n#endif\ntwp=modelMatrix*twp;vTW=twp.xyz;vTN=normalize(mat3(modelMatrix)*objectNormal);');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D tTri;\nvarying vec3 vTW;\nvarying vec3 vTN;')
   .replace('#include <map_fragment>',`vec3 bw=pow(abs(vTN),vec3(4.0));bw/=dot(bw,vec3(1.0));
    vec3 tc=texture2D(tTri,vTW.zy/${scale.toFixed(2)}).rgb*bw.x+texture2D(tTri,vTW.xz/${scale.toFixed(2)}).rgb*bw.y+texture2D(tTri,vTW.xy/${scale.toFixed(2)}).rgb*bw.z;
    diffuseColor.rgb*=tc/vec3(${avg.map(v=>v.toFixed(3)).join(',')});`)};
 mat.needsUpdate=true}
function modCercas(){const tP=modTex(MODB+'suelo/piedra.webp'),tW=modTex(MODB+'suelo/madera.webp');
 modTriplanar(M('#a69c88',.98),tP,2.2,[.635,.573,.479]);   // muros de piedra de los cercados y corrales
 modTriplanar(M('#6b5640',.9),tW,1.4,[.389,.389,.389]);    // postes y tablas de madera
 modTriplanar(M('#7c776d',.9),tP,2.0,[.635,.573,.479]);    // pilas de los comederos
 const tC=modTex(MODB+'suelo/cal.webp');for(const c of ['#f2ede2','#d9cbae'])modTriplanar(M(c,.9),tC,2.4,[.557,.53,.481])}  // tapias encaladas
