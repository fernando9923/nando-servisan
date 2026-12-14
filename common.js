const API='https://script.google.com/macros/s/AKfycbzibYnRS-Bujv49S92xrykt6zZxG7vMRjJBB0DAaBVbADZYh4qduizitbnEler7BNM6xA/exec';
const $=s=>document.querySelector(s),esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* penyimpanan lokal (IndexedDB) */
const db=new Promise((ok,no)=>{const r=indexedDB.open('nt',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>ok(r.result);r.onerror=no});
const kvg=async k=>{const d=await db;return new Promise(ok=>{const q=d.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>ok(q.result);q.onerror=()=>ok()})};
const kvs=async(k,v)=>{const d=await db;return new Promise(ok=>{const t=d.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=()=>ok()})};
let PW=localStorage.getItem('nt_pw')||'',ROLE='',D=null,Q=[],busy=false;const HOOK={};
const toastX=()=>{$('#toast').style.display='none'};
const toast=m=>{const t=$('#toast');$('#toastT').textContent=m;t.style.display='flex';clearTimeout(toast.h);toast.h=setTimeout(toastX,5000)};
function side(){document.body.classList.toggle(innerWidth<992?'so':'sc')}
async function post(b){const r=await fetch(API,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(b)}),j=await r.json();if(!j.ok)throw Object.assign(new Error(j.error||'Gagal'),{srv:1});return j}
/* baca langsung dari server / baca dengan cache (tampil dari cache dulu, lalu diganti data terbaru) */
const rd=async(fn,args)=>(await post({action:'pwa_call',pw:PW,fn:fn,args:args})).result;
async function cread(fn,args,cb){const key='c:'+fn+JSON.stringify(args),c=await kvg(key);if(c!==undefined)cb(c);
 try{const r=await rd(fn,args);await kvs(key,r);cb(r)}catch(e){if(c===undefined)toast(e.srv?e.message:'Offline, data belum ada di cache.')}}
/* ---- antrean: semua simpan/edit/hapus/upload berjalan di latar belakang, diulang otomatis kalau offline ---- */
async function enq(fn,args,label){Q.push({rid:crypto.randomUUID(),fn:fn,args:args,label:label,st:'wait'});await kvs('q',Q);qBadge();pump()}
async function pump(){if(busy||!PW)return;busy=true;
 for(;;){const j=Q.find(x=>x.st==='wait');if(!j)break;
  try{const r=await post({action:'pwa_call',pw:PW,fn:j.fn,args:j.args,rid:j.rid});Q=Q.filter(x=>x!==j);await kvs('q',Q);toast(j.label+' terkirim'+(r.result&&r.result.id?': '+r.result.id:''));try{if(HOOK[j.fn])HOOK[j.fn](r.result)}catch(x){}bgRefresh()}
  catch(e){if(e.srv){j.st='fail';j.err=e.message;await kvs('q',Q);toast(j.label+' DITOLAK: '+e.message)}else break}
  qBadge()}
 busy=false;qBadge();if(Q.some(x=>x.st==='wait'))setTimeout(pump,8000)}
const queued=(fn,f)=>Q.some(j=>j.fn===fn&&j.st==='wait'&&f(j.args));
function qBadge(){const w=Q.filter(x=>x.st==='wait').length,f=Q.filter(x=>x.st==='fail').length,n=$('#nq'),s=$('#qs');
 if(n)n.textContent=(w+f)||'';if(s)s.innerHTML=(navigator.onLine?'':'<i class="bi bi-wifi-off"></i> Offline ')+(w?'<i class="bi bi-cloud-arrow-up"></i> '+w+' menunggu ':'')+(f?'<span class="text-danger"><i class="bi bi-exclamation-triangle"></i> '+f+' gagal</span>':'');
 if($('#qpg')&&!$('#qpg').hidden)rQ();if(window.onQueue)onQueue()}
function rQ(){const e=$('#qL');if(!e)return;e.innerHTML=Q.map((j,i)=>'<div class="itm"><div class="fw-semibold">'+esc(j.label)+'</div><div class="small '+(j.st==='fail'?'text-danger':'text-muted')+'">'+(j.st==='fail'?'DITOLAK: '+esc(j.err):'Menunggu dikirim')+'</div><div class="d-flex gap-2 mt-2">'+(j.st==='fail'?'<button class="btn btn-sm btn-primary" onclick="qRetry('+i+')">Ulang</button>':'')+'<button class="btn btn-sm btn-outline-danger" onclick="qDrop('+i+')">Buang</button></div></div>').join('')||'<div class="text-center text-muted py-4">Tidak ada antrean. Semua sudah terkirim.</div>'}
const qRetry=i=>{Q[i].st='wait';kvs('q',Q);pump();qBadge()},qDrop=i=>{Q.splice(i,1);kvs('q',Q);qBadge()};
/* ---- data awal (boot): dari cache dulu, diperbarui diam-diam ---- */
async function bgRefresh(){if(!PW)return;try{const j=await post({action:'pwa_boot',pw:PW});ROLE=j.role;D=j.data;await kvs('boot',{D:D,role:ROLE});verCheck(D);if(window.onData)onData()}catch(e){if(e.srv&&/Password/.test(e.message))logout()}}
function logout(){localStorage.removeItem('nt_pw');Promise.all([kvs('boot',null),kvs('draft:user',null),kvs('draft:admin',null)]).then(()=>location.reload())}
async function login(){const p=$('#pw').value;$('#le').textContent='Memeriksa...';
 try{const j=await post({action:'pwa_boot',pw:p});PW=p;localStorage.setItem('nt_pw',p);ROLE=j.role;D=j.data;await kvs('boot',{D:D,role:ROLE});enter()}catch(e){$('#le').textContent=e.srv?e.message:'Tidak ada koneksi.'}}
function enter(){$('#lg').hidden=true;const s=document.createElement('script');s.src=ROLE==='admin'?'admin.js':'user.js';document.body.appendChild(s)}
addEventListener('online',()=>{qBadge();pump();bgRefresh()});addEventListener('offline',qBadge);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&PW){bgRefresh();pump()}});setInterval(()=>{if(!document.hidden&&PW){bgRefresh();pump()}},60000);
(async()=>{if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');Q=(await kvg('q'))||[];
 if(PW){const c=await kvg('boot');if(c&&c.D){D=c.D;ROLE=c.role;enter();return}try{const j=await post({action:'pwa_boot',pw:PW});ROLE=j.role;D=j.data;await kvs('boot',{D:D,role:ROLE});enter();return}catch(e){}}})();
/* ---- draft otomatis: input yang belum disimpan tidak hilang walau aplikasi tertutup / dimuat ulang ---- */
let _dt;function draftSave(now){clearTimeout(_dt);const f=()=>{if(window.getDraft&&PW&&ROLE)kvs('draft:'+ROLE,getDraft())};now?f():_dt=setTimeout(f,500)}
['click','change','input'].forEach(e=>document.addEventListener(e,()=>draftSave(),true));
document.addEventListener('visibilitychange',()=>{if(document.hidden)draftSave(true)});addEventListener('pagehide',()=>draftSave(true));
/* tombol Add berubah jadi  - qty +  setelah barang masuk keranjang; angka ditekan = tambah baris lagi (mis. SN berbeda) */
const stepper=(k,n,c,off,open,fn)=>c?'<div class="btn-group btn-group-sm flex-shrink-0"><button class="btn btn-outline-secondary" data-k="'+esc(k)+'" onclick="'+fn+'(this.dataset.k,-1)">&minus;</button><button class="btn btn-primary" style="min-width:44px" onclick="'+open+'('+n+')">'+c+'</button><button class="btn btn-outline-secondary"'+(off?' disabled':'')+' data-k="'+esc(k)+'" onclick="'+fn+'(this.dataset.k,1)">+</button></div>':'<button class="btn btn-sm btn-primary flex-shrink-0"'+(off?' disabled':'')+' onclick="'+open+'('+n+')"><i class="bi bi-cart-plus"></i> Add</button>';
/* ---- util dari common.html asli ---- */
const shrink=f=>new Promise(ok=>{const r=new FileReader();r.onload=e=>{const im=new Image();im.onload=()=>{const k=Math.min(1,1400/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);ok(c.toDataURL('image/jpeg',.72))};im.src=e.target.result};r.readAsDataURL(f)});
const pickBtns=(cb,cls)=>'<label class="btn '+cls+' mb-0"><i class="bi bi-camera"></i> Kamera<input type="file" accept="image/*" capture="environment" hidden onchange="'+cb+'"></label> <label class="btn '+cls+' mb-0"><i class="bi bi-image"></i> Galeri<input type="file" accept="image/*" hidden onchange="'+cb+'"></label>';
const SRC={};
const srchBox=(id,ph)=>'<input id="'+id+'" class="form-control" placeholder="'+ph+'" autocomplete="off" oninput="srchRun(\''+id+'\')"><div id="'+id+'R" class="list-group mt-1" style="max-height:200px;overflow:auto"></div>';
function srchRun(id){const c=SRC[id],q=$('#'+id).value.toLowerCase().trim();c.pick='';
 $('#'+id+'R').innerHTML=!q?'':c.get().filter(a=>(a[0]+' '+a[1]).toLowerCase().includes(q)).slice(0,30).map(a=>'<button type="button" class="list-group-item list-group-item-action py-2" data-k="'+esc(a[0])+'" onclick="srchPick(\''+id+'\',this.dataset.k)"><b>'+esc(a[0])+'</b> '+esc(a[1])+(a[2]?' <span class="text-muted small">('+esc(a[2])+')</span>':'')+'</button>').join('')||'<div class="list-group-item text-muted small">Tidak ditemukan.</div>'}
function srchPick(id,k){const c=SRC[id],a=c.get().find(x=>x[0]===k);c.pick=k;$('#'+id).value=k+(a?' - '+a[1]:'');$('#'+id+'R').innerHTML=''}
document.addEventListener('keydown',e=>{const t=e.target;if(e.key==='Enter'&&t.tagName==='INPUT'&&!['file','password','checkbox','radio','button'].includes(t.type))t.blur()});
function printHtml(html){const o=$('#pfr');if(o)o.remove();const f=document.createElement('iframe');f.id='pfr';
 f.style.cssText='position:fixed;left:-10000px;top:0;width:1000px;height:1000px;border:0';let done=false;
 f.onload=()=>{const d=f.contentDocument;if(done||!d||!d.body||!d.body.children.length)return;done=true;
  setTimeout(()=>{try{f.contentWindow.focus();f.contentWindow.print()}catch(e){toast('Print tidak didukung di sini, gunakan Bagikan / simpan PDF.')}},300)};
 f.srcdoc=html;document.body.appendChild(f)}
async function shareB64(b64,name){const f=new File([Uint8Array.from(atob(b64),c=>c.charCodeAt(0))],name,{type:'application/pdf'});
 try{if(navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f],title:name});else throw 0}
 catch(e){if(e&&e.name==='AbortError')return;const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=name;document.body.appendChild(a);a.click();a.remove();toast('Share tidak didukung di sini, file diunduh.')}}
function ttImage(d){
 const W=1654,S=W/210,mm=v=>v*S,pt=v=>v*0.3528*S,F='Arial,Helvetica,sans-serif',M=mm(8),CW=W-2*M,c=document.createElement('canvas'),x=c.getContext('2d');
 const N=pt(10)+'px '+F,B='bold '+pt(10)+'px '+F,T='bold '+pt(14)+'px '+F,N9=pt(9)+'px '+F,B9='bold '+pt(9)+'px '+F,LH=pt(10)*1.25,L9=pt(9)*1.3,PV=mm(.8),PH=mm(2.1);
 const wrap=(t,w,f)=>{x.font=f;const out=[];String(t==null?'':t).split('\n').forEach(p=>{let ln='';p.split(' ').forEach(wd=>{const t2=ln?ln+' '+wd:wd;if(x.measureText(t2).width<=w){ln=t2;return}
   if(ln)out.push(ln);ln='';while(x.measureText(wd).width>w){let k=wd.length;while(k>1&&x.measureText(wd.slice(0,k)).width>w)k--;out.push(wd.slice(0,k));wd=wd.slice(k)}ln=wd});out.push(ln)});return out};
 const bl=(top,i)=>top+i*LH+(LH-pt(10))/2+pt(10)*.82;
 const colW=[CW*.12,CW*.44,CW*.44],half=CW*.5-PH;
 const left=[['No: ',d.id],['Tanggal: '+d.tgl,''],['Penjual: '+d.pj,'']],rc=wrap('Customer: '+d.cust,half,B),ra=d.alamat?wrap('Alamat: '+d.alamat,half,N):[];
 const infoH=Math.max(left.length,rc.length+ra.length)*LH,rows=d.items.map(i=>{const a=wrap(i.desc,colW[1]-2*PH,N),b=wrap(i.ket,colW[2]-2*PH,N);return{a:a,b:b,h:Math.max(1,a.length,b.length)*LH+2*PV,q:i.qty}});
 const nbT='NB: Jika sudah mengirim returan tetapi belum menerima tanda terima dari kami, mohon hubungi: 08956-1689-1689 (admin) / Sales',nb=wrap(nbT,CW,N9),sigH=5*LH;
 let y=M+pt(14)*1.2;const titleY=y;y+=mm(1.6)+LH*0.2;const infoTop=y;y+=infoH+mm(4);const tblTop=y;y+=LH+2*PV;rows.forEach(r=>y+=r.h);const tblBot=y;y+=mm(3);const nbTop=y;y+=nb.length*L9;
 const H=Math.ceil(Math.max(mm(148),y+mm(6)+sigH+M+mm(4))),sigTop=H-M-mm(4)-sigH;
 c.width=W;c.height=H;x.fillStyle='#fff';x.fillRect(0,0,W,H);x.fillStyle='#000';x.strokeStyle='#000';x.lineWidth=2;x.textBaseline='alphabetic';
 x.font=T;x.textAlign='center';x.fillText('TANDA TERIMA SERVISAN MASUK',W/2,titleY);x.textAlign='left';
 x.font=N;x.fillText(left[0][0],M,bl(infoTop,0));const w0=x.measureText(left[0][0]).width;x.font=B;x.fillText(left[0][1],M+w0,bl(infoTop,0));
 x.font=N;x.fillText(left[1][0],M,bl(infoTop,1));x.fillText(left[2][0],M,bl(infoTop,2));
 const rx=M+CW*.5;rc.forEach((t,i)=>{if(i===0){x.font=N;x.fillText('Customer: ',rx,bl(infoTop,0));const lw=x.measureText('Customer: ').width;x.font=B;x.fillText(t.slice(10),rx+lw,bl(infoTop,0))}else{x.font=B;x.fillText(t,rx,bl(infoTop,i))}});
 x.font=N;ra.forEach((t,i)=>x.fillText(t,rx,bl(infoTop,rc.length+i)));
 const xs=[M,M+colW[0],M+colW[0]+colW[1],M+CW];x.fillStyle='#eee';x.fillRect(M,tblTop,CW,LH+2*PV);x.fillStyle='#000';
 x.font=B;x.textAlign='center';x.fillText('Qty',(xs[0]+xs[1])/2,bl(tblTop+PV,0));x.textAlign='left';x.fillText('Deskripsi',xs[1]+PH,bl(tblTop+PV,0));x.fillText('Keterangan',xs[2]+PH,bl(tblTop+PV,0));
 let ry=tblTop+LH+2*PV;x.font=N;
 rows.forEach(r=>{x.textAlign='center';x.fillText(String(r.q),(xs[0]+xs[1])/2,bl(ry+PV,0));x.textAlign='left';r.a.forEach((t,i)=>x.fillText(t,xs[1]+PH,bl(ry+PV,i)));r.b.forEach((t,i)=>x.fillText(t,xs[2]+PH,bl(ry+PV,i)));x.beginPath();x.moveTo(M,ry);x.lineTo(M+CW,ry);x.stroke();ry+=r.h});
 x.strokeRect(M,tblTop,CW,tblBot-tblTop);x.beginPath();x.moveTo(M,tblTop+LH+2*PV);x.lineTo(M+CW,tblTop+LH+2*PV);[xs[1],xs[2]].forEach(v=>{x.moveTo(v,tblTop);x.lineTo(v,tblBot)});x.stroke();
 nb.forEach((t,i)=>{const yy=nbTop+i*L9+L9*.78;if(i===0){x.font=B9;x.fillText('NB:',M,yy);const w=x.measureText('NB: ').width;x.font=N9;x.fillText(t.slice(4),M+w,yy)}else{x.font=N9;x.fillText(t,M,yy)}});
 x.textAlign='center';const cx=[M+CW*.25,M+CW*.75];x.font=N;x.fillText('Penerima,',cx[0],bl(sigTop,0));x.fillText('Hormat kami,',cx[1],bl(sigTop,0));x.fillText('( .................. )',cx[0],bl(sigTop,4));{const nm=d.pt||'PD NANDO TEKNIK';let fs=pt(10);x.font='bold '+fs+'px '+F;while(x.measureText(nm).width>CW*.46&&fs>pt(6)){fs-=1;x.font='bold '+fs+'px '+F}x.fillText(nm,cx[1],bl(sigTop,4))}
 return c.toDataURL('image/png')}
async function shareDataUrl(u,name){const f=new File([Uint8Array.from(atob(u.split(',')[1]),ch=>ch.charCodeAt(0))],name,{type:'image/png'});
 try{if(navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f],title:name});else throw 0}
 catch(e){if(e&&e.name==='AbortError')return;const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=name;document.body.appendChild(a);a.click();a.remove();toast('Share tidak didukung di sini, file diunduh.')}}
/* versi halaman; harus sama dengan APP_VER di Code.gs */
const CLIENT_VER='2026.10.14-5';
function verCheck(D){const w=$('#verw'),v=$('#ver');if(v)v.textContent='v'+CLIENT_VER;if(!w)return;
 if(D&&D.ver!==CLIENT_VER){w.textContent='Versi Code.gs ('+(D.ver||'lama')+') tidak sama dengan versi halaman ('+CLIENT_VER+'). Ganti SEMUA file di Apps Script lalu deploy versi baru.';w.hidden=false}else w.hidden=true}
