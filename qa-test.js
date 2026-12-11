/* KeysKit QA — headless jsdom.
   Seeds: history -5..-1d wpm 32,35,34,38,41 (best 41), acc 92,93,91,94,95 (avg 93),
   streak 5, tests 5, week mins 2+3+2+4+3=14, drills 2/6, lessons 2/8, goal 45 (91%). */
const fs=require('fs');
const {JSDOM,VirtualConsole}=require('/home/hatch/workspace/goals/ship-one-helpful-web-app-every-day/hidden_files/qa-modules/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const errors=[];const vc=new VirtualConsole();
vc.on('jsdomError',e=>{const m=e.detail&&e.detail.stack?e.detail.stack.split('\n')[0]:e.message;if(/Could not load|getContext|Not implemented|scrollIntoView/.test(m))return;errors.push(m)});
vc.on('error',e=>errors.push(e&&e.message));
let pass=0,fail=0;const fails=[];
function ok(c,name){if(c)pass++;else{fail++;fails.push(name)}}
const dom=new JSDOM(html,{url:'https://abhiramunni.github.io/keyskit/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc});
const w=dom.window,d=w.document;
const $=s=>d.querySelector(s),$$=s=>Array.from(d.querySelectorAll(s));
function click(el){el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}))}
function passageText(){return $$('#passage .ch').map(s=>s.textContent==='\u00a0'?' ':s.textContent).join('')}
function type(str){const inp=$('#typeInput');inp.value=str;inp.dispatchEvent(new w.Event('input',{bubbles:true}))}
setTimeout(()=>{
 try{
  // seeds / stats
  const stats=$$('#statStrip .stat b').map(e=>e.textContent);
  ok(stats[0]==='41','best 41 got '+stats[0]);
  ok(stats[1]==='93%','avg acc 93 got '+stats[1]);
  ok(stats[2]==='5','tests 5 got '+stats[2]);
  ok(stats[3]==='5 days','streak 5 got '+stats[3]);
  ok($('#weekSummary').textContent.indexOf('14 minutes')===0,'week 14 mins: '+$('#weekSummary').textContent);
  ok($$('#histList .hist-row').length===5,'history rows 5');
  ok($('#goalPct').textContent==='91%','goal 91% got '+$('#goalPct').textContent);
  ok($('#goalVal').textContent==='45','goal 45');
  ok($$('#ladderList .rung').length===6,'ladder 6 rungs');
  ok($$('#ladderList .rung.you').length===1,'one you rung');
  ok($('#ladderList .rung.you').textContent.indexOf('35 WPM')===0,'you at 35 rung');
  ok($$('#drillGrid .card').length===6,'6 drills');
  ok($$('#drillGrid .done-pill').filter(e=>e.textContent==='Done').length===2,'drills done 2');
  ok($$('#lessonList .lesson').length===8,'8 lessons');
  ok($('#lessonSummary').textContent.indexOf('2 of 8')===0,'lessons 2/8');
  ok($$('#guideGrid .card').length===6,'6 guides');
  // passage + keyboard
  const p0=passageText();
  ok(p0.length>80,'passage loaded len '+p0.length);
  ok($('#mTime').textContent==='30','timer 30');
  ok($('#mAcc').textContent==='100%','acc starts 100');
  ok($$('#kbRows .key').length===41,'keyboard 41 keys got '+$$('#kbRows .key').length);
  ok($$('#kbRows .key.next').length===1,'one next key');
  ok($$('#kbRows .key.err2').length>=1,'rusty keys shown (b=4)');
  // type 10 correct chars
  type(p0.slice(0,10));
  ok($$('#passage .ch.ok').length===10,'10 ok chars got '+$$('#passage .ch.ok').length);
  ok($('#mAcc').textContent==='100%','acc still 100');
  ok($('#fingerHint').textContent.indexOf('Next:')===0,'finger hint updates');
  // type one wrong char
  const wrong=p0[10]==='x'?'z':'x';
  type(p0.slice(0,10)+wrong);
  ok($$('#passage .ch.bad').length===1,'1 bad char');
  ok($('#mAcc').textContent==='91%','acc 10/11=91 got '+$('#mAcc').textContent);
  // backspace removes it
  type(p0.slice(0,10));
  ok($$('#passage .ch.bad').length===0,'backspace clears bad');
  // restart clears
  click($('#restartBtn'));
  ok($$('#passage .ch.ok').length===0,'restart clears typing');
  ok($('#typeInput').value==='','restart clears input');
  // mode + category chips
  click($$('.mode-chip')[1]);
  ok($('#mTime').textContent==='60','60s mode');
  click($$('.cat-chip')[1]);
  const pWork=passageText();
  ok(pWork!==p0,'work passage differs');
  click($('#newBtn'));
  ok(passageText()!==pWork,'new passage changes');
  // finish a full passage -> result + history grows
  click($$('.mode-chip')[2]);
  const pFull=passageText();
  type(pFull);
  ok($('#resultCard').classList.contains('show'),'result card shows');
  ok($('#resultCard').textContent.indexOf('100% accurate')>-1,'result 100% acc');
  ok($$('#histList .hist-row').length===6,'history now 6 rows');
  const stats2=$$('#statStrip .stat b').map(e=>e.textContent);
  ok(stats2[2]==='6','tests now 6');
  ok(stats2[3]==='6 days','streak now 6 got '+stats2[3]);
  // drill flow: load bottom-row drill, finish it, ticks done
  const drillBtn=$$('.drill-btn').filter(b=>b.getAttribute('data-drill')==='bottom')[0];
  click(drillBtn);
  const pDrill=passageText();
  ok(pDrill.indexOf('zxcv')===0,'drill passage loaded');
  type(pDrill);
  ok($$('#drillGrid .done-pill').filter(e=>e.textContent==='Done').length===3,'drill done now 3');
  ok($$('#histList .hist-row').length===6,'drill does not add history');
  // lesson tick
  const cb=$$('.lesson-check')[2];cb.checked=true;cb.dispatchEvent(new w.Event('change',{bubbles:true}));
  ok($('#lessonSummary').textContent.indexOf('3 of 8')===0,'lessons 3/8 after tick');
  // goal slider
  const gr=$('#goalRange');gr.value='60';gr.dispatchEvent(new w.Event('input',{bubbles:true}));
  ok($('#goalVal').textContent==='60','goal 60');
  // coach + intro present
  ok(!!$('#intro'),'intro exists');
  ok(!!$('#coach'),'coach exists');
  // samples removal keeps today only
  click($('#samplesBtn'));
  ok($$('#histList .hist-row').length===1,'samples removed keeps today');
  click($('#samplesBtn'));
  ok($('#toast').textContent.indexOf('already')>-1,'samples second tap toast');
  // erase two-tap
  click($('#eraseBtn'));
  ok($('#eraseBtn').textContent.indexOf('Tap again')===0,'erase arms');
  click($('#eraseBtn'));
  ok($$('#histList .hist-row').length===0,'erased history empty');
  ok($$('#drillGrid .done-pill').filter(e=>e.textContent==='Done').length===0,'erased drills reset');
  // static checks
  ok(!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(html),'no pictographic emoji');
  ok(html.indexOf('keyskit-hero.webp')>-1&&html.indexOf('keyskit-flatlay.webp')>-1,'both photos referenced');
  ok(errors.length===0,'zero uncaught errors: '+errors.join(' | '));
 }catch(e){fail++;fails.push('EXCEPTION '+e.stack.split('\n')[0]);}
 console.log('QA: '+pass+' passed, '+fail+' failed');
 fails.forEach(f=>console.log(' FAIL: '+f));
 process.exit(fail?1:0);
},600);
