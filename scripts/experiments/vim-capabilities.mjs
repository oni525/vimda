// Run from the project root with Node and Chrome. No saved progress or user profile.
import { createServer } from 'vite';
import { spawn } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const rows = 'ab\ncd\nef';
const goal = 'Xb\nXd\nXf';
const cases = [
  ['repeat', rows, 'rXj.j.', goal],
  ['replace', 'abc', 'RXY<Esc>', 'XYc'],
  ['register', 'ab', '"ayyl"ap', 'ab\nab'],
  ['register retained', 'ab\ncd', '"ayyjdd"ap', 'ab\nab'],
  ['search regex', 'one\ntwo\nthree', '/^t.o<CR>rX', 'one\nXwo\nthree'],
  ['search class', 'a1 b3', '/[2-4]<CR>rX', 'a1 bX'],
  ['increment', 'n=19', '<C-a>', 'n=20'],
  ['decrement', 'n=19', '<C-x>', 'n=18'],
  ['sequence', '0\n0\n0', 'VGg<C-a>', '1\n2\n3'],
  ['block delete', rows, '<C-v>jjd', 'b\nd\nf'],
  ['block insert', rows, '<C-v>jjIX<Esc>', 'Xab\nXcd\nXef'],
  ['block paste', rows, '<C-v>jjd$p', 'ba\ndc\nfe'],
  ['macro move', 'a1\nb2\nc3\nd4\ne5', 'qaxpj0q4@a', '1a\n2b\n3c\n4d\n5e'],
  ['macro by hand', 'a1\nb2\nc3\nd4\ne5', 'xpj0'.repeat(4)+'xp', '1a\n2b\n3c\n4d\n5e'],
  ['macro count', rows, 'qarXjq2@a', goal],
  ['macro repeat', rows, 'qarXjq@a@@', goal],
  ['macro search', 'ax bxx cxxx', 'qafxrYq2@a', 'aY bYY cxxx'],
  ['macro insert', rows, 'qaIX<Esc>jq2@a', 'Xab\nXcd\nXef'],
  ['macro clear while recording', 'abc', 'qarXq', 'Xbc'],
  ['macro reset', 'abc', '@arY', 'Ybc'],
  ['macro overwritten', 'abc', 'qarXq"ayy@alrY', 'XYc'],
  ['macro repeat limit', 'abc', 'qarXlq1001@arY', 'XYc'],
  ['substitute', 'aa\nba', ':%s/a/x/g<CR>', 'xx\nbx'],
  ['global', 'A>ax\nB>box\nA>box\nB>ax\nA>fox', ':g/^A/s/x$/y/<CR>', 'A>ay\nB>box\nA>boy\nB>ax\nA>foy'],
  ['Vim capture', 'red:blue\nblue:red', ':%s/^\\(.*\\):.*/\\1:\\1/<CR>', 'red:red\nblue:blue'],
  ['substitute newline', '2,3,5,7', ':%s/,/\\r/g<CR>', '2\n3\n5\n7'],
  ['global delete', 'keep\n#foo\na\n#b', ':g/^#/d<CR>', 'keep\na'],
  ['inverse', 'a1\nb2\na3', ':v/^a/d<CR>', 'a1\na3'],
  ['substitute local', 'aa\naa', ':s/a/x/<CR>', 'xa\naa'],
  ['substitute cancel', 'aa', ':s/a/x/<Esc>rY', 'Ya'],
  ['substitute repeat', 'aaaaaaaaaaaa', ':%s/a/x/g<CR>', 'xxxxxxxxxxxx'],
  ['substitute unsupported', 'abc', ':set pcre<CR><Esc>rY', 'Ybc'],
  ['substitute undo', 'aa', ':%s/a/x/g<CR>urY', 'Ya'],
  ['substitute by hand', 'aaaaaaaaaaaa', 'rx'+'l.'.repeat(11), 'xxxxxxxxxxxx'],
  ['sort', 'b\na\nc', ':sort<CR>', 'a\nb\nc'],
];
const server = await createServer({
  server: {host:'127.0.0.1', port:0, strictPort:false, open:false},
  plugins: [{
    name:'audit-only', enforce:'pre',
    transform(code,id) {
      if (!id.endsWith('/LessonEditor.tsx')) return;
      return code.replace('if (event.metaKey ||', `
        if (window.relaxed && event.ctrlKey && ['a','v','x'].includes(event.key)) {
            event.preventDefault();
            event.stopPropagation();
            record('Ctrl+' + event.key, before.mode);
            Vim.handleKey(getCM(viewRef.current), '<C-' + event.key + '>', 'user');
            return;
        }
        if (event.metaKey ||`);
    },
  }],
});
await server.listen();
const profile = await mkdtemp(join(tmpdir(),'vim-audit-'));
const chrome = spawn(process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ['--headless','--no-first-run','--remote-debugging-pipe','--user-data-dir='+profile],
  {stdio:['ignore','ignore','ignore','pipe','pipe']});
let id = 0;
const pending = new Map();
let buffer = '';
chrome.stdio[4].setEncoding('utf8').on('data', data => {
  const messages = (buffer+data).split('\0');
  buffer = messages.pop();
  for (const line of messages) {
    const msg = JSON.parse(line);
    pending.get(msg.id)?.(msg);
    pending.delete(msg.id);
  }
});
function send(method, params={}, sessionId) {
  return new Promise((resolve,reject) => {
    const timer = setTimeout(()=>reject(Error(method+' timeout')),10000);
    pending.set(++id, msg => {
      clearTimeout(timer);
      if (msg.error) reject(Error(msg.error.message));
      else resolve(msg.result);
    });
    chrome.stdio[3].write(JSON.stringify({id,method,params,sessionId})+'\0');
  });
}
const wait = ms => new Promise(r=>setTimeout(r,ms));
try {
  const {targetId} = await send('Target.createTarget',{url:'about:blank'});
  const {sessionId} = await send('Target.attachToTarget',{targetId,flatten:true});
  const call = (method,params)=>send(method,params,sessionId);
  const evaluate = async expression => {
    const r=await call('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});
    if(r.exceptionDetails) throw Error(r.exceptionDetails.exception?.description || expression);
    return r.result.value;
  };
  await call('Page.navigate',{url:server.resolvedUrls.local[0]});
  for(let i=0;i<100 && !await evaluate('!!document.querySelector(".dojo-title")');i++) await wait(100);
  await evaluate(`(async()=>{
    const base='/src/features/curriculum/';
    const {LessonEditor}=await import(base+'LessonEditor.tsx');
    const {makeChallenges}=await import(base+'practice/exercise.ts');
    const {startAttempt,advance,saveCompletion}=await import(base+'engine.ts');
    const {createElement}=(await import('/node_modules/.vite/deps/react.js')).default;
    const {createRoot}=(await import('/node_modules/.vite/deps/react-dom_client.js')).default;
    const root=createRoot(document.body.appendChild(document.createElement('main')));
    let serial=0;
    window.setup=(start,goal,relaxed,touchKeys)=>{
      window.relaxed=relaxed;
      const [lesson]=makeChallenges([{id:'audit',start,goal,keys:'x'}],{});
      let attempt=startAttempt(lesson,{});
      window.events=[];
      root.render(createElement(LessonEditor,{lesson,touchKeys,key:++serial,disabled:false,onObserve:event=>{
        attempt=advance(lesson,attempt,event);
        events.push([event.text,event.mode,attempt.keystrokes,saveCompletion(lesson,attempt,{})[lesson.id]?.best]);
      }}));
    };
  })()`);
  for(const [relaxed,touch] of [[false,false],[false,true],[true,false]]) {
    console.log(relaxed?'Ctrl forwarded':touch?'touch':'current');
    for(const [name,start,route,goal] of cases) {
      const regression=/^(macro|register|search|substitute)/.test(name) || route.startsWith(':');
      if(touch && !regression) continue;
      if(relaxed && !route.includes('<C-')) continue;
      await evaluate('setup(...'+JSON.stringify([start,goal,relaxed,touch])+')');
      await wait(60);
      if(touch) await evaluate('document.querySelector(".dojo-more-keys").click()');
      const tokens=route.match(/<[^>]+>|./g);
      for(const [i,token] of tokens.entries()) {
        if(i===1 && route.startsWith(':')) {
          await wait(60);
          if(!await evaluate("events.at(-1)?.[1] === 'COMMAND'")) throw Error('Missing COMMAND mode');
        }
        if(name==='macro clear while recording' && i===4) {
          await wait(40);
          if(!await evaluate('document.querySelector(".dojo-recording")?.innerText.includes("@a") && document.querySelector(".dojo-recorded-keys")?.innerText==="r X" && !events.at(-1)[3]')) throw Error('Missing recording indicator or early completion');
        }
        if((name==='macro reset' && i===2) || (name==='macro overwritten' && i===11) || (name==='macro repeat limit' && i===12)) {
          await wait(40);
          if(!await evaluate('!!document.querySelector(".dojo-macro-notice")')) throw Error('Missing notice: '+name);
        }
        if(touch) {
          const key=token==='<Esc>'?'Esc':token==='<CR>'?'Enter':token;
          await evaluate(`(async key=>{
            const click=async button=>{button.click(); await new Promise(r=>setTimeout(r,15))};
            const find=()=>Array.from(document.querySelectorAll('[data-key]')).find(b=>b.dataset.key===key);
            if(!find()) {
              const tabs=document.querySelectorAll('.dojo-layout-options button');
              await click(tabs[/[a-zA-Z]/.test(key)?0:2]);
              if(/[A-Z]/.test(key)) await click(document.querySelector('[aria-label="Shift"]'));
            }
            if(!find() || find().disabled) throw Error('Missing key '+key);
            await click(find());
          })(${JSON.stringify(key)})`);
          continue;
        }
        const ctrl=token.startsWith('<C-');
        const key=ctrl?token[3]:({'<Esc>':'Escape','<CR>':'Enter'}[token]||token);
        const shift=/^[A-Z#@:$^()%*"]$/.test(key);
        const vk=({',':188,'#':51,'%':53,Escape:27,Enter:13,':':186,'/':191,'@':50,'$':52,'^':54,'(':57,')':48,'\\':220,'[':219,']':221,'-':189,'.':190,'*':56,'"':222}[key]||key.toUpperCase().charCodeAt(0));
        const params={key,code:/^[a-z]$/i.test(key)?"Key"+key.toUpperCase():"",windowsVirtualKeyCode:vk,modifiers:ctrl?2:shift?8:0};
        await call('Input.dispatchKeyEvent',{...params,type:ctrl?'rawKeyDown':'keyDown',text:ctrl?'':key.length===1?key:key==='Enter'?'\r':''});
        await call('Input.dispatchKeyEvent',{...params,type:'keyUp'});
        await wait(7);
      }
      await wait(60);
      const result=await evaluate('[events.at(-1),document.querySelector(".cm-content").innerText,document.querySelector(".cm-vim-panel input")?.value]');
      if(regression && await evaluate('!!document.querySelector(".dojo-recording, .dojo-recorded-keys")')) throw Error('Recording display remained after stop');
      const [last,visible] = result;
      const ok=last?.[0]===goal && visible===goal && last[3]===tokens.length;
      if(regression && !ok) process.exitCode=1;
      console.log(name,tokens.length,ok?'PASS':JSON.stringify(result));
    }
  }
  // Exercise the real first lesson without using its required lowercase i.
  await call('Emulation.setDeviceMetricsOverride',{width:375,height:655,deviceScaleFactor:1,mobile:true});
  await evaluate("localStorage.vimGolfIntroSeen='1'; localStorage.vimGolfChaptersSeen='[1]'");
  await call('Page.reload');
  await wait(800);
  await evaluate('document.querySelector("[aria-keyshortcuts=Enter]").click()');
  await wait(400);
  await evaluate(`(async()=>{
    const click=async b=>{b.click();await new Promise(r=>setTimeout(r,60))};
    await click(document.querySelector('.dojo-more-keys'));
    await click(document.querySelector('[aria-label=Shift]'));
    for(const key of ['I','a',' ','Esc']) await click([...document.querySelectorAll('[data-key]')].find(b=>b.dataset.key===key));
  })()`);
  await wait(900);
  const message=await evaluate('document.querySelector("section[aria-label=レッスン案内]").innerText');
  if(!message.includes('「やり直す」') || message.includes('Ctrl')) throw Error(message);
  await evaluate('document.querySelector(".dojo-retry").click()');
  await wait(200);
  if(!await evaluate('document.querySelector(".cm-content").innerText==="cat"')) throw Error('Retry failed');
  console.log('Mobile retry PASS');
} finally {
  chrome.kill();
  await server.close();
  await wait(300);
  await rm(profile,{recursive:true,force:true,maxRetries:3});
}
