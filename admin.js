/* admin.js: menu Admin. Dimuat setelah sales.js (memakai mdl/mdlX/dsc/ttImage/shareDataUrl). */
function printHtml(html){const o=$('#pfr');if(o)o.remove();const f=document.createElement('iframe');f.id='pfr';f.style.cssText='position:fixed;left:-10000px;top:0;width:1000px;height:1000px;border:0';let done=false;
 f.onload=()=>{const d=f.contentDocument;if(done||!d||!d.body||!d.body.children.length)return;done=true;setTimeout(()=>{try{f.contentWindow.focus();f.contentWindow.print()}catch(e){toast('Print tidak didukung, gunakan Bagikan / simpan PDF.')}},300)};f.srcdoc=html;document.body.appendChild(f)}
async function shareB64(b64,name){const f=new File([Uint8Array.from(atob(b64),c=>c.charCodeAt(0))],name,{type:'application/pdf'});
 try{if(navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f],title:name});else throw 0}
 catch(e){if(e&&e.name==='AbortError')return;const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=name;document.body.appendChild(a);a.click();a.remove();toast('Share tidak didukung, file diunduh.')}}
/* baca data: tampil dari cache dulu, lalu diganti data terbaru (tanpa layar loading) */
async function cread(fn,args,cb){const key='c:'+fn+JSON.stringify(args),c=await kvg(key);if(c!==undefined)cb(c);
 try{const j=await post({action:'pwa_call',pw:PW,fn:fn,args:args});await kvs(key,j.result);cb(j.result)}catch(e){if(c===undefined)toast(e.srv?e.message:'Offline, data belum ada di cache.')}}
const rd=async(fn,args)=>(await post({action:'pwa_call',pw:PW,fn:fn,args:args})).result;
let PU=null,FT='sm',FL=[],DT='sm',DL={sm:{rows:[],more:false},bk:{rows:[],more:false}},UN=[];
const aRef=()=>{if($('#xf')&&!$('#xf').hidden)fLoad();if($('#xd')&&!$('#xd').hidden)dLoad(true)};
['uploadFoto','deleteFoto','editSM','editBK','deleteSM','deleteBK'].forEach(f=>HOOK[f]=aRef);
HOOK.editSM=r=>{if(r&&r.tt)enq('uploadTT',[r.tt.id,ttImage(r.tt)],'Tanda terima '+r.tt.id);aRef()};
const pk=(cb,cls)=>'<label class="b2" style="display:inline-block;margin:0 6px 0 0">Kamera<input type="file" accept="image/*" capture="environment" hidden onchange="'+cb+'"></label><label class="b2" style="display:inline-block;margin:0">Galeri<input type="file" accept="image/*" hidden onchange="'+cb+'"></label>';
const bt=(id,on,l,act)=>'<button id="'+id+'" class="'+(act?'b':'b2')+'" style="flex:1" onclick="'+on+'">'+l+'</button>';
function buildAdmin(){
 $('#app').innerHTML='<header><b>NT SERVICE</b><span>Admin</span><button class="b2" onclick="logout()">Keluar</button></header><nav>'+[['f','Upload Foto'],['d','List Selesai'],['k','Kirim Vendor'],['t','Terima Vendor'],['q','Antrean <b id="qn"></b>']].map(a=>'<button id="a'+a[0]+'" onclick="atab(\''+a[0]+'\')">'+a[1]+'</button>').join('')+'</nav><main>'+
 '<section id="xf"><div class="q" style="margin-bottom:8px">'+bt('fsm',"fTab('sm')",'Servisan Masuk',1)+bt('fbk',"fTab('bk')",'Bagus Keluar')+'</div><input id="fq" placeholder="Cari nomor atau customer" oninput="clearTimeout(fLoad.h);fLoad.h=setTimeout(fLoad,400)" style="margin-bottom:8px"><div id="fl"></div></section>'+
 '<section id="xd" hidden><div class="q" style="margin-bottom:8px">'+bt('dsm',"dTab('sm')",'Servisan Masuk',1)+bt('dbk',"dTab('bk')",'Bagus Keluar')+'</div><div class="q" style="margin-bottom:8px"><input id="dq" placeholder="Cari nomor atau customer" onkeydown="if(event.key===\'Enter\')dLoad(true)" style="flex:1;width:auto"><button class="b" onclick="dLoad(true)">Cari</button></div><div class="m" id="dc"></div><div id="dl"></div><button id="dmore" class="b2" style="width:100%;margin:8px 0" onclick="dLoad(false)">Muat 10 berikutnya</button></section>'+
 '<section id="xk" hidden></section><section id="xt" hidden></section><section id="p2" hidden></section></main>';
 atab('f');uLoad();setInterval(()=>{if(!document.hidden)uLoad()},45000);if(window.vInit)vInit()}
function uLoad(){cread('unitActive',[],r=>{UN=r})}
function atab(t){['f','d','k','t','q'].forEach(x=>{$('#a'+x).className=x===t?'on':'';const s=x==='q'?$('#p2'):$('#x'+x);s.hidden=x!==t});
 if(t==='f')fLoad();if(t==='d')dLoad(true);if(t==='k')ksw('i');if(t==='t')rTC();if(t==='q')rQ()}
const chip=(ok,l)=>'<span style="color:'+(ok?'#2e5a3d':'#9b2c20')+';font-size:13px"><b>'+(ok?'&#10003; ':'&#10007; ')+l+'</b></span> ';
/* ---- Upload Foto ---- */
function fTab(t){FT=t;FL=[];$('#fsm').className=t==='sm'?'b':'b2';$('#fbk').className=t==='bk'?'b':'b2';rF();fLoad()}
function fLoad(){const k=FT;cread('adminList',[k,$('#fq').value,false],r=>{if(k!==FT)return;FL=r;rF()})}
function rF(){$('#fl').innerHTML=FL.map((o,i)=>'<div class="c" style="display:flex;gap:8px;align-items:center"><div style="flex:1;min-width:0"><b>'+esc(o.cust)+'</b><div class="m">'+o.id+' &bull; '+o.tgl+' &bull; '+esc(o.penjual)+'</div>'+(FT==='sm'?chip(o.tt,'Tanda terima'):chip(o.sj,'Surat jalan')+(o.req?chip(o.nota,'Nota konsumen'):''))+'</div><button class="b" onclick="fOpen('+i+')">Buka</button></div>').join('')||'<div class="c m">Tidak ada data.</div>'}
function fOpen(i){PU={k:FT,o:FL[i],from:'f',items:[]};rPU()}
function rPU(){const o=PU.o,sm=PU.k==='sm',bk=!sm,dn=PU.from==='d',
 row=(a,b)=>'<div style="display:flex;justify-content:space-between;gap:8px;padding:4px 0;border-bottom:1px solid #dfe8e0"><span class="m">'+a+'</span><span style="text-align:right">'+b+'</span></div>',
 up=(k,ok,l)=>'<div style="padding:8px 0"><div class="m">'+l+'</div>'+(ok?'<b style="color:#2e5a3d">&#10003; sudah diupload</b> <button class="b2" onclick="delFoto(\''+k+'\')">Hapus foto</button>':pk('upF(\''+k+'\',this)'))+'</div>',
 dl=bk?o.dlock:!!o.nobk,el=bk?!!o.sm:!!o.elock,nt=[];
 if(dl)nt.push(bk?'Ada foto surat jalan/nota di BK dari SM ini, jadi tidak bisa dihapus.':'SM ini sudah punya BK ('+esc(o.nobk)+'), jadi tidak bisa dihapus. Hapus BK-nya dulu.');
 if(el)nt.push(bk?'BK sudah terhubung ke SM, jadi tidak bisa diedit. Hapus lalu buat ulang dari SM.':'BK dari SM ini sudah diupload fotonya, jadi SM tidak bisa diedit.');
 if(bk&&o.sm&&o.sib.length>1&&!dl)nt.push('<b>PERHATIAN:</b> menghapus '+o.id+' juga menghapus BK lain dari SM '+o.sm+': <b>'+esc(o.sib.filter(x=>x!==o.id).join(', '))+'</b>.');
 mdl('<h3 style="margin:0">'+o.id+' | '+esc(o.cust)+'</h3><div class="m">'+esc(o.alamat||'')+'</div>'+row('Tanggal',o.tgl)+row('Penjual',esc(o.penjual))+(sm?row('Perusahaan',esc(o.pt||'-'))+row('Foto nota pink',o.foto?'ada':'-')+row('BK terkait',esc(o.nobk||'-')):row('Asal SM',o.sm?o.sm:(o.wait?'menunggu SM':'-')))+
 '<b style="display:block;margin-top:10px">Barang</b>'+o.items.map(i=>'<div class="m">'+i.qty+' &times; <b>'+esc(i.kode)+'</b> '+esc(dsc(i.kode))+(i.ket?' | '+esc(i.ket):'')+'</div>').join('')+
 '<b style="display:block;margin-top:10px">Upload foto</b>'+(sm?up('tt',o.tt,'Tanda terima admin'):up('sj',o.sj,'Surat jalan')+(o.req?up('nota',o.nota,'Nota konsumen'):'<div class="m" style="padding:8px 0">Nota konsumen: '+(o.nonota?'tidak perlu (SM tanpa nota pink)':(o.wait?'diminta setelah SM diinput':'tidak diwajibkan'))+'</div>'))+
 (sm&&!dn?'<b style="display:block;margin-top:10px">Tanda terima servisan (gambar)</b><div class="q" style="margin:6px 0"><button class="b2" onclick="ttDo(\'send\')">Kirim ulang ke Telegram</button><button class="b2" onclick="ttDo(\'share\')">Bagikan</button><button class="b" onclick="lbOpen(\''+o.id+'\')">Cetak Label</button></div>':'')+
 (bk&&!dn&&o.id.indexOf('BKKS')===0?'<b style="display:block;margin-top:10px">Surat jalan servis (BKKS)</b><div class="q" style="margin:6px 0"><button class="b" onclick="bkDocDo(\'print\')">Print</button><button class="b2" onclick="bkDocDo(\'share\')">Bagikan / simpan PDF</button></div><div class="m">Untuk printer dot matrix: kertas 9.5 x 5.5 in (otomatis 9.5 x 11 in kalau barang banyak).</div>':'')+
 (nt.length&&!dn?'<div style="margin-top:10px;color:#8a5a14;font-size:13px">'+nt.join('<br>')+'</div>':'')+
 '<div class="q" style="margin-top:12px">'+(dn?'':'<button class="b2" style="color:#b3261e"'+(dl?' disabled':'')+' onclick="delIt()">Hapus</button><button class="b2"'+(el?' disabled':'')+' onclick="puEdit()">Edit</button>')+'<button class="b2" style="flex:1" onclick="mdlX()">Tutup</button></div>')}
async function upF(kind,inp){const f=inp.files[0];if(!f)return;const ph=await shrink(f);enq('uploadFoto',[kind,PU.o.id,ph],'Foto '+kind+' '+PU.o.id);PU.o[kind]=true;toast('Foto dikirim di latar belakang.');rPU();rF()}
function delFoto(kind){const o=PU.o,nm={tt:'foto tanda terima admin',sj:'surat jalan',nota:'nota konsumen'}[kind];if(!confirm('Hapus '+nm+' '+o.id+'? Pesan fotonya di Telegram ikut dihapus dan Anda bisa upload ulang.'))return;
 enq('deleteFoto',[kind,o.id],'Hapus foto '+o.id);o[kind]=false;if(PU.from==='d'){const L=DL[DT].rows,i=L.indexOf(o);if(i>=0)L.splice(i,1);rD()}rPU();rF()}
function delIt(){const o=PU.o,id=o.id,bk=PU.k==='bk',sib=bk&&o.sm&&o.sib.length>1?o.sib:null;
 if(!confirm(sib?'PERHATIAN: BK berikut IKUT TERHAPUS: '+sib.filter(x=>x!==id).join(', ')+'. Lanjut menghapus '+sib.join(', ')+'?':'Hapus '+id+'? Stok rusak ikut dikoreksi dan pesan Telegramnya dihapus. Tidak bisa dibatalkan.'))return;
 enq(bk?'deleteBK':'deleteSM',[id],'Hapus '+id);FL=FL.filter(x=>!(sib?sib.indexOf(x.id)>=0:x.id===id));mdlX();rF();toast('Penghapusan dikirim di latar belakang.')}
async function ttDo(m){const id=PU.o.id;try{const img=ttImage(await rd('ttInfo',[id]));if(m==='send'){enq('uploadTT',[id,img],'Tanda terima '+id);toast('Tanda terima dikirim ke Telegram.')}else shareDataUrl(img,id+'-tanda-terima.png')}catch(e){toast(e.message)}}
async function bkDocDo(m){try{const d=await rd('bkDoc',[PU.o.id]);m==='print'?printHtml(d.html):shareB64(d.pdf,d.name)}catch(e){toast(e.message)}}
/* ---- Edit SM / BK ---- */
function puEdit(){const o=PU.o,sm=PU.k==='sm',P=(D.penjuals||[]).slice(),PL=(D.perusahaan||[]).slice();if(P.indexOf(o.penjual)<0)P.push(o.penjual);if(o.pt&&PL.indexOf(o.pt)<0)PL.push(o.pt);
 PU.items=o.items.map(i=>({k:i.kode,q:i.qty,t:i.ket||''}));PU.lock=sm&&!!o.nobk;
 mdl('<h3 style="margin:0">Edit '+o.id+'</h3><label>Customer</label><input id="edC" list="dlc" value="'+esc(o.cust)+'"'+(o.sm||o.nobk?' disabled':'')+'><datalist id="dlc">'+(D.customers||[]).map(c=>'<option value="'+esc(c)+'">').join('')+'</datalist><label>Penjual</label><select id="edP">'+P.map(p=>'<option'+(p===o.penjual?' selected':'')+'>'+esc(p)+'</option>').join('')+'</select>'+(sm?'<label>Nama perusahaan</label><select id="edPT">'+PL.map(p=>'<option'+(p===o.pt?' selected':'')+'>'+esc(p)+'</option>').join('')+'</select>':'')+
 '<div id="edI"></div>'+(PU.lock?'':'<label>Tambah barang</label><input id="edS" placeholder="Cari kode atau nama barang" oninput="edFind()" autocomplete="off"><div id="edR"></div>')+'<div class="q" style="margin-top:12px"><button class="b2" onclick="rPU()">Batal</button><button class="b" style="flex:1" onclick="edSave()">Simpan</button></div>');rEd()}
function rEd(){const L=PU.lock,sm=PU.k==='sm';$('#edI').innerHTML=(L?'<div style="color:#8a5a14;font-size:13px;margin-top:8px">SM ini sudah punya BK: barang dan jumlah dikunci, hanya keterangan, penjual, dan perusahaan yang bisa diubah.</div>':'')+PU.items.map((x,i)=>'<div class="r" style="flex-wrap:wrap"><div><b>'+esc(x.k)+'</b><div class="m">'+esc(dsc(x.k))+'</div></div><div class="q">'+(L?'<span>'+x.q+' pcs</span>':'<button class="b2" onclick="edQ('+i+','+(x.q-1)+')">-</button><input type="number" inputmode="numeric" value="'+x.q+'" onchange="edQ('+i+',this.value)"><button class="b2" onclick="edQ('+i+','+(x.q+1)+')">+</button><button class="b2" onclick="PU.items.splice('+i+',1);rEd()">Hapus</button>')+'</div>'+(sm?'<input style="flex-basis:100%" placeholder="Keterangan rusak / SN" value="'+esc(x.t)+'" onchange="PU.items['+i+'].t=this.value.trim()">':'')+'</div>').join('')}
function edQ(i,v){PU.items[i].q=Math.max(1,Math.floor(+v||1));rEd()}
function edFind(){const q=$('#edS').value.toLowerCase().trim(),h=new Set(PU.items.map(i=>i.k));$('#edR').innerHTML=!q?'':D.items.map((i,n)=>[i,n]).filter(a=>!h.has(a[0][0])&&(a[0][0]+' '+a[0][1]).toLowerCase().includes(q)).slice(0,8).map(a=>'<div class="r"><div><b>'+esc(a[0][0])+'</b><div class="m">'+esc(a[0][1])+'</div></div><button class="b" onclick="edAdd('+a[1]+')">Tambah</button></div>').join('')||'<div class="m">Tidak ditemukan.</div>'}
function edAdd(n){PU.items.push({k:D.items[n][0],q:1,t:''});$('#edS').value='';$('#edR').innerHTML='';rEd()}
function edSave(){if(!PU.items.length)return toast('Minimal satu item. Untuk membatalkan, gunakan Hapus.');const sm=PU.k==='sm';
 enq(sm?'editSM':'editBK',[PU.o.id,{customer:$('#edC').value.trim(),penjual:$('#edP').value,perusahaan:sm?$('#edPT').value:'',items:PU.items.map(x=>({kode:x.k,qty:x.q,ket:x.t}))}],'Edit '+PU.o.id);mdlX();toast('Perubahan dikirim di latar belakang.')}
/* ---- List Selesai ---- */
function dTab(t){DT=t;$('#dsm').className=t==='sm'?'b':'b2';$('#dbk').className=t==='bk'?'b':'b2';rD();dLoad(true)}
function dLoad(reset){const k=DT,st=DL[k],q=$('#dq').value;
 if(reset)cread('adminDone',[k,q,0],r=>{if(k!==DT)return;st.rows=r.rows;st.more=r.more;rD()});
 else rd('adminDone',[k,q,st.rows.length]).then(r=>{st.rows=st.rows.concat(r.rows);st.more=r.more;rD()}).catch(e=>toast(e.message))}
function rD(){const st=DL[DT];$('#dc').textContent='Menampilkan '+st.rows.length+' data yang sudah beres (terbaru dulu)'+(st.more?', masih ada data lama':'');
 $('#dl').innerHTML=st.rows.map((o,i)=>'<div class="c" style="display:flex;gap:8px;align-items:center"><div style="flex:1;min-width:0"><b>'+esc(o.cust)+'</b><div class="m">'+o.id+' &bull; '+o.tgl+' &bull; '+esc(o.penjual)+'</div>'+(DT==='sm'?chip(1,'Tanda terima admin'):chip(1,'Surat jalan')+(o.req?chip(1,'Nota konsumen'):''))+'</div><button class="b" onclick="dOpen('+i+')">Buka</button></div>').join('')||'<div class="c m">Belum ada data yang beres.</div>';$('#dmore').hidden=!st.more}
function dOpen(i){PU={k:DT,o:DL[DT].rows[i],from:'d',items:[]};rPU()}
