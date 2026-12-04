import assert from 'node:assert/strict';
import {OrthographicCamera, Vector3} from '../vendor/three-0.169.module.js';
import {constrainView} from '../src/orbit/orbit-bounds.js';
import extent from '../art/environment/city-extent.json' with {type:'json'};

const campus=[-1704,-3168,3420,1344];
const [w,n,e,s]=extent.bounds;
let cases=0;
for(const aspect of [390/844,1,1440/806,844/390,3.5]){
  for(const azimuth of [0,17,45,90,135,180,270]){
    for(const pitch of [20,30,65]){
      for(const span of [5,3380,15000]){
        for(const [x,y,z] of [[1584,0,-2901.7],[-30000,-10,30000],[30000,100,-30000]]){
          const a=azimuth*Math.PI/180,p=pitch*Math.PI/180;
          const target=new Vector3(x,y,z);
          const camera=new OrthographicCamera(-100*aspect,100*aspect,100,-100,.1,10000);
          camera.zoom=200/span;camera.updateProjectionMatrix();
          camera.position.set(Math.sin(a)*Math.cos(p),Math.sin(p),Math.cos(a)*Math.cos(p)).multiplyScalar(3600).add(target);
          camera.lookAt(target);
          constrainView(camera,{target,getAzimuthalAngle:()=>a,getPolarAngle:()=>Math.PI/2-p},campus);
          assert.ok(target.x>=campus[0] && target.x<=campus[2] && target.z>=campus[1] && target.z<=campus[3]);
          for(const u of [-1,1])for(const v of [-1,1]){
            const near=new Vector3(u,v,-1).unproject(camera),far=new Vector3(u,v,1).unproject(camera);
            const t=-near.y/(far.y-near.y);
            assert.ok(t>=0 && t<=1,'ground clipped by near or far plane');
            const hit=near.lerp(far,t);
            assert.ok(hit.x>w+350 && hit.x<e-350 && hit.z>n+350 && hit.z<s-350,'corner outside mapped ground');
          }
          cases++;
        }
      }
    }
  }
}
console.log(cases+' camera positions with four visible ground corners passed.');
