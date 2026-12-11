// Sign orientation check (node, no browser; the r94 sign finder without the browser): builds every
// landmark at the top detail with its canvas painting, takes each fillText/strokeText (device px,
// with the canvas directions of the text's +x and +y), finds the triangles whose uvs cover it and
// maps the text through them to world space. A text is wrong when it is
//   mirrored: text right × text down points out of the face's back (reads backwards from the front)
//   flipped:  on an upright face, text down points up, or text right points to the viewer's left.
// usage: node tools/checks/signs.mjs [id regex]   (exit 1 on a wrong text)
import {scene,build,landmarks} from './harness.mjs';

export function textsOf(object){
  const out=[];
  object.traverse(m=>{
    if(!m.isMesh)return;
    const map=m.material.uniforms?.map?.value||m.material.map,img=map?.image;
    if(!img?.texts?.length)return;
    const W=img.width,H=img.height,flip=!!map.flipY;
    const g=m.geometry,P=g.attributes.position,UV=g.attributes.uv,I=g.index;
    if(!UV)return;
    const n=I?I.count:P.count,e=m.matrixWorld.elements;
    const idx=i=>I?I.getX(i):i;
    const pos=k=>{const a=[P.getX(k),P.getY(k),P.getZ(k)];return [0,1,2].map(r=>e[r]*a[0]+e[4+r]*a[1]+e[8+r]*a[2]+e[12+r]);};
    const cc=k=>{let u=UV.getX(k),v=UV.getY(k);if(u<0||u>1)u-=Math.floor(u);if(v<0||v>1)v-=Math.floor(v);return [u*W,(flip?1-v:v)*H];};
    for(const t of img.texts){
      for(let i=0;i<n;i+=3){
        const k0=idx(i),k1=idx(i+1),k2=idx(i+2),c0=cc(k0),c1=cc(k1),c2=cc(k2);
        const d=(c1[1]-c2[1])*(c0[0]-c2[0])+(c2[0]-c1[0])*(c0[1]-c2[1]);if(Math.abs(d)<1e-9)continue;
        const l0=((c1[1]-c2[1])*(t.x-c2[0])+(c2[0]-c1[0])*(t.y-c2[1]))/d,l1=((c2[1]-c0[1])*(t.x-c2[0])+(c0[0]-c2[0])*(t.y-c2[1]))/d,l2=1-l0-l1;
        if(l0<-1e-4||l1<-1e-4||l2<-1e-4)continue;
        const p0=pos(k0),p1=pos(k1),p2=pos(k2);
        const E1=p1.map((x,j)=>x-p0[j]),E2=p2.map((x,j)=>x-p0[j]);
        let N=[E1[1]*E2[2]-E1[2]*E2[1],E1[2]*E2[0]-E1[0]*E2[2],E1[0]*E2[1]-E1[1]*E2[0]];const nl=Math.hypot(...N);if(!nl)continue;N=N.map(x=>x/nl);
        const d1=[c1[0]-c0[0],c1[1]-c0[1]],d2=[c2[0]-c0[0],c2[1]-c0[1]],det=d1[0]*d2[1]-d1[1]*d2[0];
        // World directions of canvas +x and +y: [Tx Ty] = [E1 E2] inverse([d1 d2]).
        const Tx=E1.map((a,j)=>(a*d2[1]-E2[j]*d1[1])/det),Ty=E1.map((a,j)=>(-a*d2[0]+E2[j]*d1[0])/det);
        const R=[N[2],0,-N[0]],rl=Math.hypot(...R)||1;   // viewer's right, facing the front
        const WR=[0,1,2].map(j=>Tx[j]*t.gr[0]+Ty[j]*t.gr[1]),WD=[0,1,2].map(j=>Tx[j]*t.gd[0]+Ty[j]*t.gd[1]);
        const right=(WR[0]*R[0]+WR[2]*R[2])/rl/(Math.hypot(...WR)||1),down=-WD[1]/(Math.hypot(...WD)||1);
        const X=[WR[1]*WD[2]-WR[2]*WD[1],WR[2]*WD[0]-WR[0]*WD[2],WR[0]*WD[1]-WR[1]*WD[0]];
        const mirror=X[0]*N[0]+X[1]*N[1]+X[2]*N[2]>0;
        const world=[0,1,2].map(j=>+(l0*p0[j]+l1*p1[j]+l2*p2[j]).toFixed(1));
        out.push({text:t.text,world,normal:N.map(x=>+x.toFixed(2)),right:+right.toFixed(2),down:+down.toFixed(2),mirror,
          bad:mirror || (Math.abs(N[1])<.7 && (down<-.3 || right<-.3))});
      }
    }
  });
  return out;
}

export async function signReport(filter=/./){
  const {height,regions}=scene(),rows=[];
  for(const spec of landmarks.REGISTRY){
    if(!spec.load || !filter.test(spec.id))continue;
    const object=await build(spec,regions,height,{detail:2,paint:true});
    if(!object)continue;
    rows.push({id:spec.id,texts:textsOf(object)});
    landmarks.disposeObject(object);
  }
  return rows;
}

if(import.meta.url===`file://${process.argv[1]}`){
  const rows=await signReport(new RegExp(process.argv[2]||'.'));
  let bad=0,all=0;
  for(const r of rows){
    const wrong=r.texts.filter(t=>t.bad);all+=r.texts.length;bad+=wrong.length;
    if(wrong.length)console.log('WRONG',r.id,[...new Set(wrong.map(t=>`${t.text}${t.mirror?' (mirrored)':' (flipped)'} @${t.world}`))].slice(0,6).join(' | '));
  }
  console.log(`${rows.length} landmarks, ${all} placed texts, ${bad} flipped or mirrored`);
  process.exitCode=bad?1:0;
}
