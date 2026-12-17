// Codex Prism macOS · GPL-3.0-only · 2026-12-17
import os from 'node:os'
import fs from 'node:fs'
import {spawnSync} from 'node:child_process'
import {setTimeout as sleep} from 'node:timers/promises'
import {launch} from './pipe.mjs'
const selfTest=process.argv.includes('--self-test')
function alert(message){
  if(selfTest){console.error(message);return}
  spawnSync('/usr/bin/osascript',['-e','display alert "Codex Prism" message '+JSON.stringify(message)+' buttons {"好"} default button 1'])
}
function running(){
  try{
    const lock=fs.readlinkSync(os.homedir()+'/Library/Application Support/Codex/SingletonLock')
    const pid=Number(lock.split('-').pop())
    if(Number.isSafeInteger(pid)&&pid>1){process.kill(pid,0);return true}
  }catch{}
  return spawnSync('/usr/bin/pgrep',['-u',String(process.getuid()),'-x','ChatGPT']).status===0
}
if(!fs.existsSync('/Applications/ChatGPT.app/Contents/MacOS/ChatGPT')){
  alert('未在「应用程序」中找到 ChatGPT.app。');process.exit(1)
}
if(!selfTest&&running()){
  const choice=spawnSync('/usr/bin/osascript',['-e','display dialog "ChatGPT 正在运行。选择「等待退出」后，请回到 ChatGPT，保存工作并按 ⌘Q 完全退出。Prism 会在 3 分钟内等待并重新打开客户端。" with title "Codex Prism" buttons {"取消","等待退出"} default button 2 cancel button 1'])
  if(choice.status!==0)process.exit(0)
  const until=Date.now()+180000
  while(running()&&Date.now()<until)await sleep(1200)
  if(running()){alert('等待超时。退出 ChatGPT 后请重新打开 Codex Prism。');process.exit(0)}
  await sleep(700)
}
const tmp=selfTest?fs.mkdtempSync(fs.realpathSync(os.tmpdir())+'/prism-test-'):null
const home=tmp?tmp+'/home':os.homedir()
if(tmp)fs.mkdirSync(home)
let mounted=false,child,timer
try{
  child=launch(home,tmp?tmp+'/profile':null,async(stage,entry)=>{
    if(selfTest)console.log(stage)
    if(stage!=='ready'||mounted)return
    mounted=true
    if(!selfTest){clearTimeout(timer);return}
    try{
      await sleep(800)
      const result=await entry.session.evaluate(`(()=>{
        window.dispatchEvent(new KeyboardEvent('keydown',{altKey:true,shiftKey:true,code:'KeyP'}))
        const h=document.getElementById('codex-prism-dock-host')
        return h.dataset.dockOpen==='1' && h.shadowRoot.querySelectorAll('nav button').length===5
      })()`)
      console.log(result?'PASS: Prism Dock + 5 tabs':'FAIL: Prism Dock')
      if(!result)process.exitCode=1
    }catch{console.error('FAIL: test');process.exitCode=1}
    finally{child.kill()}
  })
  timer=setTimeout(()=>{
    if(selfTest)child.kill()
    if(!mounted)alert('暂时未检测到 Prism 面板。请检查 ChatGPT 是否已启动，或使用原入口。')
  },35000)
  child.once('exit',()=>{
    clearTimeout(timer)
    if(!mounted){process.exitCode=1;alert('启动未完成。请完全退出 ChatGPT 后重试。')}
  })
  child.once('error',()=>{clearTimeout(timer);alert('无法启动 ChatGPT。')})
}catch{alert('无法启动 Prism。请检查个人目录下 .codex-prism 的读写权限。');process.exitCode=1}
