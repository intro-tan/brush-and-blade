const test=require('node:test');
const assert=require('node:assert/strict');
const {ROSTER,createMatch,update,begin}=require('../engine.js');
const {decode,combine}=require('../controls.js');
function duel(id='klimt'){
  const m=createMatch(id,'hokusai',{mode:'local',instant:true});
  m.fighters[0].x=500;m.fighters[1].x=610;
  return m;
}
function frames(m,n,p1={},p2={}){
  while(n--)update(m,1/60,[p1,p2]);
}
test('a held jump gives one arc for either player at different frame rates',()=>{
  for(const hz of [30,60,120]){
    const m=duel();
    let peak=0;
    for(let i=0;i<hz;i++){
      update(m,1/hz,[{jump:true,move:-1},{jump:true,move:1}]);
      peak=Math.max(peak,m.fighters[0].height);
    }
    assert.ok(peak>158 && peak<160);
    assert.deepEqual(m.fighters.map(f=>f.height),[0,0]);
    assert.equal(m.events.filter(e=>e.type==='jump').length,2);
    assert.equal(m.events.filter(e=>e.type==='land').length,2);
    assert.ok(m.fighters[0].x<300 && m.fighters[1].x>810);
  }
});
test('stamina, forbidden actions and recovery',()=>{
  const m=duel(),f=m.fighters[0];
  f.stamina=11;
  frames(m,1,{jump:true});
  assert.equal(f.height,0);
  frames(m,1);
  f.stamina=100;
  frames(m,1,{jump:true,guard:true,special:true,dodge:true});
  assert.equal(f.stamina,88);
  assert.equal(f.state,'idle');
  for(const kind of ['special','dodge'])assert.equal(begin(m,f,kind),false);
  frames(m,45);
  assert.ok(f.landing>0);
  assert.equal(begin(m,f,'light'),false);
  frames(m,6);
  assert.ok(begin(m,f,'light'));
});
test('all knights can jump in with one light or heavy hit',()=>{
  for(const id of Object.keys(ROSTER))for(const kind of ['light','heavy']){
    const m=duel(id);
    frames(m,1,{jump:true});
    frames(m,kind==='light'?2:18);
    frames(m,18,{[kind]:true});
    assert.equal(m.events.filter(e=>e.type==='hit').length,1,id+kind);
    assert.equal(m.events.filter(e=>e.type==='swing').length,1);
    frames(m,60);
    assert.equal(m.fighters[0].height,0);
  }
});
test('a high jump clears light attacks but a heavy can intercept',()=>{
  for(const kind of ['light','heavy']){
    const m=duel();
    frames(m,1,{jump:true});
    frames(m,kind==='light'?12:1);
    frames(m,1,{}, {[kind]:true});
    frames(m,30);
    assert.equal(m.events.some(e=>e.type==='hit'),kind==='heavy');
    frames(m,50);
    assert.equal(m.fighters[0].height,0);
  }
});
for(const pattern of ['wave','field','both'])test('airborne collision: '+pattern,()=>{
  const m=duel(),f=m.fighters[0];
  frames(m,19,{jump:true});
  if(pattern!=='field')m.projectiles.push({kind:'hokusai',owner:1,face:-1,x:f.x+10,life:1,age:0,hitCooldown:0,move:ROSTER.hokusai.special});
  if(pattern!=='wave')m.fields.push({owner:1,x:f.x,life:1,age:.25,hit:false,move:ROSTER.rothko.special});
  frames(m,12);
  assert.equal(f.hp,ROSTER.klimt.hp);
  frames(m,30);
  const hits=m.events.filter(e=>e.type==='hit').map(e=>e.damage);
  // The field knocks the descending player back into the passing wave.
  const expected=pattern==='wave'?[]:[ROSTER.rothko.special.damage];
  if(pattern==='both')expected.push(ROSTER.hokusai.special.damage);
  assert.deepEqual(hits,expected);
});
test('jumping ends on timeout and cannot bypass hit stun',()=>{
  const m=duel(),f=m.fighters[0];
  f.state='hurt';f.stun=.2;
  frames(m,1,{jump:true});
  assert.equal(f.height,0);
  frames(m,18);
  frames(m,5,{jump:true});
  assert.ok(f.height>0);
  m.time=.001;
  frames(m,1);
  assert.equal(f.height,0);
  assert.equal(m.phase,'roundover');
});
test('gamepad RB and D-pad up both jump',()=>{
  for(const i of [5,12]){
    const buttons=[];buttons[i]={pressed:true};
    assert.ok(combine({},decode({mapping:'standard',axes:[],buttons})).jump);
  }
});
