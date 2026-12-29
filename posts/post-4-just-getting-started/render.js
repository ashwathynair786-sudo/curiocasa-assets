// node render.js frames <outdir> [t,t,...]   |  node render.js all <outdir>
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const [,,m,o,ts]=process.argv,N=m=='all'?+(process.env.J||4):1;fs.mkdirSync(o,{recursive:true});const b=await chromium.launch({args:['--allow-file-access-from-files']});
const T=m=='all'?[...Array(1161).keys()].map(i=>i/30):ts.split(',').map(Number);let next=0;
await Promise.all([...Array(N)].map(async()=>{const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log(e.message));await p.goto('file://'+__dirname+'/index.html#r');await p.evaluate(()=>ready);
while(next<T.length){const i=next++;const d=await p.evaluate(t=>{draw(t);return c.toDataURL('image/jpeg',.95)},T[i]);fs.writeFileSync(`${o}/${String(i).padStart(4,'0')}.jpg`,Buffer.from(d.split(',')[1],'base64'))}}));await b.close()})()
