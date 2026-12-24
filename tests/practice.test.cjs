const test = require('node:test');
const assert = require('node:assert/strict');
const { createMatch, update, ROSTER } = require('../engine.js');
const practice = dummy => createMatch('klimt','hokusai',{mode:'practice',dummy});
function run(m,frames,input={}) {
  for(let i=0;i<frames;i++) update(m,1/60,[input,{}]);
}
test('practice cannot time out or KO across the full roster',()=>{
  for(const id of Object.keys(ROSTER)){
    const m=createMatch(id,'klimt',{mode:'practice'});
    run(m,5400,{move:1,light:true});
    assert.equal(m.phase,'fight');
    assert.equal(m.time,75);
    assert.equal(m.fighters[1].hp,ROSTER.klimt.hp);
    assert.ok(m.practice.best>0,id);
    assert.deepEqual(m.wins,[0,0]);
  }
});
test('chain damage resets on the next hit after expiry, best persists',()=>{
  const m=practice('idle');
  run(m,52,{light:true,move:1});
  assert.equal(m.practice.best,2);
  assert.equal(m.practice.damage,2*ROSTER.klimt.light.damage);
  run(m,120);
  assert.equal(m.fighters[0].comboTimer,0);
  // Walk back into reach after knockback before starting a fresh string.
  run(m,15,{move:1});
  run(m,25,{light:true,move:1});
  assert.equal(m.practice.damage,ROSTER.klimt.light.damage);
  assert.equal(m.practice.best,2);
  assert.equal(practice('idle').practice.best,0);
});
test('dummy can guard and attack without crediting opponent hits',()=>{
  const m=practice('guard');
  run(m,20);
  run(m,20,{light:true});
  assert.ok(m.events.some(e=>e.type==='block'));
  m.practice.dummy='light';
  run(m,80);
  assert.ok(m.events.some(e=>e.type==='hit'&&e.attacker===1));
  assert.equal(m.practice.best,0);
  assert.equal(m.fighters[0].hp,ROSTER.klimt.hp);
});
test('practice refills special meter but keeps stamina costs',()=>{
  const m=practice('idle');
  m.fighters[0].meter=0;
  run(m,2,{special:true});
  assert.equal(m.fighters[0].meter,100);
  assert.ok(m.fighters[0].stamina<100);
});
test('normal rounds still end on timeout and KO',()=>{
  for(const mode of ['local','watch','play']){
    const m=createMatch('klimt','hokusai',{mode,instant:true});
    assert.equal(m.practice,undefined);
    m.time=.001;
    run(m,1);
    assert.equal(m.phase,'roundover');
    const k=createMatch('klimt','hokusai',{mode,instant:true});
    k.fighters[1].hp=0;
    run(k,1);
    assert.equal(k.wins[0],1);
  }
});
