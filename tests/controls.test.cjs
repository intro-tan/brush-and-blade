const test=require('node:test');
const assert=require('node:assert/strict');
const {decode,combine,reader}=require('../controls.js');
const {createMatch,update}=require('../engine.js');
function device(...indices){
  const buttons=[];
  for(const i of indices)buttons[i]={pressed:true};
  return {mapping:'standard',buttons,axes:[.1]};
}
test('dead zone, directional buttons and keyboard priority',()=>{
  assert.equal(decode(device()).move,0);
  const pad=decode(device(0,4,15));
  assert.equal(pad.move,1);
  assert.ok(pad.light && pad.guard);
  const mixed=combine({move:-1,heavy:true},pad);
  assert.ok(mixed.light && mixed.heavy);
  assert.equal(mixed.move,-1);
  assert.equal(decode({...device(),axes:[-.7]}).move,-1);
});
test('controller slots, disconnects and unsupported mappings',()=>{
  const poll=reader(), first=device(1), second=device(2,3);
  assert.equal(poll([null,first,second],false).pads.length,1);
  const {pads}=poll([first,second],true);
  assert.ok(pads[0].dodge && pads[1].heavy && pads[1].special);
  assert.deepEqual(poll([{...first,connected:false},{...second,mapping:''}],true).pads,[]);
});
test('a held Start button toggles pause only once',()=>{
  const read=reader(), pads=[device(9)];
  assert.ok(read(pads).pause);
  assert.ok(!read(pads).pause);
  read([]);
  assert.ok(read(pads).pause);
});
const start=lesson=>createMatch('klimt','hokusai',{mode:'practice',lesson});
function run(m,n,input={}){
  while(n--)update(m,1/60,[input,{}]);
}
test('light-light only passes after both hits connect',()=>{
  const m=start('pair');
  run(m,20,{light:true});
  assert.equal(m.practice.step,1);
  run(m,32,{move:1,light:true});
  assert.equal(m.practice.step,2);
  run(m,140);
  assert.equal(m.practice.step,2);
  assert.equal(start('pair').practice.step,0);
});
test('light-heavy requires the correct finisher inside the window',()=>{
  const m=start('finish');
  run(m,52,{light:true,move:1});
  assert.equal(m.practice.step,1);
  run(m,120);
  assert.equal(m.practice.step,0);
  const next=start('finish');
  run(next,1,{light:true});
  run(next,34);
  run(next,40,{heavy:true});
  assert.equal(next.practice.step,2);
});
test('blocked and missed strikes never advance the lesson',()=>{
  const m=start('pair');
  m.fighters[0].x=100;
  run(m,60,{light:true});
  assert.equal(m.practice.step,0);
  const b=start('pair');
  b.practice.dummy='guard';
  run(b,20);
  run(b,30,{light:true});
  assert.ok(b.events.some(e=>e.type==='block'));
  assert.equal(b.practice.step,0);
});
