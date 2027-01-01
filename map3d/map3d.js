// 3D relief of Laos with the four painamlao mascots.
// Heights: Terrain Tiles (AWS open data). Borders: geoBoundaries 2017. Rivers and lakes: Natural Earth.
import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'

const $=s=>document.querySelector(s),{sin,cos,abs,PI,min,max,sqrt,hypot}=Math,rad=PI/180
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,small=innerWidth<800
const BASE=new URL('./',import.meta.url).href,W0=99.7,E0=108.1,S0=13.6,N0=22.8,C=cos(18.2*rad),UP=21/111000
const X=lon=>(lon-104)*C,Z=lat=>18.2-lat
const land=$('#land'),canvas=$('#view9'),pinBox=$('#pins9'),card=$('#hover9'),bubble=$('#say9')

/* ---------- data ---------- */
// a weak connection may drop a file halfway: try again before giving up on the map
const again=async f=>{for(let k=0;;k++)try{return await f(k)}catch(e){if(k>2)throw e;await new Promise(r=>setTimeout(r,400*(k+1)))}}
const grab=(name,how)=>again(async k=>{const r=await fetch(BASE+name,k?{cache:'reload'}:how);if(!r.ok)throw Error(name+' '+r.status);return r.blob()})
async function pixels(name){
 const b=await grab(name),i=await createImageBitmap(b,{colorSpaceConversion:'none',premultiplyAlpha:'none'}),c=document.createElement('canvas')
 c.width=i.width;c.height=i.height;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0);return {w:i.width,h:i.height,d:x.getImageData(0,0,i.width,i.height).data}
}
const [hp,ip,colour]=await Promise.all([pixels('laos-height.webp'),pixels('laos-id.webp'),again(k=>new T.TextureLoader().loadAsync(BASE+'laos-color.webp'+(k?'?k='+k:'')))])
// the mascot and its loader come after the map, never before it
const glb={},bytes=n=>glb[n]??=grab(n+'.glb',{priority:'low'}).then(b=>b.arrayBuffer());bytes(layers9.find(l=>l[0]===layer9)[1]).catch(()=>{})
const G=new Float32Array(hp.w*hp.h);for(let i=0;i<G.length;i++)G[i]=(hp.d[i*4]*256+hp.d[i*4+1])*5*UP   // stored in steps of 5 m
const idAt=(u,v)=>{const x=u*ip.w|0,y=v*ip.h|0;return x<0||y<0||x>=ip.w||y>=ip.h?0:ip.d[(y*ip.w+x)*4]}
const inAt=(u,v)=>ip.d[(min(ip.h-1,v*ip.h|0)*ip.w+min(ip.w-1,u*ip.w|0))*4+2]/255
const uv=(x,z)=>[(x/C+104-W0)/(E0-W0),(z-18.2+N0)/(N0-S0)]
const SINK=.05
function ground(x,z){let [u,v]=uv(x,z);u=min(1,max(0,u))*(hp.w-1);v=min(1,max(0,v))*(hp.h-1);const a=min(hp.w-2,u|0),b=min(hp.h-2,v|0),f=u-a,g=v-b,q=(i,j)=>G[(b+j)*hp.w+a+i];return (q(0,0)*(1-f)+q(1,0)*f)*(1-g)+(q(0,1)*(1-f)+q(1,1)*f)*g}

/* ---------- scene ---------- */
const R=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});R.setPixelRatio(min(devicePixelRatio,small?1.6:1.75))
const S=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.1,80),O=new OrbitControls(cam,canvas)
S.environment=new T.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.5
S.add(new T.HemisphereLight('#fff8e8','#9fbf9a',1.1));const sun=new T.DirectionalLight('#fff0d4',2.4);sun.position.set(-6,7,5);S.add(sun)
O.enablePan=false;O.enableZoom=false;O.enableDamping=!calm;O.dampingFactor=.08;O.rotateSpeed=.45;O.minPolarAngle=.35;O.maxPolarAngle=1.28;O.minAzimuthAngle=-.75;O.maxAzimuthAngle=.75;canvas.style.touchAction='pan-y'

/* ---------- relief ---------- */
const step=small?2:1,nx=Math.floor((hp.w-1)/step)+1,ny=Math.floor((hp.h-1)/step)+1,pos=new Float32Array(nx*ny*3),uvs=new Float32Array(nx*ny*2),ids=new Float32Array(nx*ny),idx=new Uint32Array((nx-1)*(ny-1)*6)
for(let j=0,n=0;j<ny;j++)for(let i=0;i<nx;i++,n++){const u=i*step/(hp.w-1),v=j*step/(hp.h-1);pos[n*3]=X(W0+u*(E0-W0));pos[n*3+1]=G[j*step*hp.w+i*step]-SINK*(1-inAt(u,v));pos[n*3+2]=Z(N0-v*(N0-S0));uvs[n*2]=u;uvs[n*2+1]=1-v;ids[n]=idAt(u,v)}
for(let j=0,n=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const a=j*nx+i;idx.set([a,a+nx,a+1,a+1,a+nx,a+nx+1],n);n+=6}
const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('uv',new T.BufferAttribute(uvs,2));geo.setAttribute('aId',new T.BufferAttribute(ids,1));geo.setIndex(new T.BufferAttribute(idx,1))
colour.colorSpace=T.SRGBColorSpace;colour.anisotropy=min(8,R.capabilities.getMaxAnisotropy())
const map=new T.DataTexture(new Uint8Array(ip.d.buffer),ip.w,ip.h,T.RGBAFormat);map.flipY=false;map.needsUpdate=true
const lift=new Float32Array(19),U={tC:{value:colour},tI:{value:map},uL:{value:lift},uH:{value:new T.Vector2},uK:{value:new T.Vector2},uS:{value:0},uSk:{value:0},uD:{value:0},uR:{value:1},uT:{value:0},uP:{value:new T.Vector2(1.4/ip.w,1.4/ip.h)}}
const relief=new T.Mesh(geo,new T.ShaderMaterial({uniforms:U,transparent:true,vertexShader:`attribute float aId;uniform float uL[19];uniform float uR;varying vec2 v;void main(){v=uv;vec3 p=position;p.y=p.y*uR+uL[int(aId+.5)];gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
fragmentShader:`uniform sampler2D tC,tI;uniform vec2 uP;uniform vec2 uH,uK;uniform float uS,uSk,uD,uT;varying vec2 v;
float cov(float id){float s=0.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)s+=step(abs(texture2D(tI,vec2(v.x,1.-v.y)+vec2(x,y)*uP).r*255.-id),.5);return s/9.;}
void main(){vec3 c=texture2D(tC,v).rgb;vec4 q=texture2D(tI,vec2(v.x,1.-v.y));
 float w=q.g*(.5+.5*sin(v.x*260.+v.y*190.-uT*1.4))*(.5+.5*sin(v.y*310.-v.x*120.+uT*.9));c+=w*vec3(.10,.16,.15);
 float cl=sin(v.x*7.+uT*.055+sin(v.y*5.-uT*.03)*1.3)*sin(v.y*8.-uT*.04+sin(v.x*6.)*1.1);c*=1.-.13*smoothstep(.12,.75,cl);c+=vec3(.035,.03,.012)*smoothstep(.1,.8,-cl);
 float s=0.,h=0.;if(uS>.5)s=cov(uS)*uSk;if(uH.x>.5)h=cov(uH.x)*uK.x;if(uH.y>.5)h=max(h,cov(uH.y)*uK.y);
 c=mix(c,mix(c,vec3(.56,.66,.60),.55),uD*(1.-s)*(1.-h));
 c=mix(c,c*1.28+vec3(.05,.035,.0),max(h,s*.6));
 float eh=0.,es=0.;if(uH.x>.5){float e=cov(uH.x);eh=smoothstep(.05,.45,e)*(1.-smoothstep(.6,.98,e))*uK.x;}if(uH.y>.5){float e=cov(uH.y);eh=max(eh,smoothstep(.05,.45,e)*(1.-smoothstep(.6,.98,e))*uK.y);}
 if(uS>.5){float e=cov(uS);es=smoothstep(.05,.45,e)*(1.-smoothstep(.6,.98,e))*uSk;}
 c=mix(c,vec3(1.,.93,.70),eh);c=mix(c,vec3(.80,.17,.03),es);
 vec2 e=min(v,1.-v);float a=smoothstep(0.,.42,e.x)*smoothstep(.02,.3,e.y);gl_FragColor=vec4(c,mix(a*.8,1.,q.b));
 #include <colorspace_fragment>
}`}));S.add(relief)

/* ---------- little landmarks ---------- */
const M=(c,r=.62,m=0)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m}),gold=M('#efb136',.36,.35),white=M('#f6eedb'),brick=M('#a8432a'),wood=M('#8a4b2a'),stone=M('#b9ae98'),dark=M('#8f8878')
const blob=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,4,32,32,31);g.addColorStop(0,'rgba(18,48,38,.55)');g.addColorStop(1,'rgba(18,48,38,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new T.CanvasTexture(c)})()
const shadow=r=>{const m=new T.Mesh(new T.PlaneGeometry(r*2,r*2),new T.MeshBasicMaterial({map:blob,transparent:true,depthWrite:false}));m.rotation.x=-PI/2;m.position.y=.012;m.renderOrder=1;return m}
const add=(g,q,m,x=0,y=0,z=0)=>{const o=new T.Mesh(q,m);o.position.set(x,y,z);g.add(o);return o},box=(a,b,c)=>new T.BoxGeometry(a,b,c)
const models=[]
function model(lat,lon,p,size,build){const g=new T.Group();build(g);g.add(shadow(1.5));size*=1.55;g.scale.setScalar(size);g.position.set(X(lon),0,Z(lat));g.userData={p,y:ground(X(lon),Z(lat))};S.add(g);models.push(g);return g}
function roof(w,h,d){const s=new T.Shape();s.moveTo(-w,0);s.quadraticCurveTo(-w*.42,h*.16,0,h);s.quadraticCurveTo(w*.42,h*.16,w,0);s.lineTo(w*.9,-h*.07);s.quadraticCurveTo(0,h*.5,-w*.9,-h*.07);const q=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:8});q.translate(0,0,-d/2);return q}
model(17.9766,102.6364,14,.135,g=>{   // Pha That Luang
 add(g,box(1.95,.2,1.95),stone,0,.1);add(g,box(1.7,.24,1.7),gold,0,.32);add(g,box(1.25,.26,1.25),gold,0,.58)
 for(let i=0;i<4;i++)for(let k=-1.5;k<2;k++){const a=i*PI/2,x=k*.45,z=.78;add(g,new T.ConeGeometry(.09,.5,6),gold,x*cos(a)+z*sin(a),.68,-x*sin(a)+z*cos(a))}
 const pr=[[.62,0],[.66,.12],[.5,.3],[.36,.62],[.3,.95],[.2,1.15],[.24,1.22],[.1,1.42],[.05,1.75],[0,2.1]].map(p=>new T.Vector2(...p));const l=add(g,new T.LatheGeometry(pr,4),gold,0,.7);l.rotation.y=PI/4})
model(19.93,102.2,9,.15,g=>{   // Wat Xieng Thong: low, sweeping roofs
 add(g,box(1.7,.18,2.4),white,0,.09);add(g,box(1.15,.5,1.9),wood,0,.43);for(const x of[-.45,-.15,.15,.45])add(g,new T.CylinderGeometry(.05,.05,.5,8),gold,x,.43,1.02)
 for(const [w,h,d,y] of[[1.12,.75,2.0,.6],[.86,.78,2.35,.82],[.58,.8,2.05,1.1]]){add(g,roof(w,h,d),brick,0,y);for(const s of[-1,1]){const r=add(g,roof(w*1.03,h*1.04,.05),gold,0,y,s*d/2)}}
 add(g,new T.ConeGeometry(.05,.45,6),gold,0,2.05)})
model(14.8486,105.76,5,.13,g=>{for(let i=0;i<5;i++)add(g,box(2-i*.33,.3,2-i*.33),i%2?dark:stone,0,.15+i*.3);add(g,box(.6,.7,.6),stone,0,1.8);add(g,new T.ConeGeometry(.42,.6,4),dark,0,2.42).rotation.y=PI/4;add(g,box(.5,.12,1.5),stone,0,.1,1.5)})   // Vat Phou
model(19.47,103.2,18,.13,g=>{const pr=[[.3,0],[.52,.12],[.56,.5],[.42,.86],[.46,.96],[.34,.96],[.3,.7]].map(p=>new T.Vector2(...p));[[-.8,.3,1.1,.05],[.35,-.3,1.35,-.08],[1.1,.65,.85,.22],[-.15,1.05,.75,-.12]].forEach(([x,z,s,t])=>{const o=add(g,new T.LatheGeometry(pr,18),stone,x,0,z);o.scale.setScalar(s);o.rotation.z=t})})   // Plain of Jars
const karst=new T.MeshStandardMaterial({vertexColors:true,roughness:.85,flatShading:false}),balloonTex=(()=>{const c=document.createElement('canvas');c.width=128;c.height=4;const x=c.getContext('2d');for(let i=0;i<8;i++){x.fillStyle=['#d9582b','#ffe6b0'][i%2];x.fillRect(i*16,0,16,4)}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t})()
// limestone towers: steep grey sides, wooded tops
const peaks=(g,l)=>l.forEach(([x,z,w,h],n)=>{const q=new T.LatheGeometry([[1.12,0],[.95,.18],[.86,.42],[.74,.64],[.56,.82],[.3,.95],[0,1]].map(p=>new T.Vector2(...p)),22),p=q.attributes.position,c=[];for(let i=0;i<p.count;i++){const a=Math.atan2(p.getZ(i),p.getX(i)),y=p.getY(i),k=1+.13*sin(a*3+n*2+y*4)+.08*sin(a*7+n+y*9);p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k);p.setY(i,y*(1+.05*sin(a*2+n)));const m=min(1,max(0,y*1.5-.35+.25*sin(a*5+n+y*7))),A=new T.Color('#b7b59f'),B=new T.Color('#3f7f4d');A.lerp(B,y<.12?1:m);c.push(A.r,A.g,A.b)}q.setAttribute('color',new T.Float32BufferAttribute(c,3));q.computeVertexNormals();const o=add(g,q,karst,x,0,z);o.scale.set(w,h,w*.85)})
let balloon;model(18.95,102.36,15,.13,g=>{peaks(g,[[-.9,-.3,.55,1.7],[0,-.7,.6,2.2],[.8,-.4,.45,1.4]]);balloon=new T.Group();add(balloon,new T.SphereGeometry(.62,24,16),new T.MeshStandardMaterial({map:balloonTex,roughness:.6})).scale.y=1.12;add(balloon,box(.22,.18,.22),wood,0,-1.0);g.add(balloon);balloon.position.set(.75,2.7,.6)})
model(17.99,104.8,7,.12,g=>peaks(g,[[-.7,0,.5,1.5],[.1,-.4,.6,1.9],[.85,.1,.45,1.2]]))
model(20.42,104.33,6,.11,g=>peaks(g,[[-.5,0,.55,1.6],[.5,-.2,.5,1.3]]))
model(21.7,102.16,11,.1,g=>{for(let j=0;j<3;j++)for(let i=0;i<5;i++)add(g,new T.SphereGeometry(.24,10,8),M('#3f8a4c'),-1+i*.5,.12+j*.14,.6-j*.55)})   // tea rows

/* ---------- Mekong boat and railway ---------- */
const MEKONG=[100.42,20.25,100.45,20.21,100.49,20.18,100.53,20.15,100.57,20.17,100.59,20.13,100.58,20.01,100.59,19.82,100.64,19.82,100.75,19.86,100.79,19.89,100.93,19.87,100.97,19.86,101.02,19.85,101.08,19.87,101.13,19.89,101.23,19.83,101.56,19.82,101.62,19.86,101.66,19.89,101.70,19.92,101.75,19.94,101.83,19.95,101.90,19.98,101.95,20.03,101.99,20.06,102.05,20.05,102.12,20.09,102.19,20.08,102.24,20.03,102.24,19.96,102.19,19.92,102.14,19.88,102.09,19.86,102.04,19.85,102.01,19.81,101.89,19.71,101.84,19.66,101.81,19.62,101.82,19.48,101.84,19.44,101.90,19.41,101.87,19.36,101.83,19.29,101.83,19.20,101.82,19.15,101.81,19.03,101.81,18.99,101.81,18.90,101.85,18.83,101.85,18.76,101.82,18.70,101.82,18.64,101.78,18.57,101.74,18.50,101.71,18.47,101.66,18.47,101.63,18.42,101.59,18.39,101.56,18.34,101.51,18.31,101.47,18.27,101.42,18.21,101.40,18.14,101.42,18.10,101.43,18.01,101.42,17.95,101.44,17.89,101.50,17.88,101.55,17.88,101.54,17.83,101.58,17.85,101.62,17.88,101.73,17.91,101.76,18.00,101.77,18.06,101.84,18.05,101.90,18.04,102.07,18.21,102.15,18.21,102.18,18.17,102.22,18.13,102.26,18.09,102.31,18.05,102.37,18.04,102.41,17.99,102.48,17.97,102.57,17.97,102.61,17.92,102.60,17.85,102.66,17.81,102.67,17.87,102.72,17.88,102.77,17.92,102.83,17.95,102.94,18.01,103.00,17.99,103.05,18.01,103.06,18.09,103.09,18.14,103.14,18.17,103.15,18.22,103.18,18.26,103.24,18.27,103.29,18.28,103.25,18.33,103.24,18.38,103.28,18.42,103.39,18.44,103.45,18.43,103.50,18.42,103.55,18.42,103.61,18.40,103.70,18.35,103.77,18.35,103.82,18.33,103.85,18.30,103.91,18.32,103.98,18.33,104.02,18.30,104.07,18.22,104.11,18.11,104.20,18.03,104.25,17.92,104.28,17.86,104.35,17.82,104.39,17.76,104.42,17.71,104.45,17.67,104.64,17.56,104.70,17.53,104.73,17.49,104.76,17.44,104.82,17.37,104.82,17.30,104.82,17.24,104.81,17.19,104.74,17.03,104.75,16.91,104.77,16.87,104.76,16.82,104.78,16.72,104.76,16.66,104.75,16.57,104.76,16.51,104.84,16.47,104.88,16.42,104.90,16.37,104.94,16.33,104.98,16.30,105.03,16.26,105.03,16.19,105.04,16.14,105.08,16.11,105.24,16.05,105.29,16.05,105.40,16.02,105.36,15.96,105.37,15.88,105.41,15.80,105.45,15.77,105.50,15.77,105.57,15.75,105.61,15.72,105.64,15.68,105.65,15.63,105.64,15.58,105.62,15.52,105.61,15.46,105.55,15.40,105.51,15.39,105.48,15.35,105.52,15.32,105.59,15.33,105.65,15.31,105.67,15.25,105.77,15.13,105.82,15.10,105.85,15.05,105.89,15.01,105.90,14.91,105.90,14.87,105.91,14.81,105.94,14.77,105.92,14.72,105.88,14.68,105.87,14.62,105.85,14.55,105.85,14.48,105.88,14.36,105.87,14.29,105.84,14.23,105.84,14.17,105.82,14.13,105.83,14.07,105.86,14.04,105.92,14.00,105.97,13.98]
const river=new T.CatmullRomCurve3(Array.from({length:MEKONG.length/2},(_,i)=>new T.Vector3(X(MEKONG[i*2]),0,Z(MEKONG[i*2+1]))))
const boat=new T.Group();{const o=new T.Shape();o.moveTo(-1.25,0);o.quadraticCurveTo(-.7,.3,0,.3);o.quadraticCurveTo(.8,.28,1.4,0);o.quadraticCurveTo(.8,-.28,0,-.3);o.quadraticCurveTo(-.7,-.3,-1.25,0);const q=new T.ExtrudeGeometry(o,{depth:.2,bevelEnabled:false});q.rotateX(-PI/2);add(boat,q,wood);add(boat,box(1.25,.06,.44),brick,-.05,.52);for(const x of[-.6,.5])for(const z of[-.2,.2])add(boat,new T.CylinderGeometry(.025,.025,.34,5),wood,x,.35,z*.8)}boat.scale.setScalar(.17);S.add(boat)
const rail=new T.CatmullRomCurve3([[18.06,102.71],[18.5,102.42],[18.93,102.43],[19.35,102.28],[19.8672,102.214],[20.3,102.05],[20.67,101.99],[21.05,101.67],[21.19,101.68]].map(([a,b])=>new T.Vector3(X(b),ground(X(b),Z(a))+.03,Z(a))))
{const p=rail.getPoints(160);for(const v of p)v.y=ground(v.x,v.z)+.035;rail.fine=new T.CatmullRomCurve3(p)}
const track=new T.Mesh(new T.TubeGeometry(rail.fine,260,.017,6),M('#c23b1a',.5));track.visible=false;S.add(track)
const train=new T.Group();[[-.55,'#f4f1e8'],[0,'#f4f1e8'],[.55,'#f4f1e8']].forEach(([z,c])=>{const o=add(train,new T.CapsuleGeometry(.14,.3,6,12),M(c,.35),0,.12,z);o.rotation.x=PI/2;add(train,box(.29,.05,.5),M('#c2321a',.4),0,.1,z)});train.scale.setScalar(.36);train.visible=false;S.add(train)

/* ---------- mist ---------- */
const mistTex=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');for(const [a,b,r] of[[64,70,46],[40,76,30],[90,74,32],[62,54,30]]){const g=x.createRadialGradient(a,b,2,a,b,r);g.addColorStop(0,'rgba(255,255,255,.5)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128)}return new T.CanvasTexture(c)})()
const mist=[[-3.6,-3.6,1.5],[2.6,-3.4,2.1],[3.5,-1.2,1.7],[-3.7,1.1,1.5],[4.2,1.6,1.4],[-.4,-4.4,1.5],[.4,3.3,1.9]].map(([x,z,s],i)=>{const m=new T.Sprite(new T.SpriteMaterial({map:mistTex,transparent:true,opacity:.62,depthWrite:false}));m.position.set(x,.42,z);m.scale.set(s*1.5,s*.72,1);m.userData={x,i};S.add(m);return m})

/* ---------- mascots ---------- */
const kit=Promise.all([import('three/addons/loaders/GLTFLoader.js'),import('three/addons/loaders/DRACOLoader.js')]).then(([{GLTFLoader},{DRACOLoader}])=>{const d=new DRACOLoader(),g=new GLTFLoader();d.setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/libs/draco/gltf/');d.preload();g.setDRACOLoader(d);return g})
kit.catch(()=>{})
const CAST={boun:{h:3.3,turn:34},niao:{h:2.15,turn:22},naka:{h:2.75,turn:38},champa:{h:2.15,turn:14}}
// soft parts bend in the vertex shader; p is the point in its own part's space
const SOFT={
boun_head:['skin|matte',`float u=clamp((p.z+.55*(p.y-.4)-.85)/1.3,0.,1.);u*=u;vec3 q=p-vec3(0.,.45,1.);float a=uA*u,b=uB*u;q.yz=mat2(cos(a),sin(a),-sin(a),cos(a))*q.yz;q.xy=mat2(cos(b),sin(b),-sin(b),cos(b))*q.xy;p=q+vec3(0.,.45,1.);p.z-=uC*smoothstep(.62,1.15,abs(p.x));`],
boun:['cloth',`float k=smoothstep(1.2,.6,p.y)*smoothstep(.45,.6,p.z);p.x+=uD*k;p.z+=abs(uD)*k*.4;`],
naka:['.',`float n=smoothstep(.5,1.9,p.y),h=smoothstep(-.35,-.65,p.z)*smoothstep(.5,1.2,p.y);n*=n;p.x+=uA*sin(p.z*3.4-uT)*(1.-n)+uB*n+uD*h;p.z+=uC*n;p.y+=uE*n;`],
champa_head:['.',`vec2 f=p.xy-vec2(0.,.45);float r2=dot(f,f);p.z+=r2*(uB+uA*sin(atan(f.y,f.x)*2.+uT));`],
champa:['leaf',`float k=smoothstep(.92,.4,p.y),l=length(p.xz);p.xz*=1.+k*uC;p.xz+=k*uD*vec2(sin(uT+p.z*3.),cos(uT*.8+p.x*3.));p.y+=uD*sin(uT*.9+p.x*2.)*smoothstep(.35,.8,l);`]}
function soften(m,key,V){m.onBeforeCompile=s=>{Object.assign(s.uniforms,V);s.vertexShader='uniform float uT,uA,uB,uC,uD,uE;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n{vec3 p=transformed;'+SOFT[key][1]+'transformed=p;}')};m.customProgramCacheKey=()=>'soft-'+key;return m}
function mascot(n){
 const c=CAST[n];return c.load??=Promise.all([kit,bytes(n)]).then(([gl,b])=>{delete glb[n];return gl.parseAsync(b,BASE)}).then(({scene:g})=>{
  const root=new T.Group(),Q=c.P={},V=c.U=Object.fromEntries([...'TABCDE'].map(k=>['u'+k,{value:0}]))
  g.traverse(o=>{const m=o.name.match(/_(head|body|lid|legL|legR|armL|armR)$/);if(m){Q[m[1]]=o;o.userData.r=o.rotation.clone()}
   if(o.isMesh){if(!/gloss|scale/.test(o.material.name))o.material.clearcoat=0;if(o.material.metalness>.5&&o.material.metalness<.6){o.material.metalness=.28;o.material.roughness=.3}
    const key=o.parent.name.endsWith('_head')||o.parent.parent?.name.endsWith('_head')?n+'_head':n;if(SOFT[key]&&new RegExp(SOFT[key][0]).test(o.material.name)){o.material=soften(o.material.clone(),key,V);o.frustumCulled=false}}})
  root.add(g);const s=shadow(1.3);root.add(s);c.size=.40*3.3/(c.h+.8)*1.18;root.scale.setScalar(c.size);c.g=g;c.root=root;c.hi=1;return R.compileAsync(root,cam,S).then(()=>{root.visible=false;S.add(root);return c})})
}
const set=(o,x=0,y=0,z=0)=>{if(o)o.rotation.set(o.userData.r.x+x,o.userData.r.y+y,o.userData.r.z+z)},bump=x=>sin(PI*min(1,max(0,x)))
function act(n,c,t,dt,G){   // G: 1 while walking or swimming
 const br=calm?0:1,q=t*1.7,s=sin(q)*br,st=sin(t*9)*G,Q=c.P,V=c.U;if(c.hi>0)c.hi=max(0,c.hi-dt/2.6)
 const h=c.hi>0?1-c.hi:0,H=calm?0:bump(h),wv=sin(h*PI*8)*H,k=1+.008*s;c.g.scale.set(1/sqrt(k),k,1/sqrt(k));c.g.rotation.z=st*.06;V.uT.value=t*(n==='naka'?1.8+3*G:1.9)
 if(n==='boun'){set(Q.head,.025*s-.1*H,.05*sin(q*.6)*br,.02*s);V.uA.value=.1*s-.42*H+.12*st;V.uB.value=.1*sin(q*.8)*br+.3*wv;V.uC.value=.05*sin(q*1.4)*br+.22*wv;V.uD.value=.02*s+.08*st}
 if(n==='niao'){set(Q.body,0,0,.012*s);set(Q.lid,.05*s+.42*abs(sin(h*PI*4))*H);set(Q.armL,0,0,.1*sin(q*1.6)*br+.55*wv);set(Q.armR,.4*st,0,.04*s)}
 if(n==='champa'){set(Q.head,.02*s-.06*H,0,.035*s+.1*wv);set(Q.armR,.05*s+.45*st-H,0,-1.15*H+.45*wv);set(Q.armL,.02*s);V.uA.value=.035*br+.12*H;V.uB.value=.03*s-.22*H;V.uC.value=.05*st+.12*H;V.uD.value=.008*br+.014*G}
 if(n==='naka'){V.uA.value=.018*br+.07*G;V.uB.value=.05*s+.2*wv;V.uC.value=.03*sin(q*.7)*br+.16*H;V.uE.value=.012*s;V.uD.value=.05*sin(q*1.7)*br+.1*G+.14*wv}
 set(Q.legL,.3*st);set(Q.legR,-.3*st)
}

/* ---------- pins ---------- */
let pins=[]
function drawPins(){
 pinBox.replaceChildren();pins=pins9().map(p=>{const b=document.createElement('button');b.className='pin9'+(p.name?' name':'')+(p.big?' big':'')+(p.hot?' hot '+(p.left?'lt':'rt'):'')+(p.quiet?' quiet':'');b.innerHTML=`<i>${p.n>1?p.n:''}</i><span></span>`;b.lastChild.textContent=p.t;b.onclick=()=>p.station!=null?train9(p.station<2?0:p.station-1,p.station<2?2:p.station):layer9==='people'?go('abroad'):pick(p.i)
  b.onmouseenter=b.onfocus=()=>hover(p.i,b);b.onmouseleave=b.onblur=()=>hover(-1);pinBox.append(b);const x=X(p.lon),z=Z(p.lat)+(p.station!=null?0:.2);return {b,i:p.i,v:new T.Vector3(x,ground(x,z)+.03,z)}})
}
/* ---------- hover and choose ---------- */
let hov=-1,sel=-1,seen=false;const tip={x:0,y:0,X:0,Y:0,k:0}
function glow(i){if(U.uH.value.x===i+1)return;if(i>=0||U.uH.value.x){U.uH.value.y=U.uH.value.x;U.uK.value.y=U.uK.value.x;U.uH.value.x=i+1;U.uK.value.x=0}}
function hover(i,el,x,y){
 if(i!==hov){hov=i;glow(i);canvas.style.cursor=i<0?'grab':'pointer';if(i>=0){card.innerHTML=hover9(i);if(!seen){seen=true;bubble.classList.add('gone')}pins.forEach(p=>p.b.classList.toggle('near',p.i===i))}else pins.forEach(p=>p.b.classList.remove('near'));card.classList.toggle('on',i>=0&&i!==sel&&!matchMedia('(hover:none)').matches)}
 if(i<0)return;const r=land.getBoundingClientRect();if(el){const q=el.getBoundingClientRect();x=q.left+q.width/2;y=q.top}
 x-=r.left;y-=r.top;const w=card.offsetWidth,h=card.offsetHeight,right=land.classList.contains('open')&&!small?r.width-440:r.width;tip.X=x+26+w>right?x-w-24:x+24;tip.Y=min(r.height-h-12,max(80,y-h/2));if(!tip.k){tip.x=tip.X;tip.y=tip.Y}tip.k=1
}
const ray=new T.Raycaster(),m2=new T.Vector2
const hit=new T.Vector3
function under(e){   // walk the pointer's ray down to the relief
 const r=canvas.getBoundingClientRect();m2.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);ray.setFromCamera(m2,cam);const {origin:o,direction:d}=ray.ray;if(d.y>=0)return -1
 let t=(.62-o.y)/d.y;const end=(-.06-o.y)/d.y,n=110;for(let k=0;k<=n;k++){const s=t+(end-t)*k/n,x=o.x+d.x*s,z=o.z+d.z*s;if(o.y+d.y*s<=ground(x,z)){hit.set(x,0,z);const [u,v]=uv(x,z);return idAt(u,v)-1}}return -1
}
let down
let mouse=null   // read once a frame, however fast the pointer reports
canvas.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!e.buttons)mouse=e})
canvas.addEventListener('pointerleave',()=>{mouse=null;hover(-1)})
canvas.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY];goal.k=1;vel.p.set(0,0,0);vel.t.set(0,0,0)})
// pinch, on a trackpad or with two fingers; a plain wheel still scrolls the page
canvas.addEventListener('wheel',e=>{if(!e.ctrlKey)return;e.preventDefault();toward(e);zoomTo(zoom*Math.exp(-e.deltaY*.012))},{passive:false})
const fingers=new Map;let gap=0
canvas.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')fingers.set(e.pointerId,e)})
addEventListener('pointermove',e=>{if(!fingers.has(e.pointerId))return;fingers.set(e.pointerId,e);if(fingers.size!==2)return;const [a,b]=[...fingers.values()],g=hypot(a.clientX-b.clientX,a.clientY-b.clientY);if(gap){down=null;toward({clientX:(a.clientX+b.clientX)/2,clientY:(a.clientY+b.clientY)/2});zoomTo(zoom*g/gap)}gap=g})
for(const k of['pointerup','pointercancel'])addEventListener(k,e=>{fingers.delete(e.pointerId);gap=0})
canvas.addEventListener('dblclick',e=>{if(sel<0&&under(e)<0){toward(e);zoomTo(zoom>1.2?1:1.8)}})
canvas.addEventListener('pointerup',e=>{if(!down||hypot(e.clientX-down[0],e.clientY-down[1])>7)return;const i=under(e);if(i>=0)pick(i)})

/* ---------- camera ---------- */
const goal={p:new T.Vector3,t:new T.Vector3,k:1},vel={p:new T.Vector3,t:new T.Vector3,o:new T.Vector2},focus=new T.Vector3,off={x:0,y:0,X:0,Y:0};let zoom=1,W=1,H=1
// critically damped spring: starts gently, never overshoots, never stops short
function spring(a,b,v,time,dt,keys){const w=2/time,x=w*dt,q=1/(1+x+.48*x*x+.235*x*x*x);for(const k of keys){const c=a[k]-b[k],m=(v[k]+w*c)*dt;v[k]=(v[k]-w*m)*q;a[k]=b[k]+(c+m)*q}}
function toward(e){if(sel<0&&zoom<1.15){under(e);focus.set(min(2.6,max(-2.6,hit.x)),0,min(3,max(-3,hit.z)))}}
function zoomTo(k){zoom=min(3,max(.85,k));aim()}
function aim(now){
 const f=Math.tan(cam.fov*rad/2),open=sel>=0&&land.classList.contains('open'),wide=W>=800,L=wide?(open?W*.02:Math.min(390,W*.36)):0,Rr=open&&wide?440:0,B=wide?(open?0:46):(open?H*.56:190),A=wide?30:150,w=W-L-Rr,h=H-A-B
 let el=(wide?43:52)*rad,az=0,d,t
 if(open){const m=marks9[sel];t=new T.Vector3(X(m[1]),.1,Z(m[0])-.05);el=33*rad;d=2.9/(2*f)*max(H/h*.95,H/w*1.05)/1.0}
 else{t=new T.Vector3(-.05,0,.12);d=max(8.3*sin(el)+.7,0)/(2*f)*H/h;d=max(d,(wide?8.15:7.9)/(2*f)*H/w)*1.04;if(zoom>1)t.lerp(focus,1-1/zoom)}
 d/=zoom;goal.t.copy(t);goal.p.set(t.x+sin(az)*d*cos(el),t.y+sin(el)*d,t.z+cos(az)*d*cos(el));off.X=-(L-Rr)/2;off.Y=-(A-B)/2
 if(now||calm){cam.position.copy(goal.p);O.target.copy(goal.t);off.x=off.X;off.y=off.Y;goal.k=1;O.update()}else goal.k=0
}
function size(){W=land.clientWidth;H=land.clientHeight;R.setSize(W,H,false);cam.aspect=W/H;aim(true)}

/* ---------- where the mascot stands ---------- */
let who='boun',hush;const spot={a:new T.Vector3,b:new T.Vector3,k:1,free:true}
// mascots always stand on Lao soil: nearest spot whose whole footprint is inside the country (or the chosen province)
const soil=(x,z,i,f)=>{for(let k=0;k<13;k++){const a=k*PI/6,q=k===12?0:f,[u,v]=uv(x+cos(a)*q,z+sin(a)*q),d=idAt(u,v);if(!d||i>=0&&d!==i+1)return false}return true}
function inside(x,z,i){for(const f of i<0?[.4,.3,.2]:[.22,.14,.08])for(let r=0;r<1.6;r+=.06)for(let k=0,n=r?24:1;k<n;k++){const a=k*PI/12,X=x+cos(a)*r,Z=z+sin(a)*r;if(soil(X,Z,i,f))return [X,Z]}return [x,z]}
function send(i){
 const swim=layer9==='travel'&&i<0;spot.free=swim;const m=i<0?[16.68,105.3]:marks9[i],[x,z]=inside(X(m[1])+(i<0?0:.36),Z(m[0])+(i<0?0:.34),i),c=CAST[who]
 spot.a.copy(c.root?.visible&&!spot.first?c.root.position:new T.Vector3(x,ground(x,z)+1.4,z));spot.b.set(x,ground(x,z),z);spot.k=0;if(c.root)c.hi=1
}
async function change(){
 land.dataset.layer=layer9;who=layers9.find(l=>l[0]===layer9)[1];track.visible=train.visible=layer9==='travel';drawPins();bubble.textContent=say9();seen=false
 for(const c of Object.values(CAST))if(c.root)c.root.visible=false;const n=who;try{await mascot(n)}catch(e){land.classList.add('awake');console.warn('mascot',n,e);bubble.classList.add('gone');return}
 land.classList.add('awake');if(n===who){CAST[n].root.visible=true;if(sel<0)bubble.classList.remove('gone');clearTimeout(hush);hush=setTimeout(()=>bubble.classList.add('gone'),small?5000:9000);spot.first=true;send(sel);spot.first=false}
}

/* ---------- loop ---------- */
let t=0,last=0,on=true;const slow={n:0,t:0};const v3=new T.Vector3
function frame(now){
 if(!on)return;requestAnimationFrame(frame);const dt=min(.05,(now-last)/1000||0);last=now;t+=dt
 if(U.uR.value<1)U.uR.value=min(1,U.uR.value+dt/1.5);const e=1-(1-U.uR.value)**3,ee=1-Math.exp(-dt*4.2),gk=1-Math.exp(-dt*11),K=U.uK.value;if(!calm)U.uT.value=t
 if(mouse){const m=mouse;mouse=null;hover(under(m),null,m.clientX,m.clientY)}
 K.x+=((U.uH.value.x?1:0)-K.x)*gk;K.y-=K.y*gk;U.uSk.value+=((sel>=0?1:0)-U.uSk.value)*gk
 if(tip.k){tip.x+=(tip.X-tip.x)*gk;tip.y+=(tip.Y-tip.y)*gk;card.style.transform=`translate3d(${tip.x}px,${tip.y}px,0)`;if(hov<0)tip.k=max(0,tip.k-dt*5)}
 for(let i=0;i<19;i++)lift[i]+=((i&&i===U.uH.value.x?.045:i&&i-1===sel?.03:0)-lift[i])*(1-Math.exp(-dt*8))
 U.uD.value+=((sel>=0?1:0)-U.uD.value)*min(1,dt*5)
 for(const g of models){g.position.y=g.userData.y*e+lift[g.userData.p];g.visible=e>.3}
 if(balloon&&!calm)balloon.position.y=2.7+sin(t*.7)*.18
 if(!calm)for(const m of mist)m.position.x=m.userData.x+sin(t*.05+m.userData.i*2)*.5
 {const k=calm?.1:.02+.17*(.5-.5*cos(t*.05)),p=river.getPointAt(k),q=river.getTangentAt(k),dir=sin(t*.05)>=0?1:-1;boat.position.set(p.x,ground(p.x,p.z)+.06+sin(t*1.6)*.003,p.z);boat.rotation.y=Math.atan2(-q.z*dir,q.x*dir)}
 if(train.visible){const k=.5-.5*cos(t*.16),p=rail.fine.getPointAt(k),q=rail.fine.getTangentAt(k);train.position.copy(p);train.lookAt(p.x+q.x,p.y+q.y,p.z+q.z)}
 if(goal.k<1){spring(cam.position,goal.p,vel.p,.62,dt,'xyz');spring(O.target,goal.t,vel.t,.62,dt,'xyz');if(cam.position.distanceTo(goal.p)<.001&&vel.p.length()<.002)goal.k=1}
 spring(off,{x:off.X,y:off.Y},vel.o,.62,dt,'xy');cam.setViewOffset(W,H,off.x,off.y,W,H);O.update()
 const c=CAST[who];if(c.root?.visible){
  let G=0;const az=O.getAzimuthalAngle()
  if(spot.free){const k=.26+.3*(.5-.5*cos(t*.035)),dir=sin(t*.035)>=0?1:-1,p=river.getPointAt(k),q=river.getTangentAt(k);G=calm?0:1;c.root.position.set(p.x,ground(p.x,p.z)-.03,p.z);c.root.rotation.y=az+(q.x*dir>0?50:-50)*rad}
  else{if(spot.k<1){spot.k=min(1,spot.k+dt*1.25);const k=calm?1:1-(1-spot.k)**2;c.root.position.lerpVectors(spot.a,spot.b,k);c.root.position.y+=bump(k)*(spot.a.distanceTo(spot.b)>.3?.5:.1)*(calm?0:1);G=1-spot.k}c.root.rotation.y=az+c.turn*rad;c.root.position.y=max(c.root.position.y,spot.b.y+(spot.k>=1&&sel>=0?lift[sel+1]:0))}
  c.near=(c.near??.52)+((sel>=0?.5:.52)-(c.near??.52))*ee;c.root.scale.setScalar(c.size*c.near);act(who,c,t,dt,G);v3.copy(c.root.position).project(cam);const beside=W-(v3.x+1)/2*W>(small?235:290)&&!spot.free&&sel<0;v3.copy(c.root.position);v3.y+=c.h*c.root.scale.y*(beside?.6:1.05);v3.project(cam);bubble.classList.toggle('beside',beside);bubble.style.transform=beside?`translate(${(v3.x+1)/2*W+34}px,${(1-v3.y)/2*H}px) translate(0,-50%)`:`translate(${min(W-120,max(110,(v3.x+1)/2*W))}px,${(1-v3.y)/2*H}px) translate(-50%,-100%)`
 }else bubble.style.transform='translate(-999px,0)'
 for(const p of pins){v3.copy(p.v);v3.y=v3.y*e+lift[p.i+1];v3.project(cam);p.b.style.transform=`translate3d(${((v3.x+1)/2*W).toFixed(2)}px,${((1-v3.y)/2*H).toFixed(2)}px,0)`}
 R.render(S,cam)
 // slower graphics: lower the resolution once or twice instead of dropping frames
 if(t>3&&++slow.n){slow.t+=dt;if(slow.n===45){if(slow.t/45>.021&&R.getPixelRatio()>1.1){R.setPixelRatio(max(1.1,R.getPixelRatio()*.8));R.setSize(W,H,false)}slow.n=slow.t=0}}
}
const wake=v=>{const was=on;on=v&&!document.hidden;if(on&&!was){last=performance.now();requestAnimationFrame(frame)}};let shown=true
new IntersectionObserver(([x])=>{shown=x.isIntersecting;wake(shown)}).observe(land);document.addEventListener('visibilitychange',()=>wake(shown))
new ResizeObserver(size).observe(land)

window.map3d={
 focus(i){hover(-1);mouse=null;if(i>=0){if(i!==sel)U.uSk.value=0;U.uS.value=i+1}sel=i;zoom=1;card.classList.remove('on');aim();if(CAST[who].root?.visible)send(i);if(i>=0){seen=true;bubble.classList.add('gone')}pins.forEach(p=>p.b.classList.toggle('chosen',p.i===i))},
 zoom(k){if(k==='home'){closeSheet9();return}if(zoom<1.15)focus.set(0,0,0);zoomTo(zoom*(k==='in'?1.4:1/1.4))},
 hint(i){if(sel<0){glow(i);pins.forEach(p=>p.b.classList.toggle('near',p.i===i))}},
 layer(){hover(-1);sel=-1;zoom=1;aim();change()},pins:drawPins,words(){drawPins();bubble.textContent=say9()},
 stats:()=>R.info.render
}
size()   // starts exactly where the still picture (view-*.webp) stands, so the swap is invisible
// build every shader before the first picture, so the opening rise never stutters
track.visible=train.visible=true;await R.compileAsync(S,cam);R.initTexture(colour);R.initTexture(map);R.render(S,cam);track.visible=train.visible=false
change();last=performance.now();requestAnimationFrame(frame);land.classList.add('ready')
if(land.classList.contains('open'))window.map3d.focus(cur)   // arrived through a province link
