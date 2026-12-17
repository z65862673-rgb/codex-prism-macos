/* macOS layout revision 2 · 2026-12-17 · GPL-3.0-only */
/* Codex Prism · GPL-3.0-only · 2026-12-14
 * Keep native editing, removal, slider and model actions. Observe only the
 * visible composer and the tooltip that its context gauge actually describes. */
const menuTrigger='[aria-haspopup="menu"],[aria-haspopup="listbox"],[data-selected-reasoning-effort],[data-composer-navigation-target="reasoning"]';
const menuSurface='[data-radix-popper-content-wrapper],[role="menu"],[role="listbox"],[role="tooltip"],[data-model-picker-view]';
const menuTarget=menuTrigger+','+menuSurface+',[data-model-picker-view-toggle],[data-cp-context]';
// Only consume usage counters already delivered to this window. Do not read
// transcripts or request session history. No timer, network, or host writes.
function mountUsageCapsule(schedule) {
  let box, bar, fields, anchor, listener=false, flags='', sample=null, owner=null;
  const selected='[data-app-action-sidebar-thread-selected="true"][data-app-action-sidebar-thread-id]';
  const size=new ResizeObserver(schedule);
  const groups=new Set();
  const identity=new MutationObserver(()=>{
    if(owner && !owns(owner)){reset();schedule();}
  });
  function reset(){
    closeDetails();
    identity.disconnect();
    sample=owner=null;
    // Never keep another thread's counters visible while layout is deferred.
    for(const field of [fields?.cache,fields?.speed]){
      if(field && field.textContent!=='—')field.textContent='—';
    }
  }
  function owns(ref){
    if(!ref.node.isConnected || ref.node.closest('[data-app-shell-active-page="false"]'))return false;
    if(ref.key)return ref.node.dataset.contentSearchTurnKey===ref.key;
    return ref.node.matches(selected) && ref.node.dataset.appActionSidebarThreadId===ref.thread;
  }
  function resolve(host,id,turn){
    const page=box.closest('[data-app-shell-active-page],main') || box.parentElement;
    if(!page || page.closest('[data-app-shell-active-page="false"]'))return null;
    const row=(box.closest('[data-app-shell-frame]')||doc).querySelector(selected);
    const thread=row?.dataset.appActionSidebarThreadId;
    if(row && (!row.dataset.appActionSidebarThreadHostId || row.dataset.appActionSidebarThreadHostId===host) &&
        (thread===id || thread===host+':'+id))return {node:row,thread};
    // Detached windows and virtualized sidebars can have no matching row.
    const node=page.querySelector('[data-content-search-turn-key="'+CSS.escape(turn)+'"]');
    return node && !node.closest('[data-app-shell-active-page="false"]') ? {node,key:turn} : null;
  }
  function cacheData(counts){
    if(!config.cacheHitRate)return null;
    const input=counts?.inputTokens, cached=counts?.cachedInputTokens;
    if(!Number.isSafeInteger(input) || !Number.isSafeInteger(cached) || cached<0 || cached>input)return null;
    return {input,cached,rate:input>0?cached/input*100:null};
  }
  const format=v=>v==null?'—':Math.round(v*10)/10+'%';
  let details=null;
  function closeDetails(){
    if(!details)return;
    details.trigger.removeAttribute('aria-describedby');
    details.panel.remove();
    details=null;
    win.removeEventListener('keydown',dismiss,true);
    win.removeEventListener('resize',positionDetails);
    win.removeEventListener('blur',closeDetails);
    box?.removeEventListener('scroll',closeDetails);
  }
  function dismiss(ev){
    if(ev.key==='Escape' && !ev.isComposing){
      ev.preventDefault();ev.stopPropagation();closeDetails();
    }
  }
  function positionDetails(){
    if(!details)return;
    const {trigger,panel}=details;
    const r=trigger.getBoundingClientRect();
    if(!r.width || !r.height)return closeDetails();
    const w=panel.offsetWidth, h=panel.offsetHeight;
    const bounds=box.getBoundingClientRect();
    const start=bounds.width>=w?Math.max(8,bounds.left):8;
    const end=bounds.width>=w?Math.min(innerWidth-8,bounds.right):innerWidth-8;
    // In row mode leave the whole native toolbar accessible above the strip.
    const toolbar=bar.dataset.cpStats==='row' && anchor?.getBoundingClientRect();
    const top=toolbar?.height?Math.min(r.top,toolbar.top-8):r.top;
    const above=top>=h+16 || top>innerHeight-r.bottom;
    panel.dataset.side=above?'top':'bottom';
    panel.style.left=Math.max(start,Math.min(r.left+(r.width-w)/2,end-w))+'px';
    panel.style.top=Math.max(8,Math.min(above?top-h-8:r.bottom+8,innerHeight-h-8))+'px';
  }
  function updateDetails(){
    if(!details)return;
    for(const [scope,row] of Object.entries(details.rows)){
      const data=sample?.[scope];
      row.value.textContent=format(data?.rate);
      row.tokens.textContent=data ? data.cached.toLocaleString('en-US')+' / '+data.input.toLocaleString('en-US') : '— / —';
      row.fill.style.width=(data?.rate??0)+'%';
      setAttr(row.item,'data-current',config.cacheScope===scope?'true':null);
    }
    positionDetails();
  }
  function bindDetails(trigger){
    trigger.tabIndex=0;
    const leave=ev=>{
      if(!details || trigger.matches(':focus-visible'))return;
      const next=ev.relatedTarget;
      if(!(next instanceof Node) || (!details.panel.contains(next) && !trigger.contains(next)))closeDetails();
    };
    function show(){
      if(details || disposed || !trigger.isConnected)return;
      const panel=el('div','cp-cache-details',el('div','cp-cache-heading',
        el('strong','',text('缓存命中率','Cache hit rate')),
        el('span','',text('已缓存 / 总输入 · token','Cached / input · tokens'))));
      panel.id='codex-prism-cache-details';
      panel.setAttribute('role','tooltip');
      const rows={};
      for(const [scope,label] of [['session',text('会话累计','Session')],['request',text('本次请求','Latest request')]]){
        const value=el('strong'), tokens=el('span','cp-cache-tokens'), fill=el('i');
        const item=el('div','cp-cache-line',el('span','',label),value,tokens,el('span','cp-cache-track',fill));
        rows[scope]={item,value,tokens,fill};
        panel.append(item);
      }
      details={trigger,panel,rows};
      doc.body.append(panel);
      trigger.setAttribute('aria-describedby',panel.id);
      panel.onpointerleave=leave;
      win.addEventListener('keydown',dismiss,true);
      win.addEventListener('resize',positionDetails);
      win.addEventListener('blur',closeDetails);
      box.addEventListener('scroll',closeDetails,{passive:true});
      updateDetails();
    }
    trigger.onpointerenter=trigger.onfocus=show;
    trigger.onpointerleave=leave;
    trigger.onblur=closeDetails;
  }
  function onUsage(event){
    const msg=event.data;
    if(msg?.type!=='mcp-notification' || (msg.method!=='thread/tokenUsage/updated' && msg.method!=='turn/started'))return;
    if(event.source!==win || event.origin!==win.location.origin || doc.hidden ||
       !box?.isConnected || disposed || !config.enabled)return;
    const {threadId:id,turnId,turn,tokenUsage}=msg.params||{};
    const key=turnId || turn?.id;
    if(![id,key].every(s=>typeof s==='string' && /^[\w-]{1,100}$/.test(s)))return;
    if(msg.method==='turn/started' && sample?.thread===id && owner && owns(owner)){
      // The session survives a new turn. Its request and timing baseline do not.
      sample={thread:id,turn:key,session:sample.session,request:null,total:null,speed:null};
      schedule();return;
    }
    const ref=resolve(msg.hostId,id,key);
    if(!ref)return;
    if(msg.method==='turn/started'){
      reset();schedule();return;
    }
    // The host supplies an inclusive cumulative total. Never add snapshots
    // or average percentages across requests of different sizes.
    const session=cacheData(tokenUsage?.total), request=cacheData(tokenUsage?.last);
    const total=tokenUsage?.total?.outputTokens;
    const count=v=>Number.isSafeInteger(v) && v>=0;
    let at=performance.now();
    const prev=sample?.turn===key && sample.thread===id ? sample : null;
    let speed=null;
    if(config.outputTps && count(total) && count(prev?.total)){
      const elapsed=at-prev.at;
      // A cache-only update must not restart the output timer.
      if(total===prev.total){at=prev.at;speed=prev.speed;}
      // Bursts during reconnect are not meaningful timing samples.
      if(total>prev.total && elapsed>=250)speed=(total-prev.total)*1000/elapsed;
    }
    if(owner?.node!==ref.node){
      identity.disconnect();
      identity.observe(ref.node,{attributes:true,attributeFilter:['data-app-action-sidebar-thread-id',
        'data-app-action-sidebar-thread-selected','data-content-search-turn-key']});
    }
    owner=ref;
    sample={thread:id,turn:key,session,request,speed,total:config.outputTps?total:null,at};
    schedule();
  }
  function unmount(){
    closeDetails();
    size.disconnect();groups.clear();
    bar?.remove();
    bar=fields=anchor=null;
  }
  function visibility(){
    if(doc.hidden)reset();
    else schedule();
  }
  function release(){
    if(listener)win.removeEventListener('message',onUsage);
    doc.removeEventListener('visibilitychange',visibility);
    listener=false;
    reset();unmount();box=null;flags='';
  }
  function apply(next){
    const options=[config.contextCapsule,config.cacheHitRate,config.cacheScope,config.outputTps,config.language,de.lang].join('/');
    if(box===next && flags===options){
      if(owner && !owns(owner)){reset();schedule();}
      return;
    }
    if(box!==next)release();
    else unmount();
    box=next;flags=options;
    if(!box)return;
    if(!config.outputTps && sample){sample.total=null;sample.speed=null;}
    if(!config.cacheHitRate && sample)sample.session=sample.request=null;
    const needed=config.cacheHitRate || config.outputTps;
    if(needed!==listener){
      listener=needed;
      if(needed){
        win.addEventListener('message',onUsage);
        doc.addEventListener('visibilitychange',visibility);
      }else{
        win.removeEventListener('message',onUsage);
        doc.removeEventListener('visibilitychange',visibility);
        reset();
      }
    }
    schedule();
  }
  function build(){
    fields={};
    bar=el('span','cp-usage');
    bar.setAttribute('role','group');
    bar.setAttribute('aria-label',text('对话用量','Conversation usage'));
    const add=(name,label,hint,suffix=false)=>{
      const value=el('b','', '—');
      const caption=el('span','',label);
      const part=el('span','cp-usage-'+name,...(suffix?[value,caption]:[caption,value]));
      if(name==='cache')bindDetails(part);
      else part.title=hint;
      fields[name]=value;
      bar.append(part);
    };
    if(config.cacheHitRate)add('cache',text('缓存','Cache'));
    if(config.outputTps)add('speed','TPS',text(
      '最近两次用量回报之间的平均输出速度，含等待时间','Output tokens per second between the latest two reports, including waits'),true);
    if(config.contextCapsule)add('context',text('上下文','Context'),text('当前上下文用量','Current context usage'));
    box.append(bar);
    size.observe(bar);
  }
  function render(meter,model,percent,band){
    if(!box || !(config.contextCapsule || config.cacheHitRate || config.outputTps))return;
    if(!meter && ((!model && !sample) || !box.closest('[data-composer-placement="thread"],[data-thread-scroll-footer],[data-thread-find-composer]'))){
      unmount();return;
    }
    if(owner && !owns(owner))reset();
    if(!bar?.isConnected){unmount();build();}
    const put=(field,value)=>{
      if(field && field.textContent!==value)field.textContent=value;
    };
    put(fields.context,format(percent));
    put(fields.cache,format(sample?.[config.cacheScope]?.rate));
    const rate=sample?.speed;
    put(fields.speed,rate==null?'—':rate<0.1?'<0.1':rate.toFixed(rate<100?1:0));
    setAttr(bar,'data-cp-band',band);
    if(fields.context)bar.style.setProperty('--cp-pct',(percent??0)+'%');
    const target=meter || model;
    if(anchor!==target){
      if(anchor)size.unobserve(anchor);
      anchor=target;
      if(target)size.observe(target);
    }
    // Use the free gap before the native controls. Never change their widths,
    // reparent the ring or intercept its tooltip. Narrow boxes get a new row.
    const current=new Set(box.querySelectorAll('[data-composer-leading-controls],[data-composer-trailing-controls]'));
    for(const n of groups)if(!current.has(n)){size.unobserve(n);groups.delete(n);}
    for(const n of current)if(!groups.has(n)){groups.add(n);size.observe(n);}
    const slot=anchor?.getBoundingClientRect();
    const rect=box.getBoundingClientRect();
    let inline=false;
    if(slot?.width && slot.height && getComputedStyle(box).position!=='static'){
      const y=slot.top+slot.height/2;
      const trailing=anchor.closest('[data-composer-trailing-controls]')?.getBoundingClientRect();
      const edge=trailing?.width && trailing.width<rect.width*.85?Math.min(slot.left,trailing.left):slot.left;
      const gap=12, half=bar.offsetHeight/2+3;
      const left=edge-gap-bar.offsetWidth;
      inline=left>rect.left+gap && y>rect.top+half && y<rect.bottom-half;
      if(inline)for(const item of box.querySelectorAll('button,a,input,[role="button"],[aria-haspopup],[data-composer-leading-controls],[contenteditable="true"],[data-context-usage]')){
        const r=item.getBoundingClientRect();
        if(r.width && r.height && r.right>left-gap && r.left<edge && r.bottom>y-half && r.top<y+half){
          inline=false;break;
        }
      }
      if(inline){
        bar.style.left=edge-rect.left-box.clientLeft-gap+'px';
        bar.style.top=y-rect.top-box.clientTop+box.scrollTop+'px';
      }
    }
    setAttr(bar,'data-cp-stats',inline?'inline':'row');
    updateDetails();
  }
  return {apply,render,release};
}

function mountComposerControls(onPicker) {
  const usageBar=mountUsageCapsule(schedule);
  let expanded=false, held=false, pending=false;
  let box, meter, tip, strip, frame=0, railDirty=false;
  const traySel='[data-composer-attachments]';
  const tileSel='[class~="group/composer-attachment"],[data-composer-attachment],.composer-attachment-surface';
  const controls='[data-composer-trailing-controls],'+menuTrigger;
  const removeSel=':is(button,[role="button"]):is([aria-label*="移除"],[aria-label*="删除"],[aria-label*="刪除"],[aria-label*="Remove" i],[aria-label*="Delete" i],[title^="移除"],[title^="删除"],[title^="Remove" i],[data-attachment-remove],[data-testid*="remove-attachment"])';
  const marked=new Set();
  const resize=new ResizeObserver(()=>{railDirty=true;schedule();});
  const changes=new MutationObserver(events=>{
    for(const ev of events) {
      if (ev.target.closest?.('.ProseMirror,.cp-rig-mascot-actor,.cp-usage')) continue;
      const nodes=[...ev.addedNodes,...ev.removedNodes];
      const affects=selector=>ev.target.closest?.(selector) ||
        nodes.some(n=>n.nodeType===1 && (n.matches(selector)||n.querySelector(selector)));
      if (affects(traySel)) {railDirty=true;schedule();}
      else if(ev.target===meter || affects(controls+', [data-composer-leading-controls]')) schedule();
    }
  });
  function schedule(){
    if(held){pending=true;return;}
    if(box && !frame && !disposed) frame=requestAnimationFrame(update);
  }
  function scrollHold(value){
    held=value;
    if(held && frame){
      cancelAnimationFrame(frame);frame=0;pending=true;
    }else if(!held && pending){
      pending=false;schedule();
    }
  }
  function unmarkTip(){
    tip?.removeAttribute('data-cp-context-panel');
    tip?.style.removeProperty('--cp-usage');
    tip=null;
  }
  function gauge() {
    const model=box.querySelector('[data-selected-reasoning-effort],[data-composer-navigation-target="reasoning"]');
    const trigger=model?.parentElement?.querySelector('span[aria-label]:has(svg circle[stroke-dasharray])') ||
      box.querySelector('[aria-label^="上下文用量"],[aria-label^="Context usage" i],[data-context-usage]');
    if (meter!==trigger) {
      meter?.removeAttribute('data-cp-context');
      meter=trigger;
    }
    const label=meter?.getAttribute('aria-label') || '';
    const percentage=label.match(/(\d{1,3}(?:[.,]\d+)?)\s*[%％]/);
    const usage=percentage ? Math.min(100,Number(percentage[1].replace(',','.'))) : null;
    const band=usage>=92?'high':usage>=80?'near':'normal';
    if (meter) setAttr(meter,'data-cp-context',band);
    usageBar.render(meter,model,usage,band);
    const current=usage==null ? null : (meter.getAttribute('aria-describedby')||'').split(/\s+/).filter(Boolean)
      .map(id=>doc.getElementById(id)).find(n=>n?.matches('[role="tooltip"]:not([hidden])')) || null;
    // Read expansion from the current box so dismissed or replaced triggers
    // (including keyboard-opened permissions) cannot leave the optics on hold.
    // Descriptions may persist after hover. Only expanded menus warrant
    // a sustained hold. Tooltip changes get the short transition budget.
    const open=!!box.querySelector(':is('+menuTrigger+')[aria-expanded="true"]');
    if (open!==expanded || tip!==current) {expanded=open;onPicker(open);}
    if (tip!==current) { unmarkTip(); tip=current; }
    if (!tip) return;
    setAttr(tip,'data-cp-context-panel',band);
    tip.style.setProperty('--cp-usage',usage+'%');
  }

  function mark(el,attr){
    marked.add(el);
    setAttr(el,'data-cp-'+attr,'');
  }
  function clearRail(){
    for(const el of marked) {
      for(const key of ['rail','tile','thumb','remove','remove-wrap']) el.removeAttribute('data-cp-'+key);
      el.style.removeProperty('--cp-thumb-size');
    }
    marked.clear();
  }
  function reveal(tile){
    if(!strip || !tile || strip.scrollWidth<=strip.clientWidth) return;
    const outer=strip.getBoundingClientRect(), inner=tile.getBoundingClientRect();
    const shift=inner.right>outer.right-9 ? inner.right-outer.right+10 :
      inner.left<outer.left+9 ? inner.left-outer.left-10 : 0;
    if (Math.abs(shift)>1) strip.scrollBy({left:shift,behavior:'instant'});
  }
  function rail() {
    const tray=box.querySelector(traySel);
    const nodes=tray?[...tray.querySelectorAll(tileSel)]:[];
    const markers=nodes.filter(n=>!n.parentElement?.closest(tileSel) && n.getClientRects().length);
    if (!markers.length && tray) {
      for(const img of tray.querySelectorAll('img,video')) {
        const card=img.parentElement;
        if(img.offsetWidth>=60 && card && card!==tray &&
          !card.hasAttribute('data-composer-attachments-scroll-container') &&
          card.querySelectorAll('img,video').length===1) markers.push(card);
      }
    }
    // A preview and its remove button can be siblings. Use a separate
    // containing block per card, never the row shared by multiple previews.
    const tiles=[...new Set(markers.map(n=>{
      for(let outer=n.parentElement;outer && outer!==tray && !outer.hasAttribute('data-composer-attachments-scroll-container');outer=outer.parentElement){
        if (n.querySelector(removeSel) || markers.some(m=>m!==n && outer.contains(m))) break;
        if (outer.querySelector(removeSel) && outer.offsetWidth<=n.offsetWidth+18) return outer;
      }
      return n;
    }))];
    const tail=tiles.at(-1);
    // A removal or a responsive resize can change the last visible card
    // without adding a new attachment. Preserve the user's scroll position.
    const added=tail && !marked.has(tail);
    // Width measurements must start from the host's own boxes after removal.
    clearRail();
    if(!tail) {
      if(strip) resize.unobserve(strip);
      strip=null;
      return;
    }
    let row=tail.parentElement;
    while (row!==tray && !tiles.every(el=>row.contains(el))) row=row.parentElement;
    let viewport=tray.querySelector('[data-composer-attachments-scroll-container]');
    for(let el=row;el && el!==tray;el=el.parentElement) {
      if (/^(auto|scroll)$/.test(getComputedStyle(el).overflowX)) {viewport=el;break;}
    }
    viewport ||= row;
    if(strip!==viewport) {
      if(strip) resize.unobserve(strip);
      strip=viewport;
      resize.observe(strip);
    }
    const rowStyle=getComputedStyle(row);
    const gap=parseFloat(rowStyle.columnGap)||8;
    const inset=Math.max(12,parseFloat(rowStyle.paddingInlineStart)||0,parseFloat(rowStyle.paddingInlineEnd)||0);
    const count=Math.min(6,tiles.length);
    const space=Math.min(strip.clientWidth||box.clientWidth,tray.clientWidth||box.clientWidth,box.clientWidth);
    const dim=Math.max(76,Math.floor((space-2*inset-gap*(count-1)-4)/count));
    const records=tiles.map(tile=>{
      const rect=tile.getBoundingClientRect();
      const square=rect.width>=60 && rect.width<190 && Math.abs(rect.width-rect.height)<16;
      const staticTile=getComputedStyle(tile).position==='static';
      const targets=[];
      // Only shrink square media, never a rectangular file name, chip or control.
      if (square && rect.width>dim) {
        for(let el=tile;el && el!==row;el=el.parentElement) {
          const r=el.getBoundingClientRect();
          if(Math.abs(r.width-rect.width)<6 && Math.abs(r.height-rect.height)<6) targets.push(el);
        }
      }
      const remove=tile.querySelector(removeSel) ||
        [...tile.querySelectorAll('button[aria-label],[role="button"][aria-label]')].find(n=>{
          const r=n.getBoundingClientRect();
          return r.width>0 && r.width<=32 && r.height<=32 && getComputedStyle(n).position==='absolute';
        });
      const wrapper=remove?.parentElement;
      const absolute=wrapper && wrapper!==tile && getComputedStyle(wrapper).position==='absolute' &&
        wrapper.offsetWidth<=40 && wrapper.offsetHeight<=40;
      return {tile,targets,remove,staticTile,cover:absolute?wrapper:null};
    });
    mark(strip,'rail');
    for(const {tile,targets,remove,cover,staticTile} of records) {
      mark(tile,'tile');
      if (staticTile) setAttr(tile,'data-cp-tile','relative');
      for(const node of targets) {
        mark(node,'thumb');
        node.style.setProperty('--cp-thumb-size',dim+'px');
      }
      if(remove) mark(remove,'remove');
      if(cover) mark(cover,'remove-wrap');
    }
    if (added) reveal(tail);
  }
  function update(){
    frame=0;
    if (!box?.isConnected || disposed) return;
    gauge();
    if (railDirty) {railDirty=false;rail();}
  }
  function focus(ev) {
    const tile=ev.target.closest?.('[data-cp-tile]');
    if(tile && strip?.contains(tile)) reveal(tile);
  }
  function release(){
    cancelAnimationFrame(frame);frame=0;
    usageBar.release();
    changes.disconnect();resize.disconnect();
    box?.removeEventListener('focusin',focus);
    meter?.removeAttribute('data-cp-context');
    clearRail();unmarkTip();
    box=meter=strip=null;expanded=false;
  }
  function apply(next) {
    if (box===next) {if(box)usageBar.apply(box);return;}
    release();
    if(!next) return;
    box=next;
    usageBar.apply(box);
    railDirty=true;
    changes.observe(box,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-describedby','aria-label','aria-expanded','data-visible-attachments']});
    resize.observe(box);
    box.addEventListener('focusin',focus);
    update();
  }
  return {apply,scrollHold,destroy:release};
}
