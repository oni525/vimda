// Run from the project root with Node and Chrome. No saved progress or user profile.
import { createServer } from 'vite';
import { spawn } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const rows = 'ab\ncd\nef';
const goal = 'Xb\nXd\nXf';
const cases = [
  ['normal enter', 'cat\n  dog', '<CR>rX', 'cat\n  Xog'],
  ['insert enter', 'cat', 'li<CR><Esc>', 'c\nat'],
  ['search enter', 'cat dog', '/dog<CR>rX', 'cat Xog'],
  ['command enter', 'cat dog', ':s/dog/fox/<CR>', 'cat fox'],
  ['repeat', rows, 'rXj.j.', goal],
  ['replace', 'abc', 'RXY<Esc>', 'XYc'],
  ['register', 'ab', '"ayyl"ap', 'ab\nab'],
  ['register retained', 'ab\ncd', '"ayyjdd"ap', 'ab\nab'],
  ['search regex', 'one\ntwo\nthree', '/^t.o<CR>rX', 'one\nXwo\nthree'],
  ['search class', 'a1 b3', '/[2-4]<CR>rX', 'a1 bX'],
  ['increment', 'n=19', '<C-a>', 'n=20'],
  ['decrement', 'n=19', '<C-x>', 'n=18'],
  ['sequence', '0\n0\n0', 'VGg<C-a>', '1\n2\n3'],
  ['sequence down', '9\n9\n9', 'VGg<C-x>', '8\n7\n6'],
  ['visual increment', '1\n2\n3', 'VG<C-a>', '2\n3\n4'],
  ['block sequence', '1 0\n2 0\n3 0', '2l<C-v>jjg<C-a>', '1 1\n2 2\n3 3'],
  ['increment repeat', '1 2', '<C-a>w.', '2 3'],
  ['count increment', 'n=19', '3<C-a>', 'n=22'],
  ['redo', 'abc', 'rYu<C-r>lrX', 'YXc'],
  ['block insert then edit', rows, '<C-v>jjIX<Esc>rY', 'Yab\nXcd\nXef'],
  ['block yank', rows, '<C-v>jjy$p', 'aba\ncdc\nefe'],
  ['sequence skip', '09\nskip\n-1', 'VGg<C-a>', '10\nskip\n1'],
  ['padded number', '09', '<C-a>', '10'],
  ['sequence undo', '0\n0', 'VGg<C-a>urY', 'Y\n0'],
  ['block append', rows, '<C-v>jjAX<Esc>', 'aXb\ncXd\neXf'],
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
if (process.env.ADVANCED) {
  const { advancedLessons } = await import('../../src/features/curriculum/advanced.ts');
  const { basics } = await import('./advanced-baselines.mjs');
  cases.length = 0;
  for(const lesson of advancedLessons) cases.push([lesson.id, lesson.initialState.text,
    (process.env.BASIC ? basics[lesson.id.slice(9)] : lesson.referenceSolutions[0]).replaceAll('<Enter>', '<CR>'), lesson.checkpoints[0].text]);
}
if (process.env.SHORT) {
  const { allLessons } = await import('../../src/features/curriculum/lessons.ts');
  const { shorterRoutes } = await import('../../src/features/curriculum/shortest.ts');
  cases.length=0;
  for(const lesson of allLessons) {
    const route=shorterRoutes[lesson.id];
    if(route && lesson.initialState.cursor===0 && lesson.checkpoints.at(-1).text!==undefined)
      cases.push([lesson.id,lesson.initialState.text,route.steps.join('').replaceAll('<Enter>', '<CR>'),lesson.checkpoints.at(-1).text]);
  }
}
if (process.env.FINALE) cases.length = 0;
const server = await createServer({
  server: {host:'127.0.0.1', port:0, strictPort:false, open:false},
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
  async function press(token) {
    const ctrl=token.startsWith('<C-');
    const key=ctrl?token[3]:({'<Esc>':'Escape','<CR>':'Enter'}[token]||token);
    const shift=/^[A-Z+?!_<>|#@:$^()%*"]$/.test(key);
    const vk={'+':187,'?':191,'!':49,'_':189,'<':188,'>':190,'|':220,';':186,',':188,'#':51,'%':53,Escape:27,Enter:13,':':186,'/':191,'@':50,'$':52,'^':54,'(':57,')':48,'\\':220,'[':219,']':221,'-':189,'.':190,'*':56,'"':222}[key]||key.toUpperCase().charCodeAt(0);
    const params={key,code:/^[a-z]$/i.test(key)?"Key"+key.toUpperCase():"",windowsVirtualKeyCode:vk,modifiers:ctrl?2:shift?8:0};
    await call('Input.dispatchKeyEvent',{...params,type:ctrl?'rawKeyDown':'keyDown',text:ctrl?'':key.length===1?key:key==='Enter'?'\r':''});
    await call('Input.dispatchKeyEvent',{...params,type:'keyUp'});
    await wait(20);
  }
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
    window.setup=(start,goal,touchKeys)=>{
      const [lesson]=makeChallenges([{id:'audit',start,goal,keys:'x'}],{});
      let attempt=startAttempt(lesson,{});
      window.events=[];
      root.render(createElement(LessonEditor,{lesson,touchKeys,key:++serial,disabled:false,onObserve:event=>{
        attempt=advance(lesson,attempt,event);
        window.usage=attempt.usage;
        events.push([event.text,event.mode,attempt.keystrokes,saveCompletion(lesson,attempt,{})[lesson.id]?.best]);
      }}));
    };
  })()`);
  for(const touch of [false,true]) {
    console.log(touch?'touch':'current');
    for(const [name,start,route,goal] of cases) {
      if(process.env.ONLY && !process.env.ONLY.split(",").some(filter=>name.includes(filter))) continue;
      if(process.env.CTRL_ONLY && !route.includes('<C-')) continue;
      await evaluate('setup(...'+JSON.stringify([start,goal,touch])+')');
      await wait(60);
      if(touch) await evaluate('document.querySelector(".dojo-more-keys").click()');
      const tokens=route.match(/<(?:CR|Esc|C-.)>|./g);
      for(const [i,token] of tokens.entries()) {
        if(i===1 && route.startsWith('<C-v>')) {
          await wait(30);
          if(!await evaluate("events.at(-1)?.[1] === 'VISUAL BLOCK'")) throw Error('Missing VISUAL BLOCK mode');
        }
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
          const modifier=token.startsWith('<C-');
          const key=modifier?token[3]:token==='<Esc>'?'Esc':token==='<CR>'?'Enter':token;
          await evaluate(`(async key=>{
            const click=async button=>{button.click(); await new Promise(r=>setTimeout(r,15))};
            if(${modifier}) await click(document.querySelector('[data-key=Ctrl]'));
            const find=()=>Array.from(document.querySelectorAll('[data-key]')).find(b=>b.dataset.key===key);
            if(!find()) {
              const tabs=document.querySelectorAll('.dojo-layout-options button');
              await click(tabs[/[a-zA-Z]/.test(key)?0:2]);
              if(/[A-Z]/.test(key)) await click(document.querySelector('[aria-label="Shift"]'));
            }
            if(!find() || find().disabled) throw Error('Missing key '+key);
            await click(find());
            if(${modifier} && document.querySelector('[data-key=Ctrl]').ariaPressed !== 'false') throw Error('Ctrl remained active');
          })(${JSON.stringify(key)})`);
          continue;
        }
        await press(token);
      }
      await wait(60);
      const result=await evaluate('[events.at(-1),document.querySelector(".cm-content").innerText,document.querySelector(".cm-vim-panel input")?.value]');
      if(await evaluate('!!document.querySelector(".dojo-recording, .dojo-recorded-keys")')) throw Error('Recording display remained after stop');
      const [last,visible] = result;
      if(process.env.ADVANCED && !process.env.BASIC) {
        const usage=await evaluate('window.usage');
        const required={
          store:['"0'],pair:['"a'],record:['qa','@a'],again:['@@'],column:['Ctrl+v'],plus:['Ctrl+a'],
          minus:['Ctrl+x'],sequence:['gCtrl+a'],start:['search'],once:[':%s'],all:[':s'],global:[':g'],inverse:[':v'],
        }[name.slice(9)] ?? [];
        if(required.some(key=>!usage?.[key]) || (name==='advanced.store' && usage?.['0']) ||
          (name==='advanced.pair' && (usage?.a || usage?.b))) throw Error('Incorrect usage for '+name);
      }
      const ok=last?.[0]===goal && visible===goal && last[3]===tokens.length;
      if(!ok) process.exitCode=1;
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
  await evaluate(`(async()=>{
    const {lessons}=await import('/src/features/curriculum/lessons.ts');
    const records=Object.fromEntries(lessons.slice(0,61).map(l=>[l.id,{revision:l.revision,completed:true,hintsUsed:false}]));
    localStorage.setItem('vimGolfCurriculum.v2',JSON.stringify({schema:1,records}));
    localStorage.vimGolfPosition=JSON.stringify({course:'tutorial', bookmarks:{tutorial:'vim.edit-settings'}});
    localStorage.vimGolfChaptersSeen='[1,11]';
  })()`);
  await call('Page.reload');
  await wait(800);
  await evaluate('document.querySelector("[aria-keyshortcuts=Enter]").click()');
  await wait(400);
  await evaluate('document.querySelector(".cm-content")?.focus()');
  for(const token of [...'f"lci"new','<Esc>',...'j$r2']) await press(token);
  await wait(500);
  if(!await evaluate('!!document.querySelector(".dojo-finish[open] .dojo-button-primary")')) throw Error(await evaluate('document.body.innerText.slice(0,350)'));
  await evaluate('document.querySelector(".dojo-finish .dojo-button-primary").click()');
  await wait(100);
  await evaluate('document.querySelector(".finish-choices button:last-child").click()');
  await wait(300);
  if(!await evaluate('!document.querySelector(".dojo-finish") && document.body.innerText.includes("A01")')) throw Error(await evaluate('document.body.innerText.slice(0,350)'));
  if(!await evaluate('document.querySelector(".technique-intro[open] h2")?.innerText==="レジスタとは？"')) throw Error('Missing automatic introduction');
  await evaluate('document.querySelector(".technique-intro header button").click()');
  await wait(100);
  console.log('Tutorial finish to advanced PASS');
  await evaluate('document.querySelector(".dojo-stage-open").click()');
  await wait(200);
  await evaluate(`(async()=>{
    const click=async button=>{button.click();await new Promise(r=>setTimeout(r,50))};
    const topics=document.querySelectorAll('.dojo-stage-overlay[open] details');
    if(topics.length!==7) throw Error('Missing topics');
    for(const topic of topics) {
      if(!topic.open) await click(topic.querySelector('summary'));
      await click(topic.querySelector('button[aria-haspopup=dialog]'));
      const intro=document.querySelector('.technique-intro[open]');
      if(!intro || intro.scrollWidth>intro.clientWidth || intro.querySelectorAll('pre').length!==2) throw Error('Invalid preview');
      await click(intro.querySelector('header button'));
    }
    await click(topics[1].querySelector('li button'));
    for(let i=0;i<3;i++) await click(document.querySelector('.technique-intro[open] .dojo-button-primary'));
  })()`);
  await wait(250);
  if(!await evaluate('!document.querySelector("dialog[open]") && document.body.innerText.includes("A05")')) throw Error('Preview did not start A05');
  console.log('Seven advanced previews PASS');
  await evaluate('document.querySelector(".dojo-stage-open").click()');
  await wait(150);
  await evaluate('document.querySelectorAll(".dojo-stage-overlay details")[1].querySelector("li:last-child button").click()');
  await wait(250);
  await evaluate('document.querySelector(".cm-content").focus()');
  for(const token of 'qaf<r>q5@a') await press(token);
  await wait(500);
  await evaluate('document.querySelector(".dojo-workspace [aria-keyshortcuts=Enter]").click()');
  await wait(250);
  if(!await evaluate('document.querySelector(".technique-intro[open] h2")?.innerText==="矩形選択とは？"')) throw Error('Skipped intro on Next');
  await evaluate('document.querySelector(".technique-intro header button").click()');
  await wait(150);
  console.log('A09 to A10 introduction PASS');
  await evaluate(`(async()=>{
    const click=async button=>{button.click();await new Promise(r=>setTimeout(r,100))};
    await click(document.querySelector('[aria-label="設定を開く"]'));
    await click(document.querySelector('[aria-labelledby="settings-title"] [aria-haspopup=dialog]'));
    if(!document.querySelector('.dojo-record[open]')) throw Error('No record');
    await click(document.querySelector('.dojo-record header button'));
    await click(document.querySelector('.dojo-stage-open'));
    const levels=document.querySelectorAll('.dojo-level-selector button');
    const fold=document.querySelector('.dojo-stage-overlay .dojo-navigation-fold');
    fold.scrollTop=0;
    const heading=fold.querySelector('#tutorial-levels');
    if(heading.innerText!=='チュートリアル' || levels.length!==3 || fold.scrollWidth>fold.clientWidth ||
        fold.querySelector('details').getBoundingClientRect().top >= fold.getBoundingClientRect().bottom) throw Error('Mobile course layout');
    for(const [i,count] of [[1,6],[0,5]]) {
      await click(levels[i]);
      if(document.querySelectorAll('.dojo-stage-overlay details').length!==count) throw Error('Wrong level '+i);
    }
  })()`);
  console.log('Settings and levels PASS');
  await evaluate('document.querySelector(".dojo-stage-overlay .dojo-navigation-toggle").click()');
  await wait(150);
  for(const width of [320,375,1280]) {
    await call('Emulation.setDeviceMetricsOverride',{width,height:width<600?655:800,deviceScaleFactor:1,mobile:width<600});
    await wait(200);
    await evaluate(`(async()=>{
      const click=async button=>{button.click();await new Promise(r=>setTimeout(r,80))};
      await click(document.querySelector('[aria-label="設定を開く"]'));
      await click(document.querySelector('[aria-labelledby="settings-title"] [aria-haspopup=dialog]'));
      const box=document.querySelector('.dojo-record[open]');
      const tabs=box.querySelectorAll('.dojo-layout-options button');
      for(const i of [0,1,3,2]) {
        await click(tabs[i]);
        if(box.scrollWidth>box.clientWidth) throw Error('Overflow in '+tabs[i].textContent);
        if(i===3) {
          const grid=box.querySelector('.dojo-week');
          if(getComputedStyle(grid).gridTemplateColumns.split(' ').length!==7) throw Error('Calendar grid');
          for(const day of grid.querySelectorAll('button')) {
            const col=Math.round((day.offsetLeft-grid.offsetLeft)/(grid.clientWidth/7));
            if('月火水木金土日'[col]!==day.querySelector('small').innerText) throw Error('Calendar alignment');
          }
        }
      }
      const row=[...box.querySelectorAll('button.record-command')].find(b=>b.querySelector('kbd').textContent==='@{英字}');
      if(!row || !row.innerText.includes('1 回')) throw Error('Macro count '+row?.innerText);
      if(${width}===1280) {
        await click(row);
        if(!document.body.innerText.includes('A05')) throw Error('Wrong lesson');
      } else await click(box.querySelector('header button'));
    })()`);
    await evaluate(`(async()=>{
      const click=async button=>{button.click();await new Promise(r=>setTimeout(r,80))};
      await click(document.querySelector('.dojo-book'));
      const dialog=document.querySelector('.dojo-dictionary[open]');
      const tabs=dialog.querySelectorAll('.dojo-layout-options button');
      for(const tab of tabs) {
        await click(tab);
        if(dialog.scrollWidth>dialog.clientWidth || !dialog.querySelector('kbd')) throw Error('Dictionary layout');
      }
      const input=dialog.querySelector('input');
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,'マクロ');
      input.dispatchEvent(new Event('input',{bubbles:true}));
      await new Promise(r=>setTimeout(r,100));
      if(!dialog.innerText.includes('@@')) throw Error('Dictionary search');
      await click(dialog.querySelector('header button'));
    })()`);
    console.log('Record and dictionary layout',width,'PASS');
  }
  // A18 has a 17-key search solution. A single substitution does it in nine.
  for(const first of [true,false]) {
    await call('Emulation.setDeviceMetricsOverride',first ?
      {width:375,height:655,deviceScaleFactor:1,mobile:true} : {width:1280,height:800,deviceScaleFactor:1,mobile:false});
    await evaluate("localStorage.vimGolfPosition=JSON.stringify({course:'advanced',bookmarks:{advanced:'advanced.start'}})");
    await call('Page.reload');
    await wait(800);
    await evaluate('document.querySelector("[aria-keyshortcuts=Enter]").click()');
    await wait(400);
    await evaluate('document.querySelector(".technique-intro header button")?.click()');
    await wait(150);
    await evaluate('document.querySelector(".cm-content").focus()');
    for(const token of first ? [...':%s/^#//','<CR>'] : [...'/^#','<CR>',...'xn.n.n.n.n.n.']) {
      await press(token);
      if(token===':' || token==='/') await wait(60);
    }
    await wait(450);
    const result=await evaluate(`(()=>{
      const guide=document.querySelector('.dojo-guide-bubble');
      const score=document.querySelector('.dojo-clear-score');
      const gain=guide.querySelector('.dojo-record-gain')?.textContent;
      const overflow=guide.scrollWidth>guide.clientWidth;
      score?.querySelector('.dojo-compare').click();
      const box=document.querySelector('.dojo-comparison-dialog[open]');
      const rows=[...(box?.querySelectorAll('.dojo-key-sequence')??[])].map(section=>
        [section.querySelector('h3').innerText,[...section.querySelectorAll('kbd')].map(k=>k.textContent).join('')]);
      box?.querySelector('.dojo-shortest summary').click();
      const shortest=[...box.querySelectorAll('.dojo-shortest kbd')].map(k=>k.textContent).join('');
      return {gain,rows,shortest,overflow,score:score?.dataset.record, text:guide.innerText.slice(0,100)};
    })()`);
    const best=result.rows.find(([label])=>label.includes('自己ベスト'));
    const reference=result.rows.at(-1);
    if(result.overflow || !!result.score!==first || !!result.gain!==first || result.rows.length!==(first?2:3) ||
        !result.rows[0][0].startsWith('今回の打鍵') || best?.[1]!==':%s/^#//Enter' ||
        result.rows[0][0].includes('自己ベスト')!==first ||
        !reference[0].startsWith('参考解答') || reference[1]!==result.shortest ||
        result.rows[0][1]!== (first ? best[1] : result.shortest)) throw Error(JSON.stringify(result));
    console.log(first?'Published score celebration PASS':'Best keys after reload PASS');
  }
} finally {
  chrome.kill();
  await server.close();
  await wait(300);
  await rm(profile,{recursive:true,force:true,maxRetries:3});
}
