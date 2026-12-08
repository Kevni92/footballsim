import assert from 'node:assert/strict';
import {Match,makeTeams,W,H,attrs} from './engine.mjs';
const a=new Match(makeTeams(),42),b=new Match(makeTeams(),42);
a.run();b.run();
assert.equal(a.done,true);
assert.equal(a.time,5400);
assert.deepEqual(a.stats,b.stats);
assert.deepEqual(a.events,b.events);
assert.deepEqual(a.players,b.players);
for(const p of a.players){
 assert.ok(p.x>=0&&p.x<=W&&p.y>=0&&p.y<=H);
 assert.ok(p.energy>=0&&p.energy<=100);
 for(const key of Object.keys(attrs))assert.ok(p.a[key]>=1&&p.a[key]<=100);
}
const c=new Match(makeTeams(),7);
const p=c.players.find(p=>p.id===c.ball.owner);
c.kick(p,{x:p.x+15,y:p.y},'Pass',7,12);
c.cool=999;
let peak=0,bounced=false,falling=false;
for(let i=0;i<30;i++){c.physics();peak=Math.max(peak,c.ball.z);if(c.ball.vz<0)falling=true;if(falling&&c.ball.vz>0)bounced=true;}
assert.ok(peak>1.5);
assert.ok(bounced);
const d=new Match(makeTeams(),42);
d.teams[0].tactics.press=95;
d.teams[0].formation='3-5-2';
d.swap(0,1,12);
assert.equal(d.teams[0].lineup[1],12);
assert.ok(d.players.some(p=>p.team===0&&p.id===12));
d.run();
assert.notDeepEqual(d.events,a.events);
const e=new Match(makeTeams(),2);
e.ball.last=e.players.find(p=>p.team===1).id;
e.ball.x=106;e.ball.y=10;
assert.ok(e.boundary());
assert.equal(e.restart.type,'Ecke');
e.restartPlay();
assert.ok(e.ball.vz>0);
console.log('PASS: determinism, 90 minutes, bounds, attributes, aerial ball, bounce, tactics, lineup, corner.');
