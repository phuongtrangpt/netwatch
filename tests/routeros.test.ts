import {test} from 'node:test';
import assert from 'node:assert/strict';
import {installer,routerIngestOrigin,upgradeInstaller} from '../lib/routeros.ts';
const token='f'.repeat(64);
function decode(value:string){return value.slice(1,-1).replace(/\\([\\"$n])/g,(_,c)=>c==='n'?'\n':c);}
function source(script:string,name:string){const prefix=':local '+name+' ';const line=script.split('\n').find(x=>x.startsWith(prefix));assert.ok(line);return decode(line.slice(prefix.length));}
for(const mode of ['infrastructure','pppoe']){
 test(`${mode}: HTTP collector omits HTTPS-only arguments; HTTPS verifies certificates`,()=>{
  const http=source(installer('http://mang.homephuongtrang.online','',token,'main',mode),'nwSource');
  const https=source(installer('https://netwatch.example','',token,'main',mode),'nwSource');
  assert.ok(http.includes('http://mang.homephuongtrang.online/api/ingest'));
  assert.ok(!http.includes('check-certificate='));assert.ok(!http.includes(' certificate='));
  assert.ok(https.includes('http-data=$nwPayload check-certificate=yes output=user'));
  assert.ok(http.includes(':onerror nwUploadError'));assert.ok(http.includes(' . $nwUploadError'));
  assert.ok(!http.includes(':return }'));assert.ok(http.includes('job find where script='));
 });
 test(`${mode}: upgrading preserves endpoint/key and chooses TLS arguments by protocol`,()=>{
  const upgrade=upgradeInstaller(mode);const template=source(upgrade,'nwTemplate');
  assert.equal(template.split('__NW_FETCH_CONFIG__').length,2);assert.equal(template.split('__NW_TLS_OPTIONS__').length,2);
  assert.ok(upgrade.includes('[:find $nwConfig "https://"]'));
  for(const origin of ['http://mang.homephuongtrang.online','https://netwatch.example']){
   const original=source(installer(origin,'',token,'net-'+'a'.repeat(32),mode),'nwSource');
   const start=original.indexOf('/tool fetch url=');const end=original.indexOf(' http-data=',start);
   const config=original.slice(start,end);
   const upgraded=template.replace('__NW_FETCH_CONFIG__',config).replace('__NW_TLS_OPTIONS__',origin.startsWith('https://')?' check-certificate=yes':'');
   assert.equal(upgraded,original);assert.ok(upgraded.includes('Authorization: Bearer '+token));
  }
 });
}

test('collector v7 covers 100 configured IPs in both installation modes',()=>{for(const mode of ['infrastructure','pppoe']){const script=source(installer('http://localhost:8080','',token,'main',mode),'nwSource');assert.ok(script.includes('$nwProbeCount < 100'));assert.ok(script.includes('"collector"=7'));assert.ok(!script.includes('$nwProbeCount < 16'));}});

test('RTT collector reuses the two existing pings and only counts successful echo replies',()=>{const code=source(installer('http://localhost:8080','',token),'nwSource');assert.ok(code.includes('count=2 interval=300ms as-value'));assert.ok(code.includes('[:tonsec [:totime ($nwPingRow->"time")]]'));assert.ok(code.includes('$nwStatus = "echo reply"'));assert.ok(code.includes('->"rttUs"'));assert.equal((code.match(/\/ping address=/g)||[]).length,2);});

test('hosted installer uses the new HTTPS address and respects custom installations',()=>{
 const origin='https://mang.vietphuong.io.vn';
 assert.equal(routerIngestOrigin('http://mang.vietphuong.io.vn/api/pair'),origin);
 assert.equal(routerIngestOrigin('http://127.0.0.1/api/pair','http://mang.homephuongtrang.online'),origin);
 assert.equal(routerIngestOrigin(origin+'/api/pair','http://192.168.1.50:8080'),'http://192.168.1.50:8080');
 assert.equal(routerIngestOrigin('http://localhost:8080/api/pair'),'http://localhost:8080');
 const upgrade=upgradeInstaller();
 assert.ok(upgrade.includes('mang.homephuongtrang.online'));
 assert.ok(upgrade.includes('[:pick $nwConfig $nwPrefixLength [:len $nwConfig]]'));
 assert.ok(upgrade.includes(origin));
});
