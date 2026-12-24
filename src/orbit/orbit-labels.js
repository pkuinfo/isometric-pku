import * as T from 'three';

// Project all indexed locations but create DOM elements only for the labels that fit.
export function makeLabels(places,models,featured,terrain,onSelect,host,surface,chrome=[]){
  const world=window.CAMPUS,labels=[],position=new T.Vector3();
  // A drag that starts on a label must still move the map: hand the press to the canvas (the
  // camera controls capture the pointer from there) and treat a press that barely moved as a tap.
  let press=null;
  function grab(event){
    if(!surface || event.button>0)return;
    const id=event.currentTarget.dataset.id;
    press={id,x:event.clientX,y:event.clientY,pointer:event.pointerId};
    surface.dispatchEvent(new PointerEvent('pointerdown',event));
    event.preventDefault();
  }
  // Capture phase: the touch camera stops pointerup on the canvas. Select on the next task so the
  // label wins over the canvas's own tap-to-pick of whatever building lies under it.
  addEventListener('pointerup',event=>{
    if(!press || event.pointerId!==press.pointer)return;
    const {id,x,y}=press;press=null;
    if(id && Math.hypot(event.clientX-x,event.clientY-y)<6)setTimeout(()=>onSelect(id));
  },true);
  addEventListener('pointercancel',()=>{press=null;});
  const categoryOrder=['园区','水系','自然景观','出入口','文物景点','道路交通','建筑','体育园林','公共设施','机构','生活服务'];
  function anchor(place){
    const m=models.get(place.id);
    if(m){
      const pin=place.campus==='thu' && place.point;
      return new T.Vector3(pin?pin[0]:m.origin[0],m.bounds[4]+1.3,pin?pin[1]:m.origin[2]);
    }
    let point=place.point;
    if(!point){
      const a=(place.x-world.screenOrigin[0])/(3*.7071067812),b=(place.y-world.screenOrigin[1])/(3*.3535533906);
      point=[(a+b)/2,(b-a)/2];
    }
    return new T.Vector3(point[0],terrain.height(...point)+.5,point[1]);
  }
  // The small sights every student knows, named first in close views (short name or null = own name).
  const FAMOUS={'heritage/bell-pavilion':null,'way/272349094':'石舫','precinct/531':'湖心岛','heritage/temple-gate':'花神庙',
    'node/9706378262':null,'way/272353675':null,'node/8134204428':null,'node/6362765128':null,'node/2773008893':null,
    'node/2773008902':null,'node/14285776653':null,'node/4754165059':null,'heritage/lake-flat-bridge':'湖心岛桥',
    'node/941370303':null,'way/80716156':null,'node/2354348604':'水木清华','node/9756407865':'荷塘月色亭','node/7988878983':null,
    'node/7988927186':null,'node/2354019862':null,'node/2354348603':null,'way/856849934':null};
  const SHORT=Object.fromEntries(Object.entries(FAMOUS).filter(([,v])=>v));
  const indexed=new Map();
  for(const p of places.values()){
    const pt=anchor(p);
    if(!Number.isFinite(pt.x)||!Number.isFinite(pt.z))continue;
    const rank=categoryOrder.indexOf(p.district);
    indexed.set(p.id,{id:p.id,name:p.name,short:SHORT[p.id],district:p.district,pt,rank:(featured.has(p.id)||p.major)?-1:rank<0?6:rank,
      known:!p.unlisted && !['未命名','待核','未核名','地图单体'].some(t=>p.name.includes(t)),source:p.source,title:[p.name,...(p.aliases||[])].join(' · ')});
  }
  // The same place often has several names nearby (OSM gate node "北京大学西门" beside the gate
  // building "西门"): names that contain one another within 30 m are twins, and only one shows.
  const twins=new Map(),cells=new Map(),cellKey=(x,z)=>Math.floor(x/30)+','+Math.floor(z/30);
  for(const a of indexed.values()){const k=cellKey(a.pt.x,a.pt.z);if(!cells.has(k))cells.set(k,[]);cells.get(k).push(a);}
  for(const a of indexed.values()){
    const cx=Math.floor(a.pt.x/30),cz=Math.floor(a.pt.z/30);
    for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(const b of cells.get((cx+i)+','+(cz+j))||[]){
      if(b===a || a.name.length<2 || b.name.length<2 || !(a.name.includes(b.name) || b.name.includes(a.name)))continue;
      if((a.pt.x-b.pt.x)**2+(a.pt.z-b.pt.z)**2>900)continue;
      if(!twins.has(a.id))twins.set(a.id,[]);twins.get(a.id).push(b.id);
    }
  }
  // Overview labels ("主要地名"): the places students orient by, in priority order, the two
  // campuses interleaved so both keep labels when few fit; the short text is what students say.
  // Then the other places flagged major, nearest to the screen centre first.
  const OVERVIEW=[['relation/21716245'],['way/33457842'],['way/240825562'],['way/79699845','主楼'],['relation/3249649','北大图书馆'],
    ['way/993282841'],['way/188711087'],['way/83805067'],['way/226703926','北大西门'],['way/1369111543'],['node/2748949454','北大东门'],
    ['relation/1260420','荷塘'],['node/380722026','北大南门'],['node/1363454895'],['way/240832216','办公楼'],['way/1382339978','紫荆公寓'],
    ['way/226703004'],['way/659826161'],['way/33457546','邱德拔'],['way/158112141'],['relation/20442151'],['relation/20779765','清华图书馆'],
    ['way/240832226'],['way/83799756'],['way/531129099'],['node/7959888855','清华南门'],['way/444991872','理教'],['way/659826163']];
  const ordered=[...indexed.values()].sort((a,b)=>a.rank-b.rank);
  const curated=OVERVIEW.map(([id,short])=>indexed.has(id)?{...indexed.get(id),name:short||indexed.get(id).name,priority:true}:null).filter(Boolean);
  const curatedIds=new Set(curated.map(a=>a.id));
  const others=ordered.filter(a=>places.get(a.id)?.major && !curatedIds.has(a.id));
  const MINOR_SPAN=420,MINOR_WEIGHT={'文物景点':0,'清华地点':0,'自然景观':0,'水系':.1,'园区':.3,'出入口':.3,'体育园林':.5,'建筑':.7,'清华建筑':.7};
  // Famous sights first; single named old trees after the buildings.
  const minor=[...indexed.values()].filter(a=>a.known && (a.id in FAMOUS || a.district in MINOR_WEIGHT) && !curatedIds.has(a.id) && a.name.length>=2 && a.name.length<=12)
    .map(a=>({...a,weight:a.id in FAMOUS?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(a.name)?.8:MINOR_WEIGHT[a.district]}));
  const elevations=terrain.info.labels.map(([x,z,n])=>({pt:new T.Vector3(x,n-terrain.info.datum+.12,z),n,name:n+' m'}));
  const measurements=terrain.info.laser.map(([x,z,n,year,file,beam,role])=>({pt:new T.Vector3(x,terrain.height(x,z)+.3,z),name:n.toFixed(2)+' m · '+year,title:file+' · '+beam+' · '+role}));
  // Measured label boxes [width, height] (px) by look and text; see draw() below.
  const sizes=new Map(),EDGE=4;
  // The map chrome floating over the view (brand and view-switch pills, compass, search bar,
  // place card): a label under it is cut as surely as one off the edge (W16: 文西楼 ran under the
  // phone's compass). Their boxes in view pixels, re-read at most every 300 ms.
  let chromeBoxes=[],chromeRead=0;
  function readChrome(view){
    const now=performance.now();if(now-chromeRead<300)return;chromeRead=now;
    const v=view.getBoundingClientRect();chromeBoxes=[];
    for(const el of chrome){
      const r=el.getBoundingClientRect();
      if(r.width && r.height && !el.closest('[hidden]'))chromeBoxes.push([r.left-v.left,r.top-v.top,r.right-v.left,r.bottom-v.top]);
    }
  }
  // A label of box bw × bh anchored bottom-centre at (x, y) lies wholly on screen and off the chrome.
  function fits(x,y,bw,bh,w,h){
    const l=x-bw/2-EDGE,r=x+bw/2+EDGE,t=y-bh-2,b=y+2;
    if(l<0 || r>w || t<0)return false;
    return !chromeBoxes.some(([cl,ct,cr,cb])=>l<cr && r>cl && t<cb && b>ct);
  }
  function render(camera,view,span,selected,opts){
    readChrome(view);
    const w=view.clientWidth,h=view.clientHeight,quiet=opts.density==='major',used=[],drawn=new Set(),shownIds=new Set();let count=0;const phone=w<600;
    // Major names keep some air between them; a phone is too narrow for a desktop's spacing.
    const gapX=w<600?12:28,gapY=w<600?42:55;
    function draw(a,style,force=false){
      if(!a)return;
      position.copy(a.pt);
      if(opts.flat && style==='name')position.y=terrain.height(position.x,position.z)+.5;
      position.project(camera);
      if(position.z<-1 || position.z>1 || Math.abs(position.x)>1 || position.y<-1 || (!force && position.y>1))return;
      // The focused label stays on screen even when the roof top is just above the frame.
      const minorStyle=style==='minor';if(minorStyle)style='name';
      // Names are halo text (no pill) except the selected one, so they claim little more than their glyphs.
      const glyph=minorStyle?(phone?10:12):style==='name'?(phone?10.5:13):style==='zone'?12:6.5,pad=style==='name'?(force?18:6):16;
      const x=(position.x+1)*w/2,y=force?Math.max(40,(1-position.y)*h/2):(1-position.y)*h/2,half=(a.name.length*glyph+pad)/2;
      // Keep the whole label on screen (W16: a phone cut 「"燕宫太液"石刻」 and
      // 「文西楼（新闻与传播学院）」 at its edges): the edge test uses the label's measured box
      // (cached per text and look; the glyph estimate above runs short of the 12 px CJK names),
      // with EDGE px for the halo. A label that does not fit whole is not drawn.
      const appearance=style==='name'?'marker'+(a.id===selected?' selected':minorStyle?' minor':''):'height-label '+style;
      const key=appearance+(innerWidth>730?'|w|':'|n|')+a.name,box=sizes.get(key),edge=box?box[0]/2+EDGE:half;
      if(x<edge || x>w-edge || y<(box?box[1]+2:23) || y<23 || y>h-8 || (box && !fits(x,y,box[0],box[1],w,h)))return;
      if(!force && quiet && style==='name' && (y<Math.min(80,h*.16) || y>h-Math.min(95,h*.12)))return;
      const gx=minorStyle?6:quiet?gapX:4,gy=minorStyle?26:quiet?gapY:25;
      if(!force && (drawn.has(a.name) || twins.get(a.id)?.some(id=>shownIds.has(id)) || used.some(([cx,cy,hw])=>Math.abs(cx-x)<hw+half+gx && Math.abs(cy-y)<gy)))return;
      let b=labels[count];
      if(!b){
        b=document.createElement('button');b.type='button';
        b.onpointerdown=grab;
        // Pointer taps select on pointerup (above); click remains for the keyboard.
        b.onclick=event=>{if((!surface || event.detail===0) && b.dataset.id)onSelect(b.dataset.id);};
        labels.push(b);host.append(b);
      }
      count++;
      if(b.hidden)b.hidden=false;
      if(b.className!==appearance)b.className=appearance;
      if(b.textContent!==a.name)b.textContent=a.name;
      // First time this text is drawn in this look: measure it (one layout), then hold it to the
      // same test as the cached ones below.
      if(!box){
        const m=[b.offsetWidth,b.offsetHeight];
        if(m[0]>0){
          sizes.set(key,m);
          if(!fits(x,y,m[0],m[1],w,h)){b.hidden=true;count--;return;}
        }
      }
      const title=a.title||a.name,id=a.id||'',tab=style==='name'?0:-1;
      if(b.title!==title)b.title=title;
      if(b.dataset.id!==id)b.dataset.id=id;
      if(b.tabIndex!==tab)b.tabIndex=tab;
      b.style.translate=Math.round(x)+'px '+Math.round(y)+'px';
      used.push([x,y,half]);if(style==='name'){drawn.add(a.name);if(a.id)shownIds.add(a.id);}
    }
    const showNames=opts.density!=='none';
    if(showNames && opts.zones)for(const zone of opts.zones)draw(zone,'zone');
    if(showNames){
      // The focused place's label floats above its real (rebuilt) roof, not on its doors.
      // A frame built around a door near one end of a long range (清华学堂's plaque pavilion) pins
      // the name over that door, where the building is on screen.
      const a=indexed.get(selected),pin=opts.focusPin?.id===selected?opts.focusPin.pt:null,top=a && opts.top?.(selected);
      draw(a && pin?{...a,pt:pin}:a && top>a.pt.y-1.3?{...a,pt:a.pt.clone().setY(top+1.3)}:a,'name',true);
    }
    if(opts.laser)for(const item of measurements)draw(item,'laser');
    if(opts.contours)for(const item of elevations)if(item.n%opts.interval===0)draw(item,'contour');
    // Labels of other entries standing on the selected building (its gate node, a door) stay off.
    const b=models.get(selected)?.bounds || places.get(selected)?.bounds,onSelected=b?pt=>pt.x>b[0]-4 && pt.x<b[3]+4 && pt.z>b[2]-4 && pt.z<b[5]+4:()=>false;
    let candidates=ordered;
    if(opts.density==='major'){
      for(const loc of others){position.copy(loc.pt).project(camera);loc.distance=position.x**2+position.y**2;}
      candidates=[...curated,...others.sort((a,b)=>a.distance-b.distance)];
    }
    // A phone shows about seven names, a desktop up to ten.
    const limit=Math.max(4,Math.min(10,Math.round(w*h/60000)+1));
    if(showNames)for(const loc of candidates){
      if(opts.density==='major' && drawn.size>=limit)break;
      if(!loc.known || loc.id===selected || onSelected(loc.pt) || (!loc.priority && ((span>680 && loc.rank>4) || (span>350 && loc.rank>7))))continue;
      draw(loc,'name');
    }
    // Close views (critique 7 G: one or two pills at 未名湖 although 钟亭, 石舫, 湖心岛 were in frame):
    // a second, smaller tier of the named places in frame, sights first, then the nearest to the
    // centre, with less air than the major names but never overlapping them.
    if(showNames && opts.density==='major' && span<MINOR_SPAN){
      const reach=span*1.3,cx=opts.center?.x??0,cz=opts.center?.z??0,picks=[];
      for(const loc of minor){
        // Wider close views (未名湖 at 320 m) name only the sights.
        if((span>260 && loc.weight>.3) || Math.abs(loc.pt.x-cx)>reach || Math.abs(loc.pt.z-cz)>reach || shownIds.has(loc.id) || loc.id===selected || onSelected(loc.pt))continue;
        position.copy(loc.pt).project(camera);
        if(Math.abs(position.x)>.92 || Math.abs(position.y)>.92)continue;
        picks.push([loc.weight+Math.hypot(position.x,position.y*.8),loc]);
      }
      picks.sort((a,b)=>a[0]-b[0]);
      const most=w<600?5:9;let added=0;
      for(const [,loc] of picks){if(added>=most)break;const before=count;draw(loc.short?{...loc,name:loc.short}:loc,'minor');if(count>before)added++;}
    }
    for(let i=count;i<labels.length;i++)if(!labels[i].hidden)labels[i].hidden=true;
  }
  return {render,anchor};
}
