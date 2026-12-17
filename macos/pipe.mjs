// Codex Prism for macOS · 2026-12-17 · GPL-3.0-only
import {spawn} from 'node:child_process'
import {randomUUID} from 'node:crypto'
import {createHost,HOST_BINDING_NAME,WINDOW_STATUS} from './src/daemon/mac-host.mjs'
import {isEligibleCodexTarget} from './src/cdp/target-filter.mjs'

export function launch(home, profile, report) {
  const pages=new Map(), pending=new Map(), host=createHost(home,pages)
  const world='prism-'+randomUUID()
  const args=['--remote-debugging-pipe'],env={...process.env}
  if(profile){
    args.push('--user-data-dir='+profile)
    env.CODEX_HOME=home
    env.CODEX_ELECTRON_USER_DATA_PATH=profile
  }
  const child=spawn('/Applications/ChatGPT.app/Contents/MacOS/ChatGPT',args,
    {env,stdio:['ignore','ignore','ignore','pipe','pipe']})
  const [, , ,tx,rx]=child.stdio
  let seq=0,buf='',busy=false,finished=false
  function request(method,params={},sessionId,ms=8000){
    return new Promise((resolve,reject)=>{
      if(finished||tx.destroyed)return reject(Error('Disconnected'))
      const id=++seq
      const timer=setTimeout(()=>{pending.delete(id);reject(Error(method+' timed out'))},ms)
      pending.set(id,d=>{
        clearTimeout(timer)
        if(d.error)reject(Error(method+': '+d.error.message))
        else resolve(d.result)
      })
      tx.write(JSON.stringify({id,method,params,sessionId})+'\0')
    })
  }
  function receive(d){
    if(d.id){
      pending.get(d.id)?.(d);pending.delete(d.id)
    }else if(d.method==='Runtime.bindingCalled' && d.params.name===HOST_BINDING_NAME){
      const e=pages.get(d.sessionId)
      if(e && e.ctx===d.params.executionContextId){
        try{host.handleBindingPayload(e,d.params.payload)}catch{report('config-error')}
      }
    }else if(d.method==='Target.detachedFromTarget'){
      const e=pages.get(d.params.sessionId)
      if(e){e.session.closed=true;pages.delete(d.params.sessionId)}
    }
  }
  rx.setEncoding('utf8').on('data',chunk=>{
    const parts=(buf+chunk).split('\0');buf=parts.pop()
    for(const line of parts)if(line)receive(JSON.parse(line))
  })
  async function sync(targetId){
    let e=[...pages.values()].find(v=>v.targetId===targetId)
    if(!e){
      const {sessionId:id}=await request('Target.attachToTarget',{targetId,flatten:true})
      const send=(method,params,ms)=>request(method,params,id,ms)
      e={targetId,id,send,session:{async evaluate(expression,{awaitPromise=false,timeoutMs}={}){
        if(!e.ctx||e.session.closed)throw Error('No Prism world')
        const r=await send('Runtime.evaluate',{expression,contextId:e.ctx,returnByValue:true,awaitPromise},timeoutMs)
        if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description?.split('\n')[0]||'Renderer error')
        return r.result.value
      }}}
      pages.set(id,e)
      await send('Runtime.enable')
      await send('Runtime.addBinding',{name:HOST_BINDING_NAME,executionContextName:world})
    }
    if(!e.ctx){
      const {frameTree}=await e.send('Page.getFrameTree')
      e.ctx=(await e.send('Page.createIsolatedWorld',{frameId:frameTree.frame.id,worldName:world})).executionContextId
    }
    const state=await e.session.evaluate(WINDOW_STATUS)
    if(state==='skip'||state==='pending')return
    if(!state || state!==e.bundleVersion){
      e.ready=true
      await host.mount(e)
      report('ready',e)
    }
  }
  async function poll(){
    if(busy||finished)return
    busy=true
    try{
      const {targetInfos}=await request('Target.getTargets')
      const ids=targetInfos.filter(t=>isEligibleCodexTarget({...t,webSocketDebuggerUrl:'pipe'})).map(t=>t.targetId)
      for(const e of pages.values())if(!ids.includes(e.targetId)){
        e.session.closed=true;pages.delete(e.id)
        await request('Target.detachFromTarget',{sessionId:e.id}).catch(()=>{})
      }
      for(const id of ids){
        try{await sync(id)}catch(err){
          const e=[...pages.values()].find(v=>v.targetId===id)
          if(e){e.ctx=null;e.ready=false}
          report('retry',err)
        }
      }
    }catch(err){report('pipe-error',err)}
    finally{busy=false}
  }
  const timer=setInterval(poll,2200)
  function stop(){
    if(finished)return
    finished=true;clearInterval(timer)
    for(const done of pending.values())done({error:{message:'Disconnected'}})
    pending.clear()
  }
  tx.on('error',stop);rx.on('error',stop);rx.on('end',stop)
  child.on('error',stop);child.on('exit',stop)
  poll()
  return child
}
