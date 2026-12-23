import {chromium} from 'playwright-core';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import {colors,cards,lessons} from './src/spanish.js';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM || '/usr/bin/chromium',args:['--no-sandbox']});
const errors=[];
try {
  const page=await browser.newPage({offline:true,viewport:{width:1366,height:768},hasTouch:true});
  page.on('pageerror',err=>errors.push(err.message));
  page.on('request',req=>{if(/^https?:/.test(req.url())) errors.push(req.url())});
  await page.goto(pathToFileURL('Monkey Time.html').href);
  await page.waitForFunction(()=>document.querySelector('canvas').width===innerWidth);
  const click=id=>page.locator('#'+id).click();
  const attr=id=>page.locator('#'+id).getAttribute('aria-pressed');
  await click('sound');assert.equal(await attr('sound'),'false');
  await click('sound');assert.equal(await attr('sound'),'true');
  await click('pause');assert.equal(await attr('pause'),'true');
  const capture=()=>page.locator('#stage').screenshot();
  const first=await capture();
  assert(first.equals(await capture()));
  await click('pause');assert.equal(await attr('pause'),'false');
  for(const name of ['swing','bounce','dance','peek','spin','magic','magic','magic']){
    await click(name);
    await page.waitForTimeout(220);
    assert.equal(await page.locator('.playing').getAttribute('id'),name);
    assert(!(await capture()).equals(first));
  }
  await click('full');
  await page.waitForFunction(()=>!!document.fullscreenElement);
  await click('full');
  await page.waitForFunction(()=>!document.fullscreenElement);
  await page.mouse.move(683,300);await page.mouse.down();
  await page.mouse.move(898,300,{steps:10});await page.mouse.up();
  assert.equal(await page.locator('.playing').count(),0);
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.locator('#topics img').evaluateAll(images=>Promise.all(images.map(img=>img.decode())));
  for(const [width,height] of [[390,844],[844,390],[768,1024],[944,1024],[320,568],[1280,720]]){
    await page.setViewportSize({width,height});
    await page.waitForFunction(()=>document.querySelector('canvas').width===innerWidth);
    for(const button of await page.locator('button:visible').all()){
      const {x,y,width:w,height:h}=await button.boundingBox();
      assert(x>=0&&y>=0&&x+w<=width&&y+h<=height);
    }
    await page.locator('#dance').tap();
    assert.equal(await page.locator('.playing').getAttribute('id'),'dance');
    await page.locator('#mode').tap();
    await click('auto');
    if(width===390){
      // Swipe across the buttons without selecting one or moving the card controls.
      const strip=page.locator('#topics');
      const nav=page.locator('#navigation');
      const fixed=await nav.boundingBox();
      const box=await strip.boundingBox();
      const session=await page.context().newCDPSession(page);
      const touch=(type,fraction)=>session.send('Input.dispatchTouchEvent',{
        type,touchPoints:fraction?[{x:box.x+box.width*fraction,y:box.y+box.height/2}]:[]
      });
      await touch('touchStart',.85);
      for(const x of [.7,.55,.4,.25,.1])await touch('touchMove',x);
      await touch('touchEnd');
      await session.detach();
      await page.waitForFunction(()=>document.getElementById('topics').scrollLeft>40);
      assert.deepEqual(await nav.boundingBox(),fixed);
      assert.equal(await page.locator('#word').textContent(),'uno');
      await strip.evaluate(el=>el.scrollTo({left:0,behavior:'instant'}));
    }
    await page.locator('#animals').tap();
    await page.locator('#symbol img').evaluate(image=>image.decode());
    assert.equal(await page.locator('#word').textContent(),'perro');
    await page.locator('#colors').tap();
    assert.equal(await attr('colors'),'true');
    assert.equal(await attr('animals'),'false');
    assert.equal(await page.locator('#word').textContent(),'rojo');
    const swatch=await page.locator('#symbol.swatch').boundingBox();
    assert(Math.abs(swatch.width-swatch.height)<1);
    for(const button of await page.locator('#topics,#carousel>button,#navigation button').all()){
      const box=await button.boundingBox();
      assert(box.x>=0&&box.x+box.width<=width&&box.y+box.height<=height);
    }
    const visibleTopics=()=>page.locator('#topics').evaluate(strip=>{
      const bounds=strip.getBoundingClientRect();
      return [...strip.children].filter(button=>{
        const box=button.getBoundingClientRect();
        return box.left>=bounds.left&&box.right<=bounds.right;
      }).map(button=>button.id);
    });
    if(!(await visibleTopics()).includes('numbers'))await click('previousTopics');
    const seen=new Set();
    for(let i=0;i<6;i++){
      const visible=await visibleTopics();
      visible.forEach(id=>seen.add(id));
      if(visible.includes('family'))break;
      await page.locator('#nextTopics').tap();
    }
    assert.deepEqual(seen,new Set(Object.keys(lessons)));
    assert.equal(await page.locator('#word').textContent(),'rojo');
    await page.locator('#family').tap();
    assert.equal(await page.locator('#word').textContent(),'mamá');
    await click('nextTopics');
    assert((await visibleTopics()).includes('numbers'));
    await click('previousTopics');
    assert((await visibleTopics()).includes('family'));
    await click('nextTopics');
    await click('numbers');
    await page.locator('#mode').tap();
  }
  await page.setViewportSize({width:320,height:568});
  // Step the animation clock through two complete rounds without real-time waits.
  await page.addInitScript(()=>{
    let frame,ms=100;
    window.requestAnimationFrame=callback=>{frame=callback};
    window.advance=()=>frame(ms+=60);
  });
  await page.reload();
  await page.waitForFunction(()=>document.querySelector('canvas').width===innerWidth,null,{polling:50});
  const rounds=await page.evaluate(()=>{
    const click=id=>document.getElementById(id).click();
    const current=()=>document.querySelector('.playing')?.id;
    click('sound');click('auto');advance();
    const seen=[current()];
    for(let i=0;i<1600&&seen.length<12;i++){
      advance();
      if(current()!==seen.at(-1))seen.push(current());
    }
    click('dance');click('pause');
    for(let i=0;i<150;i++)advance();
    const frozen=current();
    click('pause');
    for(let i=0;i<130;i++)advance();
    const resumed=current();
    click('auto');
    for(let i=0;i<150;i++)advance();
    return {seen,frozen,resumed,stopped:!current()};
  });
  for(const start of [0,6])assert.deepEqual(rounds.seen.slice(start,start+6).sort(),['bounce','dance','magic','peek','spin','swing']);
  assert.equal(rounds.frozen,'dance');
  assert(rounds.resumed&&rounds.resumed!=='dance');
  assert(rounds.stopped);
  const lesson=await page.evaluate(async total=>{
    const get=id=>document.getElementById(id);
    const click=id=>get(id).click();
    const step=n=>{for(let i=0;i<n;i++)advance()};
    const start=AudioBufferSourceNode.prototype.start;
    const recordings=[];
    AudioBufferSourceNode.prototype.start=function(...args){
      start.apply(this,args);
      recordings.push({symbol:get('symbol').textContent,word:get('word').textContent,
        duration:this.buffer.duration,width:get('word').offsetWidth/get('card').clientWidth});
    };
    click('sound');click('mode');
    const photos=[],swatches=[],pictures=[];
    for(let i=0;i<=total;i++){
      for(let j=0;j<100&&recordings.length<=i;j++)await new Promise(r=>setTimeout(r,5));
      if(recordings.length<=i)throw new Error('No speech on card '+i);
      const img=get('symbol').querySelector('img');
      if(img?.dataset.photo){
        await img.decode();
        if(!img.naturalWidth||!img.src.startsWith('data:image/jpeg;base64,'))throw new Error('Missing local photo');
        photos.push(img.dataset.photo);
      }else if(img){
        await img.decode();
        if(!img.naturalWidth||!img.src.startsWith('data:image/svg+xml;base64,'))throw new Error('Missing local illustration');
        pictures.push(get('word').textContent);
      }
      if(get('symbol').classList.contains('swatch')){
        swatches.push(getComputedStyle(get('symbol')).backgroundColor);
      }
      if(i<total)step(55);
    }
    const cycle=recordings.slice();
    click('pause');step(90);
    const frozen=get('symbol').textContent;
    click('pause');click('auto');click('letters');click('forward');step(80);
    const manual=get('symbol').textContent;
    click('back');click('back');
    const hundred=get('symbol').textContent;
    click('animals');click('back');
    const lastAnimal=get('word').textContent;
    click('auto');step(55);
    const firstAnimal=get('word').textContent;
    click('colors');click('back');
    const lastColor=get('word').textContent;
    step(55);
    const firstColor=get('word').textContent;
    click('numbers');click('mode');
    return {cycle,photos,swatches,pictures,lastAnimal,firstAnimal,lastColor,firstColor,frozen,manual,hundred,auto:get('auto').getAttribute('aria-pressed')};
  },cards.length);
  const {numbers,letters,shapes}=lessons;
  const photoCards=cards.filter(card=>card.photo);
  assert.equal(lesson.photos.length,140);
  assert.deepEqual(lesson.photos,photoCards.map(card=>card.photo));
  assert.deepEqual(lesson.pictures,shapes.map(card=>card.word));
  assert.deepEqual(lesson.cycle.map(c=>c.symbol||c.word),[...Array.from({length:100},(_,i)=>String(i+1)),...'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ',...cards.slice(numbers.length+letters.length).map(c=>c.word),'1']);
  assert.equal(lesson.lastAnimal,'ballena');
  assert.equal(lesson.firstAnimal,'perro');
  assert.equal(lesson.lastColor,'celeste');
  assert.equal(lesson.firstColor,'rojo');
  assert.deepEqual(lesson.swatches,colors.map(({color})=>
    'rgb('+Buffer.from(color.slice(1),'hex').join(', ')+')'));
  assert(lesson.cycle.every(c=>c.duration>.25&&c.duration<3.25));
  assert(lesson.cycle.every(c=>c.width<.96),JSON.stringify(lesson.cycle.filter(c=>c.width>=.96)));
  assert.equal(lesson.cycle[114].word,'eñe');
  assert.equal(lesson.frozen,'1');
  assert.equal(lesson.manual,'B');
  assert.equal(lesson.hundred,'100');
  assert.equal(lesson.auto,'false');
  const loops=await page.evaluate(()=>{
    const click=id=>document.getElementById(id).click();
    const word=()=>document.getElementById('word').textContent;
    click('sound');click('mode');
    return [...document.querySelectorAll('#topics button[data-icon]')].map(button=>{
      button.click();
      const first=word();
      click('back');
      const last=word();
      for(let i=0;i<55;i++)advance();
      return [button.id,first,last,word(),button.getAttribute('aria-pressed')];
    });
  });
  assert.deepEqual(loops,Object.entries(lessons).slice(4)
    .map(([id,deck])=>[id,deck[0].word,deck.at(-1).word,deck[0].word,'true']));
  assert.deepEqual(errors,[]);
  console.log(`Offline play, controls, drag, fullscreen, touch, layouts, carousel, automatic rounds, ${lesson.photos.length} photos, ${colors.length} colors, ${shapes.length} shapes and ${cards.length} Spanish recordings passed.`);
} finally { await browser.close(); }
