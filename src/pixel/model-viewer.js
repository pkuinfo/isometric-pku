'use strict';

export function createModelViewer(el,atlas,selectedItem){
  const dialog=el('model-viewer'), stage=el('model-stage'), image=el('model-image');
  const buttons=[...el('model-angles').querySelectorAll('button')];
  const directions=buttons.map(b=>b.textContent);
  let angle=0, item, full=false, generation=0;
  function nativeSize(enabled) {
    full=enabled;stage.classList.toggle('native',full);
    el('model-size').setAttribute('aria-pressed',String(full));
    requestAnimationFrame(()=>{
      stage.scrollLeft=(stage.scrollWidth-stage.clientWidth)/2;
      stage.scrollTop=(stage.scrollHeight-stage.clientHeight)/2;
    });
  }
  async function show(side) {
    angle=(side+4)%4;
    const token=++generation;
    const stem=item.id.replaceAll('/','-');
    const url='art/detail/elevations/'+stem+'-'+angle+'.webp?v=signs1';
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===angle)));
    const pending=new Image();
    pending.src=url;
    el('model-loading').textContent='载入中…';
    try {
      await pending.decode();
      if (token!==generation) return;
      image.src=url;image.alt=item.name+'，从'+directions[angle]+'观察';image.hidden=false;
      el('model-loading').textContent='';
      nativeSize(full);
    } catch {
      if(token!==generation)return;
      image.hidden=true;el('model-loading').textContent='模型载入失败，请重新选择方向。';
    }
  }
  el('inspect-model').onclick=()=>{
    item=selectedItem();
    if (!item || !atlas.fineBounds[item.id])return;
    el('model-title').textContent=item.name;
    image.hidden=true;nativeSize(false);dialog.showModal();
    // West gate and the inscription stone have important detail on the west face.
    show(['way/226703926','node/10060807295'].includes(item.id)?3:0);
  };
  buttons.forEach((b,i)=>b.onclick=()=>show(i));
  el('model-size').onclick=()=>nativeSize(!full);
  el('model-close').onclick=()=>dialog.close();
  dialog.onclose=()=>{generation++;image.removeAttribute('src');image.hidden=true;};
  dialog.addEventListener('keydown',e=>{
    if(e.key==='ArrowRight' || e.key==='ArrowLeft'){
      e.preventDefault();show(angle+(e.key==='ArrowRight'?1:-1));
    }
  });
}
