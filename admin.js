const UI=`<aside id="side"><div class="brand"><i class="bi bi-shield-check"></i><span class="lbl">Admin</span></div>
 <a class="nl active" data-t="ph" title="Upload Foto" onclick="go('ph')"><i class="bi bi-camera"></i><span class="lbl">Upload Foto</span><span class="badge rounded-pill lbl" id="n3"></span></a>
 <a class="nl" data-t="dn" title="List Selesai" onclick="go('dn')"><i class="bi bi-check2-all"></i><span class="lbl">List Selesai</span></a>
 <a class="nl" data-t="kv" title="Kirim Vendor" onclick="kvTog()" style="cursor:pointer"><i class="bi bi-truck"></i><span class="lbl">Kirim Vendor</span><i class="bi bi-chevron-down ms-auto lbl" id="kvc"></i></a>
 <div id="kvsub" hidden style="padding-left:14px">
  <a class="nl" data-t="ki" title="Input Kirim Vendor" onclick="go('ki')"><i class="bi bi-plus-circle"></i><span class="lbl">Input Kirim Vendor</span></a>
  <a class="nl" data-t="kl" title="List Kirim Vendor" onclick="go('kl')"><i class="bi bi-list-ul"></i><span class="lbl">List Kirim Vendor</span></a>
 </div>
 <a class="nl" data-t="sv" title="Servisan Kirim Vendor" onclick="svTog()" style="cursor:pointer"><i class="bi bi-arrow-left-right"></i><span class="lbl">Servisan Kirim Vendor</span><i class="bi bi-chevron-down ms-auto lbl" id="svc"></i></a>
 <div id="svsub" hidden style="padding-left:14px">
  <a class="nl" data-t="sk" title="Kirim Servisan ke Vendor" onclick="go('sk')"><i class="bi bi-send"></i><span class="lbl">Kirim Servisan ke Vendor</span></a>
  <a class="nl" data-t="st" title="Terima Servisan dari Vendor" onclick="go('st')"><i class="bi bi-box-arrow-in-down"></i><span class="lbl">Terima Servisan dari Vendor</span></a>
 </div>
 <a class="nl" data-t="pr" title="Printer Label" onclick="go('pr')"><i class="bi bi-printer"></i><span class="lbl">Printer Label<small class="sub">(Pengaturan &amp; tes cetak)</small></span></a>
 <a class="nl" data-t="q" title="Antrean kirim" onclick="go('q')"><i class="bi bi-cloud-arrow-up"></i><span class="lbl">Antrean<small class="sub">(Menunggu terkirim)</small></span><span class="badge rounded-pill lbl" id="nq"></span></a>
 <div class="side-ft"><div class="px-3 pb-1 small lbl" id="ver" style="opacity:.55"></div><div class="d-flex align-items-center gap-2 px-3 pb-2" title="Mode: Admin"><i class="bi bi-person-gear fs-5"></i><b class="lbl">Admin</b></div><a class="nl" title="Keluar" onclick="logout()"><i class="bi bi-box-arrow-left"></i><span class="lbl">Keluar</span></a></div>
</aside>
<main>
<div class="top"><button class="btn btn-light" onclick="side()"><i class="bi bi-list fs-5"></i></button><h1 id="pt">Upload Foto</h1><span class="small text-muted text-nowrap" id="qs"></span><button class="btn btn-light" onclick="bgRefresh()"><i class="bi bi-arrow-clockwise"></i></button></div>
<div class="pg">
<section id="ph"><div class="btn-group w-100 mb-2"><button id="tsm" class="btn btn-primary" onclick="setTab('sm')">Servisan Masuk <span class="badge text-bg-light" id="cs"></span></button><button id="tbk" class="btn btn-outline-primary" onclick="setTab('bk')">Bagus Keluar <span class="badge text-bg-light" id="cb"></span></button></div>
<div class="row g-2 mb-2"><div class="col-12"><input id="aq" class="form-control" placeholder="Cari nomor atau customer" oninput="clearTimeout(aList.h);aList.h=setTimeout(aList,400)"></div></div>
<div class="scr" id="al"></div></section>
<section id="dn" hidden>
 <div class="btn-group w-100 mb-2"><button id="dtsm" class="btn btn-primary" onclick="dTab('sm')">Servisan Masuk</button><button id="dtbk" class="btn btn-outline-primary" onclick="dTab('bk')">Bagus Keluar</button></div>
 <div class="d-flex gap-2 mb-2"><input id="dq" class="form-control" placeholder="Cari nomor atau customer" onkeydown="if(event.key==='Enter')dLoad(true)"><button class="btn btn-primary" onclick="dLoad(true)">Cari</button></div>
 <div class="small text-muted mb-2" id="dc"></div>
 <div class="scr"><div id="dl"></div><button id="dmore" class="btn btn-outline-secondary w-100 my-2" onclick="dLoad(false)">Muat 10 berikutnya</button></div>
</section>
<section id="ki" hidden>
 <div id="k1" class="panel"><label class="form-label fw-semibold">Vendor</label><div class="position-relative"><input id="kv_v" class="form-control" placeholder="Ketik atau pilih vendor" oninput="kvFind()" onkeydown="if(event.key==='Enter')kvEnter()" autocomplete="off"><div id="kv_r" class="list-group position-absolute w-100 shadow" style="z-index:10;max-height:240px;overflow:auto"></div></div>
  <div id="kv_a" class="addr mt-2"></div>
  <label class="form-label fw-semibold mt-3">Ekspedisi</label>${eksBox('kv_e','')}
  <label class="form-label fw-semibold mt-3">Total koli</label><input id="kv_k" type="number" inputmode="numeric" min="0" class="form-control" placeholder="Opsional" oninput="kC1()">
  <button id="kv_n" class="btn btn-primary w-100 mt-3" onclick="kvNext()" disabled>Lanjut ke barang</button></div>
 <div id="k2" hidden>
  <div class="panel mb-2 p-2"><div class="d-flex gap-2"><input id="kiq" class="form-control" placeholder="Cari kode atau nama barang" oninput="klim=30;rKCat()" autocomplete="off"><button class="btn btn-light text-nowrap" onclick="kStep(1)"><i class="bi bi-truck"></i> Ubah</button></div>
   <div class="d-flex align-items-center gap-2 mt-1"><div class="form-check form-switch mb-0"><input class="form-check-input" type="checkbox" id="kro" checked onchange="klim=30;rKCat()"><label class="form-check-label small" for="kro">Hanya yang ada stok rusak</label></div><span class="small text-muted text-truncate ms-auto" id="kcs"></span></div></div>
  <div class="scr"><div class="row row-cols-1 g-1" id="kig"></div><button id="kim" class="btn btn-outline-secondary w-100 mt-3" onclick="klim+=30;rKCat()"></button></div>
  <div class="panel d-flex align-items-center gap-2 mt-2"><span class="me-auto small" id="kcn"></span><label class="btn btn-outline-secondary mb-0"><i class="bi bi-filetype-csv"></i> Import<input type="file" accept=".csv,.txt,text/csv" hidden onchange="kImp(this)"></label><button class="btn btn-primary" id="ktc" onclick="kStep(3)">Keranjang <i class="bi bi-arrow-right"></i></button></div></div>
 <div id="k3" hidden><div class="d-flex align-items-center mb-2"><div class="me-auto" style="min-width:0"><b>Keranjang kirim vendor</b><div class="small text-muted text-truncate" id="kcs3"></div></div><button class="btn btn-sm btn-light" onclick="kStep(2)"><i class="bi bi-plus-lg"></i> Tambah barang</button></div>
  <div class="scr"><div id="kcart"></div></div>
  <div class="panel d-flex align-items-center gap-2 mt-2"><span class="me-auto small" id="kcn3"></span><label class="btn btn-outline-secondary mb-0"><i class="bi bi-filetype-csv"></i> Import<input type="file" accept=".csv,.txt,text/csv" hidden onchange="kImp(this)"></label><button class="btn btn-primary" id="ksv" onclick="kSave()">Simpan</button></div></div>
</section>
<section id="kl" hidden><div class="d-flex gap-2 mb-2"><input id="klq" class="form-control" placeholder="Cari nomor KV atau vendor" onkeydown="if(event.key==='Enter')kList()"><button class="btn btn-primary" onclick="kList()">Cari</button></div><div class="scr" id="klL"></div></section>
<section id="sk" hidden><div class="panel"><label class="form-label fw-semibold">Vendor</label><select id="sk_v" class="form-select" onchange="skOpen()"></select><div class="small text-muted mt-2">Pilih vendor, lalu scan label barang servisan yang dikirim satu per satu. Ekspedisi otomatis "Ambil", total koli mengikuti jumlah unit yang di-scan.</div><button class="btn btn-primary w-100 mt-3" onclick="skOpen()"><i class="bi bi-qr-code-scan"></i> Buka scan</button></div></section>
<section id="st" hidden><div class="panel"><div id="stB"></div><label class="form-label fw-semibold mt-3">Foto surat jalan dari vendor <span class="text-danger">*</span></label><div class="d-flex gap-2" id="stpb"></div><img id="stpv" class="img-fluid rounded mt-2" hidden style="max-height:200px"></div><button id="stGo" class="btn btn-primary w-100 mt-2" onclick="stSave()" disabled>Simpan</button></section>
<section id="pr" hidden><div class="panel"><div class="fw-semibold mb-1">Printer label thermal (50 x 30 mm)</div><div class="small text-muted mb-2" id="prN">Belum tersambung.</div><div id="prL" class="mb-2"></div>
 <button class="btn btn-primary w-100 mb-3" onclick="prAdd()"><i class="bi bi-plus-circle"></i> Tambah printer baru</button>
 <label class="form-label fw-semibold">Bahasa perintah</label><select id="plL" class="form-select mb-2"><option value="tspl">TSPL</option><option value="esc">ESC/POS</option></select>
 <div class="form-check mb-3"><input class="form-check-input" type="checkbox" id="plI"><label class="form-check-label small" for="plI">Warna terbalik (aktifkan kalau hasil cetak hitam semua / kosong)</label></div>
 <div class="d-flex gap-2"><button class="btn btn-outline-primary flex-fill" onclick="plSave(0)">Simpan</button><button class="btn btn-primary flex-fill" onclick="plSave(1)">Simpan &amp; tes cetak</button></div>
 <div id="prS" class="small text-muted mt-2"></div><div class="small text-muted mt-3">Printer harus Bluetooth LE dan Chrome di Android. Printer yang sudah pernah dipilih diingat dan tersambung otomatis saat mencetak. Kalau hasil tes tidak sesuai, ganti bahasa perintah atau warna terbalik lalu tes lagi.</div></div></section>
<section id="qpg" hidden><div class="text-muted small mb-2">Simpan, edit, hapus, dan upload foto berjalan di latar belakang. Kalau offline, otomatis dikirim saat internet kembali.</div><div id="qL"></div></section>
</div></main>
<datalist id="dlc"></datalist>
<div class="modal fade" id="vm" tabindex="-1"><div class="modal-dialog modal-dialog-centered"><div class="modal-content"><div class="modal-header"><div><h5 class="modal-title">Vendor baru</h5><div class="small text-muted" id="vmN"></div></div><button class="btn-close" data-bs-dismiss="modal"></button></div><div class="modal-body"><label class="form-label fw-semibold">No. HP vendor <span class="text-danger">*</span></label><input id="vm_h" type="tel" inputmode="tel" class="form-control" placeholder="08xxxxxxxxxx"><label class="form-label fw-semibold mt-3">Alamat vendor <span class="text-danger">*</span></label><textarea id="vm_a" class="form-control" rows="3" placeholder="Alamat lengkap vendor"></textarea></div><div class="modal-footer"><button class="btn btn-light" data-bs-dismiss="modal">Batal</button><button class="btn btn-primary" onclick="vmSave()">Simpan vendor</button></div></div></div></div>
<div class="modal fade" id="pu" tabindex="-1"><div class="modal-dialog modal-dialog-centered modal-fullscreen-sm-down modal-dialog-scrollable"><div class="modal-content"><div class="modal-header"><div><h5 class="modal-title" id="puT"></h5><div class="small text-muted" id="puS"></div></div><button class="btn-close" data-bs-dismiss="modal"></button></div><div class="modal-body" id="puB"></div><div class="modal-footer" id="puF"></div></div></div></div>
<div class="modal fade" id="kqm" tabindex="-1"><div class="modal-dialog modal-dialog-centered"><div class="modal-content"><div class="modal-header"><div><h6 class="modal-title" id="kqT"></h6><div class="small text-muted" id="kqK"></div></div><button class="btn-close" data-bs-dismiss="modal"></button></div>
<div class="modal-body"><label class="form-label small mb-1">Jumlah (pcs)</label><div class="input-group mb-2"><button class="btn btn-outline-secondary" onclick="kqSet(+$('#kq_q').value-1)">&minus;</button><input id="kq_q" type="number" inputmode="numeric" min="1" value="1" class="form-control text-center"><button class="btn btn-outline-secondary" onclick="kqSet(+$('#kq_q').value+1)">+</button></div><button id="kq_all" class="btn btn-sm btn-outline-secondary" onclick="kqSet(kqMax)"></button></div>
<div class="modal-footer"><button class="btn btn-primary w-100" onclick="kqAdd()"><i class="bi bi-cart-plus"></i> Tambah ke keranjang</button></div></div></div></div>
<div class="modal fade" id="kd" tabindex="-1"><div class="modal-dialog modal-dialog-centered"><div class="modal-content"><div class="modal-body text-center py-4 position-relative"><button type="button" class="btn-close position-absolute top-0 end-0 m-3" data-bs-dismiss="modal" aria-label="Tutup"></button><i class="bi bi-check-circle text-success" style="font-size:2.5rem"></i><h5 class="mt-2" id="kdT"></h5><div class="text-muted small mb-3" id="kdS"></div><button class="btn btn-primary w-100 mb-2" onclick="printHtml(KD.html)"><i class="bi bi-printer"></i> Print surat jalan</button><button class="btn btn-outline-primary w-100 mb-2" onclick="shareB64(KD.pdf,KD.name)"><i class="bi bi-share"></i> Bagikan / simpan PDF</button><button class="btn btn-light w-100" data-bs-dismiss="modal">Tutup</button></div></div></div></div>
<div class="modal fade" id="kp" tabindex="-1"><div class="modal-dialog modal-dialog-centered modal-fullscreen-sm-down modal-dialog-scrollable"><div class="modal-content"><div class="modal-header"><div><h5 class="modal-title" id="kpT"></h5><div class="small text-muted" id="kpS"></div></div><button class="btn-close" data-bs-dismiss="modal"></button></div><div class="modal-body" id="kpB"></div><div class="modal-footer" id="kpF"></div></div></div></div>
<div class="modal fade" id="skmd" tabindex="-1" data-bs-backdrop="static"><div class="modal-dialog modal-dialog-centered modal-fullscreen-sm-down modal-dialog-scrollable"><div class="modal-content"><div class="modal-header"><div><h5 class="modal-title" id="skT"></h5><div class="small text-muted">Scan label satu per satu, lalu foto tanda terima.</div></div><button class="btn-close" data-bs-dismiss="modal"></button></div><div class="modal-body" id="skB"></div><div class="modal-footer"><button class="btn btn-light" data-bs-dismiss="modal">Tutup</button><button class="btn btn-primary" id="skGo" onclick="skSave()" disabled>Simpan</button></div></div></div></div>
<div class="modal fade" id="lb" tabindex="-1"><div class="modal-dialog modal-dialog-centered modal-fullscreen-sm-down modal-dialog-scrollable"><div class="modal-content"><div class="modal-header"><div><h5 class="modal-title" id="lbT"></h5><div class="small text-muted">Satu label per unit. Hapus centang untuk unit yang tidak perlu.</div></div><button class="btn-close" data-bs-dismiss="modal"></button></div><div class="modal-body"><div id="lbL" class="small text-muted">Menyiapkan unit...</div><div id="lbS" class="small text-muted mt-2"></div>
</div>
<div class="modal-footer"><span class="small text-muted me-auto">Atur printer di menu Printer Label.</span><button class="btn btn-primary" id="lbGo" onclick="lbGo()">Cetak</button></div></div></div></div>`;
let NEWV=[],EKS=[],VM=null,vmM,LS={sm:[],bk:[]},TAB='sm',PU=null,puM,UN=[],KC={v:'',a:'',ek:'',kl:'',items:[],units:[]},klim=30,kaid=null,kqMax=0,kqM,kdM,kpM,KD=null,KP=null,KL=[],TC={vendor:'',units:[],items:[],photo:''},SC=null,scM,lbM,LBL={sm:'',units:[],sel:{}},PRN=null,QRL=null,DT='sm',DL={sm:{rows:[],more:false},bk:{rows:[],more:false}};const desc={};
const rusak=k=>(D.rusak&&D.rusak[k])||0;
function init(){$('#app').innerHTML=UI;$('#skmd').addEventListener('hidden.bs.modal',()=>{scOff('sk');SKOP=false;draftSave()});$('#skmd').addEventListener('shown.bs.modal',()=>{SKOP=true;draftSave()});verCheck(D);onData();qBadge();bgRefresh();pump();restoreDraft();setInterval(()=>{if(!document.hidden)uLoad()},45000)}
function onData(){D.items.forEach(i=>desc[i[0]]=i[1]);NEWV=NEWV.filter(v=>!D.vendors.some(x=>x.n===v.n));NEWV.forEach(v=>D.vendors.push(v));kInit();$('#dlc').innerHTML=D.customers.map(c=>'<option value="'+esc(c)+'">').join('');cnts();if(!$('#ph').hidden)aList();if(!$('#k2').hidden)rKCat();if(!$('#k3').hidden)rKCart();uLoad();eLoad();skFill()}
function uLoad(){cread('unitActive',[],r=>{UN=r})}
const aRef=()=>{if(!$('#ph').hidden)aList();if(!$('#dn').hidden)dLoad(true)};
['uploadFoto','deleteFoto','editBK','deleteSM','deleteBK'].forEach(f=>HOOK[f]=aRef);
HOOK.editSM=r=>{if(r&&r.tt)enq('uploadTT',[r.tt.id,ttImage(r.tt)],'Tanda terima '+r.tt.id);aRef()};
const TTL={ph:'Upload Foto',dn:'List Selesai',ki:'Input Kirim Vendor',kl:'List Kirim Vendor',sk:'Kirim Servisan ke Vendor',st:'Terima Servisan dari Vendor',pr:'Printer Label',q:'Antrean'};
function go(t){document.querySelectorAll('.nl').forEach(a=>a.classList.toggle('active',a.dataset.t===t));['ph','dn','ki','kl','sk','st','pr','q'].forEach(s=>$('#'+(s==='q'?'qpg':s)).hidden=s!==t);$('#pt').textContent=TTL[t];if(t==='ki'||t==='kl')kvSub(true);if(t==='kl')kList();if(t==='dn')dLoad(true);if(t==='ph')aList();scOff('st');scOff('sk');if(t==='sk')skFill();if(t==='st')stInit();if(t==='sk'||t==='st')svSub(true);if(t==='pr')plLoad();if(t==='q')rQ();document.body.classList.remove('so')}
function kvSub(s){$('#kvsub').hidden=!s;$('#kvc').className='bi ms-auto lbl bi-chevron-'+(s?'up':'down')}
function kvTog(){kvSub($('#kvsub').hidden)}
function svSub(s){$('#svsub').hidden=!s;$('#svc').className='bi ms-auto lbl bi-chevron-'+(s?'up':'down')}
function svTog(){svSub($('#svsub').hidden)}
/* ---- Upload Foto: daftar SM / BK, detail + upload + edit + hapus di popup ---- */
function cnts(){$('#cs').textContent=D.cnt.sm||'';$('#cb').textContent=D.cnt.bk||'';$('#n3').textContent=(D.cnt.sm+D.cnt.bk)||''}
function setTab(t){TAB=t;['sm','bk'].forEach(x=>$('#t'+x).className='btn '+(x===t?'btn-primary':'btn-outline-primary'));rA();aList()}
function aList(){const k=TAB;cread('adminList',[k,$('#aq').value,false],r=>{if(k!==TAB)return;LS[k]=r;rA()})}
const chip=(ok,l)=>'<span class="chip '+(ok?'g':'r')+'">'+l+'</span>';
function rA(){cnts();$('#al').innerHTML=LS[TAB].map((o,i)=>'<div class="itm d-flex align-items-center gap-2"><div class="flex-grow-1" style="min-width:0"><div class="fw-semibold text-truncate">'+esc(o.cust)+'</div><div class="meta">'+o.id+' &bull; '+o.tgl+' &bull; '+esc(o.penjual)+'</div><div class="d-flex flex-wrap gap-1 mt-1">'+(TAB==='sm'?chip(o.tt,'Tanda terima'):chip(o.sj,'Surat jalan')+(o.req?chip(o.nota,'Nota konsumen'):''))+'</div></div><button class="btn btn-primary btn-sm" onclick="puOpen('+i+')">Buka</button></div>').join('')||'<div class="text-center text-muted py-4">Tidak ada data.</div>'}
function puOpen(i){PU={k:TAB,o:LS[TAB][i],items:[],from:'ph'};puM=puM||new bootstrap.Modal($('#pu'));rPU();puM.show()}
function rPU(){const o=PU.o,sm=PU.k==='sm',row=(a,b)=>'<div class="d-flex justify-content-between py-1 border-bottom"><span class="text-muted">'+a+'</span><span class="text-end">'+b+'</span></div>',
 up=(k,ok,l)=>'<div class="py-2"><div class="small text-muted mb-1">'+l+'</div>'+(ok?'<span class="chip g"><i class="bi bi-check2"></i> sudah diupload</span> <button class="btn btn-sm btn-outline-danger" onclick="delFoto(\''+k+'\')"><i class="bi bi-trash"></i> Hapus foto</button>':pickBtns('upF(\''+k+'\',this)','btn-sm btn-primary'))+'</div>';
 $('#puT').textContent=o.id+' | '+o.cust;$('#puS').textContent=o.alamat||'';
 $('#puB').innerHTML=row('Tanggal',o.tgl)+row('Penjual',esc(o.penjual))+(sm?row('Perusahaan',esc(o.pt||'-')):'')+(sm?row('Foto nota pink',o.foto?'ada':'-')+row('BK terkait',esc(o.nobk||'-')):row('Asal SM',o.sm?o.sm:(o.wait?'menunggu SM':'-')))+
  '<div class="fw-semibold mt-3 mb-1">Barang</div>'+o.items.map(i=>'<div class="small">'+i.qty+' &times; <b>'+esc(i.kode)+'</b> <span class="text-muted">'+esc(desc[i.kode]||'')+(i.ket?' | '+esc(i.ket):'')+'</span></div>').join('')+
  '<div class="fw-semibold mt-3">Upload foto</div>'+(sm?up('tt',o.tt,'Tanda terima admin'):up('sj',o.sj,'Surat jalan')+(o.req?up('nota',o.nota,'Nota konsumen'):'<div class="py-2 small text-muted">Nota konsumen: '+(o.nonota?'tidak perlu (SM tanpa nota pink)':(o.wait?'diminta setelah SM diinput':'tidak diwajibkan'))+'</div>'));
 const dn=PU.from==='dn',bk=PU.k==='bk',dl=bk?o.dlock:!!o.nobk,el=bk?!!o.sm:!!o.elock,nt=[];
 if(dl)nt.push(bk?'Ada foto surat jalan/nota di BK dari SM ini, jadi tidak bisa dihapus.':'SM ini sudah punya BK ('+esc(o.nobk)+'), jadi tidak bisa dihapus. Hapus BK-nya dulu.');
 if(el)nt.push(bk?'BK sudah terhubung ke SM, jadi tidak bisa diedit. Hapus lalu buat ulang dari SM.':'BK dari SM ini sudah diupload fotonya (surat jalan/nota), jadi SM tidak bisa diedit. Kalau perlu koreksi, hapus dulu foto BK-nya.');
 if(bk&&o.sm&&o.sib.length>1&&!dl)nt.push('<b>PERHATIAN:</b> menghapus '+o.id+' juga akan menghapus BK ini dari SM '+o.sm+': <b>'+esc(o.sib.filter(x=>x!==o.id).join(', '))+'</b>. SM kembali "belum diproses".');
 if(!bk&&!dn)$('#puB').insertAdjacentHTML('beforeend','<div class="fw-semibold mt-3">Tanda terima servisan (gambar)</div><div class="py-2"><button class="btn btn-sm btn-outline-primary" onclick="ttDo(\'send\')">Kirim ulang ke Telegram</button> <button class="btn btn-sm btn-outline-secondary" onclick="ttDo(\'share\')">Bagikan</button></div><div class="fw-semibold mt-2">Label barang servis</div><div class="py-2"><button class="btn btn-primary" onclick="lbOpen()"><i class="bi bi-upc-scan"></i> Cetak label</button></div>');
 if(bk&&!dn&&String(o.id).indexOf('BKKS')===0)$('#puB').insertAdjacentHTML('beforeend','<div class="fw-semibold mt-3">Surat jalan servis (BKKS)</div><div class="d-flex gap-2 mt-1"><button class="btn btn-primary" onclick="bkDoc(\'print\')"><i class="bi bi-printer"></i> Print</button><button class="btn btn-outline-primary" onclick="bkDoc(\'share\')"><i class="bi bi-share"></i> Bagikan / simpan PDF</button></div><div class="small text-muted mt-1">Kolom Keterangan / SN berisi keterangan dari input SM. Tulis SN di kolom ini. Untuk printer dot matrix: kertas 9.5 x 5.5 in (otomatis 9.5 x 11 in kalau barang banyak).</div>');
 if(nt.length&&!dn)$('#puB').insertAdjacentHTML('beforeend','<div class="alert alert-'+(bk&&o.sm&&o.sib.length>1&&!dl?'danger':'warning')+' py-2 small mt-3 mb-0">'+nt.join('<br>')+'</div>');
 $('#puF').innerHTML=dn?'<button class="btn btn-light" data-bs-dismiss="modal">Tutup</button>':'<button class="btn btn-outline-danger me-auto"'+(dl?' disabled':'')+' onclick="delIt()"><i class="bi bi-trash"></i> Hapus</button><button class="btn btn-outline-secondary"'+(el?' disabled':'')+' onclick="puEdit()"><i class="bi bi-pencil"></i> Edit</button><button class="btn btn-light" data-bs-dismiss="modal">Tutup</button>'}
async function upF(kind,inp){const f=inp.files[0];if(!f)return;const ph=await shrink(f);enq('uploadFoto',[kind,PU.o.id,ph],'Foto '+kind+' '+PU.o.id);PU.o[kind]=true;toast('Foto dikirim di latar belakang.');
 if(PU.k==='sm'?PU.o.tt:(PU.o.sj&&(!PU.o.req||PU.o.nota)))D.cnt[PU.k]=Math.max(0,D.cnt[PU.k]-1);rPU();rA()}
function puEdit(){const o=PU.o,P=D.penjuals.slice();if(P.indexOf(o.penjual)<0)P.push(o.penjual);const PL=(D.perusahaan||[]).slice();if(o.pt&&PL.indexOf(o.pt)<0)PL.push(o.pt);PU.items=o.items.map(i=>({k:i.kode,q:i.qty,t:i.ket||''}));PU.lock=PU.k==='sm'&&!!o.nobk;
 $('#puB').innerHTML='<label class="form-label small mb-1">Customer</label><input id="edC" list="dlc" class="form-control mb-2" value="'+esc(o.cust)+'"'+(o.sm||o.nobk?' disabled':'')+'><label class="form-label small mb-1">Penjual</label><select id="edP" class="form-select mb-3">'+P.map(p=>'<option'+(p===o.penjual?' selected':'')+'>'+esc(p)+'</option>').join('')+'</select>'+(PU.k==='sm'?'<label class="form-label small mb-1">Nama perusahaan</label><select id="edPT" class="form-select mb-3">'+PL.map(p=>'<option'+(p===o.pt?' selected':'')+'>'+esc(p)+'</option>').join('')+'</select>'+(D.perOk?'<div class="small text-muted mb-3">'+(D.perusahaan||[]).length+' nama terbaca dari ListLainLain!F2:F</div>':'<div class="small text-danger mb-3">Tidak ada nama terbaca di ListLainLain!F2:F, jadi hanya PD NANDO TEKNIK yang tersedia. Isi kolom F lalu muat ulang halaman.</div>'):'')+'<div id="edI"></div>';rEd();
 $('#puF').innerHTML='<button class="btn btn-light" onclick="rPU()">Batal</button><button class="btn btn-primary" onclick="edSave()">Simpan</button>'}
function rEd(){SRC.edS={pick:'',get:()=>{const h=new Set(PU.items.map(i=>i.k));return D.items.filter(i=>!h.has(i[0])).map(i=>[i[0],i[1],''])}};const L=PU.lock;
 $('#edI').innerHTML=(L?'<div class="alert alert-warning py-2 small">SM ini sudah punya BK: barang dan jumlah dikunci, hanya keterangan, penjual, dan nama perusahaan yang bisa diubah.</div>':'')+PU.items.map((x,i)=>'<div class="itm"><div class="d-flex justify-content-between"><div><b>'+esc(x.k)+'</b><div class="small text-muted">'+esc(desc[x.k]||'')+'</div></div>'+(L?'':'<button class="btn btn-outline-danger btn-sm align-self-start" onclick="PU.items.splice('+i+',1);rEd()"><i class="bi bi-trash"></i></button>')+'</div><div class="d-flex gap-2 mt-2">'+(L?'<span class="chip g align-self-center">'+x.q+' pcs</span>':'<div class="input-group" style="max-width:150px"><button class="btn btn-outline-secondary" onclick="edQ('+i+','+(x.q-1)+')">&minus;</button><input type="number" inputmode="numeric" class="form-control text-center" value="'+x.q+'" onchange="edQ('+i+',this.value)"><button class="btn btn-outline-secondary" onclick="edQ('+i+','+(x.q+1)+')">+</button></div>')+(PU.k==='sm'?'<input class="form-control" placeholder="Keterangan rusak" value="'+esc(x.t)+'" onchange="PU.items['+i+'].t=this.value.trim()">':'')+'</div></div>').join('')+
 (L?'':'<div class="itm" style="background:var(--s1)"><div class="small fw-semibold mb-1">Tambah barang</div>'+srchBox('edS','Ketik kode atau nama barang')+'<div class="d-flex gap-2 mt-2"><input id="edN" type="number" inputmode="numeric" min="1" value="1" class="form-control text-center" style="max-width:90px"><button class="btn btn-primary flex-fill" onclick="edAdd()">Tambah</button></div></div>')}
function edQ(i,v){PU.items[i].q=Math.max(1,Math.floor(+v||1));rEd()}
function edAdd(){const k=SRC.edS.pick;if(!k)return toast('Cari dan pilih barang dulu.');PU.items.push({k:k,q:Math.max(1,Math.floor(+$('#edN').value||1)),t:''});rEd()}
function edSave(){if(!PU.items.length)return toast('Minimal satu item. Untuk membatalkan, gunakan Hapus.');const sm=PU.k==='sm';
 enq(sm?'editSM':'editBK',[PU.o.id,{customer:$('#edC').value.trim(),penjual:$('#edP').value,perusahaan:sm?$('#edPT').value:'',items:PU.items.map(x=>({kode:x.k,qty:x.q,ket:x.t}))}],'Edit '+PU.o.id);puM.hide();toast('Perubahan dikirim di latar belakang.')}
async function ttDo(m){const id=PU.o.id;try{const img=ttImage(await rd('ttInfo',[id]));if(m==='send'){enq('uploadTT',[id,img],'Tanda terima '+id);toast('Tanda terima dikirim ke Telegram.')}else shareDataUrl(img,id+'-tanda-terima.png')}catch(e){toast(e.message)}}
async function bkDoc(m){try{const d=await rd('bkDoc',[PU.o.id]);m==='print'?printHtml(d.html):shareB64(d.pdf,d.name)}catch(e){toast(e.message)}}
function delIt(){const o=PU.o,id=o.id,bk=PU.k==='bk',sib=bk&&o.sm&&o.sib.length>1?o.sib:null;
 if(!confirm(sib?'PERHATIAN: BK berikut IKUT TERHAPUS: '+sib.filter(x=>x!==id).join(', ')+'. SM '+o.sm+' kembali "belum diproses". Lanjut menghapus '+sib.join(', ')+'?':'Hapus '+id+'? Stok rusak ikut dikoreksi dan pesan Telegramnya dihapus. Tidak bisa dibatalkan.'))return;
 enq(bk?'deleteBK':'deleteSM',[id],'Hapus '+id);LS[PU.k]=LS[PU.k].filter(x=>!(sib?sib.indexOf(x.id)>=0:x.id===id));puM.hide();rA();toast('Penghapusan dikirim di latar belakang.')}
/* ---- List Selesai ---- */
function dTab(t){DT=t;['sm','bk'].forEach(s=>$('#dt'+s).className='btn '+(s===t?'btn-primary':'btn-outline-primary'));rD();dLoad(true)}
function dLoad(reset){const k=DT,st=DL[k],q=$('#dq').value;
 if(reset)cread('adminDone',[k,q,0],r=>{if(k!==DT)return;st.rows=r.rows;st.more=r.more;rD()});
 else rd('adminDone',[k,q,st.rows.length]).then(r=>{st.rows=st.rows.concat(r.rows);st.more=r.more;rD()}).catch(e=>toast(e.message))}
function rD(){const st=DL[DT];$('#dc').textContent='Menampilkan '+st.rows.length+' data yang sudah beres (terbaru dulu)'+(st.more?', masih ada data lama':'');
 $('#dl').innerHTML=st.rows.map((o,i)=>'<div class="itm d-flex align-items-center gap-2"><div class="flex-grow-1" style="min-width:0"><div class="fw-semibold text-truncate">'+esc(o.cust)+'</div><div class="meta">'+o.id+' &bull; '+o.tgl+' &bull; '+esc(o.penjual)+'</div><div class="d-flex flex-wrap gap-1 mt-1">'+(DT==='sm'?chip(true,'Tanda terima admin'):chip(true,'Surat jalan')+(o.req?chip(true,'Nota konsumen'):''))+'</div></div><button class="btn btn-primary btn-sm" onclick="dOpen('+i+')">Buka</button></div>').join('')||'<div class="text-center text-muted py-4">Belum ada data yang beres.</div>';
 $('#dmore').hidden=!st.more}
function dOpen(i){PU={k:DT,o:DL[DT].rows[i],items:[],from:'dn'};puM=puM||new bootstrap.Modal($('#pu'));rPU();puM.show()}
function delFoto(kind){const o=PU.o,id=o.id,nama={tt:'foto tanda terima admin',sj:'surat jalan',nota:'nota konsumen'}[kind];
 if(!confirm('Hapus '+nama+' '+id+'? Pesan fotonya di Telegram ikut dihapus dan Anda bisa upload ulang.'))return;
 enq('deleteFoto',[kind,id],'Hapus foto '+id);o[kind]=false;if(PU.from==='dn'){const L=DL[DT].rows,i=L.indexOf(o);if(i>=0){L.splice(i,1);rD()}}rPU();rA();toast('Penghapusan foto dikirim di latar belakang.')}
/* ---- label 50x30 mm: canvas 384x240 titik (203 dpi, area cetak 48 mm) ---- */
function qrLoad(){return QRL||(QRL=new Promise((ok,no)=>{if(window.qrcode)return ok();const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js';s.onload=ok;s.onerror=()=>{QRL=null;no(new Error('Library QR belum termuat. Sambungkan internet sekali, lalu coba lagi.'))};document.head.appendChild(s)}))}
function labelCanvas(u){const c=document.createElement('canvas');c.width=384;c.height=240;const x=c.getContext('2d'),F='Arial,Helvetica,sans-serif';x.fillStyle='#fff';x.fillRect(0,0,384,240);x.fillStyle='#000';x.textBaseline='top';
 const wr=(t,w,f,mx)=>{x.font=f;const o=[];let ln='';String(t||'').split(/\s+/).filter(Boolean).forEach(wd=>{while(x.measureText(wd).width>w){let k=wd.length;while(k>1&&x.measureText(wd.slice(0,k)).width>w)k--;if(ln){o.push(ln);ln=''}o.push(wd.slice(0,k));wd=wd.slice(k)}const t2=ln?ln+' '+wd:wd;if(x.measureText(t2).width<=w)ln=t2;else{if(ln)o.push(ln);ln=wd}});if(ln)o.push(ln);if(o.length>mx){o.length=mx;o[mx-1]=o[mx-1].slice(0,-1)+'\u2026'}return o};
 const qr=qrcode(0,'M');qr.addData([u.id,u.kode||'',u.sn||''].map(x=>String(x).replace(/\|/g,'/')).join('|'));qr.make();const n=qr.getModuleCount(),m=Math.max(2,Math.floor(138/n)),sz=m*n,ox=384-sz-8,oy=32;
 for(let r=0;r<n;r++)for(let k=0;k<n;k++)if(qr.isDark(r,k))x.fillRect(ox+k*m,oy+r*m,m,m);
 const t0=wr(u.pt,376,'bold 20px '+F,1)[0]||'';x.font='bold 20px '+F;x.fillText(t0,4,4);
 let y=32;const W=ox-14,H=204;let cu=wr(u.cust,W,'bold 22px '+F,2),de=wr(u.desk,W,'20px '+F,5),sn=wr(u.sn?'SN: '+u.sn:'',W,'bold 24px '+F,2),df='20px',lh=23;
 const need=()=>cu.length*25+de.length*lh+sn.length*28;
 if(need()>H)cu=wr(u.cust,W,'bold 22px '+F,1);if(need()>H)sn=wr(u.sn?'SN: '+u.sn:'',W,'bold 24px '+F,1);if(need()>H){df='18px';lh=20;de=wr(u.desk,W,'18px '+F,5)}
 if(need()>H){const k=Math.max(1,Math.floor((H-cu.length*25-sn.length*28)/lh));if(de.length>k){de=de.slice(0,k);de[k-1]=de[k-1].replace(/.$/,'\u2026')}}
 x.font='bold 22px '+F;cu.forEach(t=>{x.fillText(t,4,y);y+=25});x.font=df+' '+F;de.forEach(t=>{x.fillText(t,4,y);y+=lh});x.font='bold 24px '+F;sn.forEach(t=>{x.fillText(t,4,y);y+=28});
 x.font='bold 18px '+F;x.textAlign='center';x.fillText(u.id,ox+sz/2,oy+sz+3);if(u.no)x.fillText(u.no+'/'+u.of,ox+sz/2,oy+sz+21);return c}
const prSet=()=>{try{return JSON.parse(localStorage.getItem('nt_pl'))||{lang:'tspl',inv:true}}catch(e){return{lang:'tspl',inv:true}}};
function labelBytes(u){const d=labelCanvas(u).getContext('2d').getImageData(0,0,384,240).data,b=new Uint8Array(48*240),P=prSet(),cat=(...a)=>{const o=new Uint8Array(a.reduce((t,v)=>t+v.length,0));let p=0;a.forEach(v=>{o.set(v,p);p+=v.length});return o},te=s=>new TextEncoder().encode(s);
 for(let y=0;y<240;y++)for(let x=0;x<384;x++)if(d[(y*384+x)*4]<128)b[y*48+(x>>3)]|=0x80>>(x&7);
 if(P.inv)for(let i=0;i<b.length;i++)b[i]^=255;
 return P.lang==='tspl'?cat(te('SIZE 50 mm,30 mm\r\nGAP 2 mm,0 mm\r\nDENSITY 10\r\nCLS\r\nBITMAP 8,0,48,240,0,'),b,te('\r\nPRINT 1,1\r\n')):cat(new Uint8Array([0x1d,0x76,0x30,0,48,0,240,0]),b,new Uint8Array([0x1d,0x0c]))}
const PSV=['000018f0-0000-1000-8000-00805f9b34fb','0000ff00-0000-1000-8000-00805f9b34fb','e7810a71-73ae-499d-8c15-faa9aef0c3f2','49535343-fe7d-4ae5-8fa9-9fafd205e455','0000ae00-0000-1000-8000-00805f9b34fb','0000fee7-0000-1000-8000-00805f9b34fb','0000ffe0-0000-1000-8000-00805f9b34fb'];
const prSaved=()=>{try{return JSON.parse(localStorage.getItem('nt_pr'))}catch(e){return null}};
async function prList(){if(!(navigator.bluetooth&&navigator.bluetooth.getDevices))return null;try{return await navigator.bluetooth.getDevices()}catch(e){return null}}
/* buka jalur tulis; kalau printer belum terdeteksi, tunggu iklan Bluetooth-nya (maks 10 detik) lalu coba lagi */
async function prOpen(dev){
 const go=async()=>{const g=await dev.gatt.connect();for(const sv of await g.getPrimaryServices()){for(const c of await sv.getCharacteristics()){if(c.properties.writeWithoutResponse||c.properties.write)return c}}throw new Error('Printer tidak menyediakan jalur tulis Bluetooth LE (mungkin Bluetooth Classic).')};
 try{return await go()}catch(e){
  if(!dev.watchAdvertisements||/Bluetooth Classic/.test(e.message))throw e;
  await new Promise((ok,no)=>{const ab=new AbortController(),t=setTimeout(()=>{ab.abort();no(new Error('Printer tidak ditemukan. Pastikan printer menyala dan dekat dengan HP.'))},10000);dev.addEventListener('advertisementreceived',()=>{clearTimeout(t);ab.abort();ok()},{once:true});dev.watchAdvertisements({signal:ab.signal}).catch(()=>{})});
  return await go()}}
const prChoose=()=>navigator.bluetooth.requestDevice({acceptAllDevices:true,optionalServices:PSV});
async function prUse(dev){const ch=await prOpen(dev);PRN={dev:dev,ch:ch};localStorage.setItem('nt_pr',JSON.stringify({id:dev.id,name:dev.name||'printer'}));return ch}
/* printer tersimpan dipakai otomatis; dialog pilih perangkat hanya muncul kalau belum ada printer tersimpan */
async function prConn(){if(PRN&&PRN.dev.gatt.connected)return PRN.ch;if(!navigator.bluetooth)throw new Error('Browser ini tidak mendukung Bluetooth. Gunakan Chrome di Android.');
 let dev=PRN?PRN.dev:null;
 if(!dev){const L=await prList(),sv=prSaved();if(L&&L.length)dev=L.find(d=>sv&&d.id===sv.id)||(L.length===1?L[0]:null)}
 if(!dev)dev=await prChoose();
 return prUse(dev)}
async function prSend(by){const ch=await prConn();for(let i=0;i<by.length;i+=100){const p=by.slice(i,i+100);ch.properties.writeWithoutResponse?await ch.writeValueWithoutResponse(p):await ch.writeValue(p);await new Promise(k=>setTimeout(k,15))}}
async function prPrint(us){await prConn();await qrLoad();for(let i=0;i<us.length;i++){prMsg('Mencetak '+(i+1)+' dari '+us.length+'...');await prSend(labelBytes(us[i]));await new Promise(k=>setTimeout(k,400))}}
function lbOpen(){const sm=PU.o.id;LBL={sm:sm,units:[],sel:{}};lbM=lbM||new bootstrap.Modal($('#lb'));$('#lbT').textContent='Cetak label '+sm;$('#lbL').textContent='Menyiapkan unit...';$('#lbS').textContent='';$('#lbGo').disabled=true;
 const el=$('#pu');el.addEventListener('hidden.bs.modal',()=>lbM.show(),{once:true});puM.hide();
 cread('unitList',[sm],r=>{LBL.units=r;r.forEach(u=>{if(LBL.sel[u.id]===undefined)LBL.sel[u.id]=true});UN=UN.filter(x=>x.sm!==sm).concat(r.filter(u=>u.st!=='SELESAI'));rLB()})}
function rLB(){$('#lbL').innerHTML=LBL.units.map(u=>'<label class="itm d-flex align-items-center gap-2 mb-1"><input type="checkbox" class="form-check-input mt-0"'+(LBL.sel[u.id]?' checked':'')+' onchange="LBL.sel[\''+u.id+'\']=this.checked;rLB()"><div><b>'+u.id+'</b> '+esc(u.kode)+'<div class="small text-muted">'+esc(u.desk)+(u.sn?' | SN '+esc(u.sn):' | SN kosong')+' | '+u.st+'</div></div></label>').join('')||'Tidak ada unit.';
 const n=LBL.units.filter(u=>LBL.sel[u.id]).length;$('#lbGo').textContent='Cetak ('+n+')';$('#lbGo').disabled=!n}
const lbSel=()=>LBL.units.filter(u=>LBL.sel[u.id]);
async function lbGo(){try{await prPrint(lbSel());prMsg('Selesai dicetak.')}catch(e){prMsg(e.message)}}
const prMsg=t=>{const e=(!$('#pr').hidden?$('#prS'):$('#lbS'));if(e)e.textContent=t};
let PRL=[];
async function plLoad(){const P=prSet();$('#plL').value=P.lang;$('#plI').checked=!!P.inv;const sv=prSaved(),L=await prList();PRL=L||[];
 $('#prN').textContent=PRN&&PRN.dev.gatt.connected?'Tersambung: '+(PRN.dev.name||'printer'):(sv?'Printer dipakai: '+sv.name+'. Tersambung otomatis saat mencetak.':'Belum ada printer. Tekan "Tambah printer baru" satu kali, setelah itu otomatis.');
 $('#prL').innerHTML=L===null?'<div class="alert alert-warning py-2 small">Chrome di HP ini belum mengizinkan mengingat printer. Buka <b>chrome://flags</b> di Chrome, lalu aktifkan (Enabled) dua flag ini: <b>Experimental Web Platform features</b> dan <b>Web Bluetooth new permissions backend</b>. Setelah itu tekan Relaunch. Selama belum aktif, printer cukup dipilih sekali per sesi: selama aplikasi tidak ditutup, sambungannya tetap dipakai.</div>':(L.map((d,i)=>'<div class="itm d-flex align-items-center gap-2"><div class="flex-grow-1"><b>'+esc(d.name||'printer')+'</b>'+(sv&&sv.id===d.id?' <span class="chip g">dipakai</span>':'')+'</div><button class="btn btn-sm btn-primary" onclick="prPick('+i+')">Pakai</button>'+(d.forget?'<button class="btn btn-sm btn-outline-danger" onclick="prForget('+i+')"><i class="bi bi-trash"></i></button>':'')+'</div>').join('')||'<div class="small text-muted mb-2">Belum ada printer tersimpan.</div>')}
async function prPick(i){try{await prUse(PRL[i]);plLoad();prMsg('Printer dipakai: '+(PRL[i].name||'printer'))}catch(e){prMsg(e.message)}}
async function prAdd(){try{const d=await prChoose();await prUse(d);plLoad();prMsg('Printer ditambahkan. Mulai sekarang tersambung otomatis.')}catch(e){prMsg(e.message)}}
async function prForget(i){try{const d=PRL[i];await d.forget();if(PRN&&PRN.dev===d)PRN=null;const sv=prSaved();if(sv&&sv.id===d.id)localStorage.removeItem('nt_pr');plLoad()}catch(e){prMsg(e.message)}}
async function plSave(t){localStorage.setItem('nt_pl',JSON.stringify({lang:$('#plL').value,inv:$('#plI').checked}));if(!t)return prMsg('Pengaturan disimpan.');
 try{await prPrint([{id:'TES-1',kode:'KODE-CONTOH',sn:'SN12345',no:1,of:1,pt:'NT SERVISAN',cust:'Customer Contoh',desk:'Nama barang contoh panjang'}]);plLoad();prMsg('Tes terkirim ke printer. Kalau hasilnya salah, ganti bahasa atau warna terbalik lalu tes lagi.')}catch(e){prMsg(e.message)}}
/* ---- Input Kirim Vendor ---- */
const kinCart=k=>KC.items.filter(x=>x.k===k).reduce((t,x)=>t+x.q,0);
function kInit(){const e=$('#kv_v');if(KC.v&&e.value!==KC.v)e.value=KC.v;kVen()}
function kVen(){const v=D.vendors.find(x=>x.n===KC.v);KC.a=v?v.a:'';$('#kv_a').innerHTML=KC.v?'<i class="bi bi-geo-alt"></i> '+esc(KC.a||'Alamat vendor belum diisi di ListLainLain kolom E'):'';kC1()}
function kC1(){KC.ek=$('#kv_e').value.trim();KC.kl=$('#kv_k').value;$('#kv_n').disabled=!$('#kv_v').value.trim()}
/* ---- vendor: ketik / pilih; nama baru -> popup No. HP + alamat, lalu tersimpan di daftar vendor ---- */
function kvFind(){const q=$('#kv_v').value.trim(),ql=q.toLowerCase();KC.v='';KC.a='';$('#kv_a').innerHTML='';kC1();if(!q){$('#kv_r').innerHTML='';return}
 const L=D.vendors.filter(v=>v.n.toLowerCase().includes(ql)).slice(0,8),ex=D.vendors.some(v=>v.n.toLowerCase()===ql);
 $('#kv_r').innerHTML=L.map(v=>'<button type="button" class="list-group-item list-group-item-action" data-n="'+esc(v.n)+'" onmousedown="kvPick(this.dataset.n)"><b>'+esc(v.n)+'</b><div class="small text-muted">'+esc(v.a||'')+'</div></button>').join('')+(ex?'':'<button type="button" class="list-group-item list-group-item-action text-success" onmousedown="kvNew()"><i class="bi bi-plus-circle"></i> Tambah vendor baru: <b>'+esc(q)+'</b></button>')}
function kvPick(n){$('#kv_v').value=n;$('#kv_r').innerHTML='';KC.v=n;kVen()}
function kvEnter(){const q=$('#kv_v').value.trim();if(!q)return;const v=D.vendors.find(x=>x.n.toLowerCase()===q.toLowerCase());v?kvPick(v.n):kvNew()}
function kvNext(){if(!KC.v){kvEnter();if(!KC.v)return}kStep(2)}
function kvNew(){const n=$('#kv_v').value.trim();if(!n)return;VM={n:n};vmM=vmM||new bootstrap.Modal($('#vm'));$('#vmN').textContent=n;$('#vm_h').value='';$('#vm_a').value='';$('#kv_r').innerHTML='';vmM.show()}
function vmSave(){const n=VM.n,hp=$('#vm_h').value.trim(),a=$('#vm_a').value.trim();if(!hp)return toast('No. HP vendor wajib diisi.');if(!a)return toast('Alamat vendor wajib diisi.');
 enq('saveVendor',[{nama:n,hp:hp,alamat:a}],'Vendor baru '+n);const v={n:n,a:a,h:hp};NEWV.push(v);D.vendors.push(v);vmM.hide();kvPick(n);skFill();toast('Vendor baru disimpan, dikirim di latar belakang.')}
/* ---- ekspedisi: ketik manual atau pilih dari riwayat KirimVendor!E2:E ---- */
function eLoad(){cread('ekspedisiList',[],r=>{EKS=r})}
function eksBox(id,v){return '<div class="position-relative mb-2"><input id="'+id+'" class="form-control" placeholder="Nama ekspedisi (ketik atau pilih)" value="'+esc(v||'')+'" oninput="eksFind(\''+id+'\')" onfocus="eksFind(\''+id+'\')" autocomplete="off"><div id="'+id+'R" class="list-group position-absolute w-100 shadow" style="z-index:10;max-height:220px;overflow:auto"></div></div>'}
function eksFind(id){const q=$('#'+id).value.trim().toLowerCase(),L=EKS.filter(e=>e.toLowerCase().includes(q)&&e.toLowerCase()!==q).slice(0,8);$('#'+id+'R').innerHTML=L.map(e=>'<button type="button" class="list-group-item list-group-item-action py-2" data-v="'+esc(e)+'" onmousedown="eksPick(\''+id+'\',this.dataset.v)">'+esc(e)+'</button>').join('');if(id==='kv_e')kC1()}
function eksPick(id,v){$('#'+id).value=v;$('#'+id+'R').innerHTML='';if(id==='kv_e')kC1()}
document.addEventListener('click',e=>{if(!e.target.closest('.position-relative'))['kv_eR','ke_eR','kv_r'].forEach(i=>{const x=document.getElementById(i);if(x)x.innerHTML=''})});
function kStep(n){['k1','k2','k3'].forEach((s,i)=>$('#'+s).hidden=i+1!==n);if(n===2){$('#kcs').textContent=KC.v;rKCat()}if(n===3){$('#kcs3').textContent=KC.v+(KC.ek?' | '+KC.ek:'')+(KC.kl!==''?' | '+KC.kl+' koli':'');rKCart()}scrollTo(0,0)}
function kBar(){const t=KC.items.reduce((s,x)=>s+x.q,0),o=KC.items.filter(x=>x.q>rusak(x.k)).length,txt=KC.items.length+' item, '+t+' pcs';
 $('#kcn').textContent=txt;$('#kcn3').innerHTML=txt+(o?' <span class="text-danger">| '+o+' melebihi stok rusak</span>':'');$('#ktc').disabled=!KC.items.length;$('#ksv').disabled=!KC.items.length}
function rKCat(){const q=$('#kiq').value.toLowerCase().trim(),ro=$('#kro').checked,L=D.items.map((i,n)=>[i,n]).filter(a=>(!ro||rusak(a[0][0])>0)&&(!q||(a[0][0]+' '+a[0][1]).toLowerCase().includes(q)));
 $('#kig').innerHTML=L.slice(0,klim).map(a=>{const k=a[0][0],c=kinCart(k),r=rusak(k);return '<div class="col"><div class="pc sl'+(c?' on':'')+'"><div class="flex-grow-1" style="min-width:0"><div class="d-flex align-items-center gap-1 flex-wrap"><b>'+esc(k)+'</b><span class="chip '+(r>0?'g':'r')+'">rusak '+r+'</span>'+'</div><div class="small text-muted text-truncate">'+esc(a[0][1])+'</div></div>'+stepper(k,a[1],c,false,'kqOpen','kg')+'</div></div>'}).join('')||'<div class="col text-center text-muted py-4">Barang tidak ditemukan.</div>';
 $('#kim').hidden=L.length<=klim;$('#kim').textContent='Muat lebih banyak ('+Math.min(klim,L.length)+' dari '+L.length+')';kBar()}
function kg(k,d){const i=KC.items.findIndex(x=>x.k===k);if(i<0)return;KC.items[i].q+=d;if(KC.items[i].q<=0)KC.items.splice(i,1);rKCat()}
function kqOpen(n){kaid=n;const i=D.items[n];kqMax=rusak(i[0]);kqM=kqM||new bootstrap.Modal($('#kqm'));$('#kqT').textContent=i[1]||i[0];$('#kqK').textContent=i[0]+' | stok rusak '+kqMax;$('#kq_q').value=1;$('#kq_all').hidden=kqMax<=0;$('#kq_all').textContent='Semua stok rusak ('+kqMax+')';kqM.show()}
function kqSet(v){$('#kq_q').value=Math.max(1,Math.floor(+v||1))}
function kqAdd(){const k=D.items[kaid][0],q=Math.max(1,Math.floor(+$('#kq_q').value||1)),m=KC.items.find(x=>x.k===k);m?m.q+=q:KC.items.push({k:k,q:q});kqM.hide();toast(q+' pcs '+k+' masuk keranjang');rKCat()}
function rKCart(){$('#kcart').innerHTML=KC.items.map((x,i)=>{const r=rusak(x.k);return '<div class="itm"><div class="d-flex justify-content-between gap-2"><div><b>'+esc(x.k)+'</b><div class="small text-muted">'+esc(desc[x.k]||'')+'</div></div><span class="chip '+(x.q>r?'r':'g')+'">rusak '+r+'</span></div><div class="d-flex align-items-center gap-2 mt-2"><div class="input-group" style="max-width:160px"><button class="btn btn-outline-secondary" onclick="kQ('+i+','+(x.q-1)+')">&minus;</button><input type="number" inputmode="numeric" class="form-control text-center" value="'+x.q+'" onchange="kQ('+i+',this.value)"><button class="btn btn-outline-secondary" onclick="kQ('+i+','+(x.q+1)+')">+</button></div><span class="me-auto"></span><button class="btn btn-outline-danger" onclick="KC.items.splice('+i+',1);rKCart()"><i class="bi bi-trash"></i></button></div></div>'}).join('')||'<div class="text-center text-muted py-4">Keranjang masih kosong.</div>';kBar()}
function kQ(i,v){KC.items[i].q=Math.max(1,Math.floor(+v||1));rKCart()}
function kImp(inp){const f=inp.files[0];if(!f)return;const r=new FileReader(),mp={};D.items.forEach(i=>mp[String(i[0]).toLowerCase()]=i[0]);
 r.onload=e=>{let n=0;const miss=[];String(e.target.result).replace(/^\uFEFF/,'').split(/\r?\n/).forEach((ln,i)=>{ln=ln.trim();if(!ln)return;const p=ln.split(/[,;\t]/).map(s=>s.trim().replace(/^"|"$/g,'')),q=Math.floor(Number(p[1]));
  if(i===0&&!mp[(p[0]||'').toLowerCase()]&&!isFinite(Number(p[1])))return;const k=mp[(p[0]||'').toLowerCase()];if(!k||!(q>0)){miss.push(p[0]||'(kosong)');return}
  const m=KC.items.find(x=>x.k===k);m?m.q+=q:KC.items.push({k:k,q:q});n++});
  inp.value='';if(!$('#k3').hidden)rKCart();else rKCat();toast(n+' baris diimpor'+(miss.length?'. '+miss.length+' dilewati (kode tidak dikenal atau qty salah): '+miss.slice(0,5).join(', '):''))};r.readAsText(f)}
function kSave(){if(!confirm('Simpan kirim ke '+KC.v+' ('+KC.items.length+' item)?'))return;
 enq('saveKV',[{vendor:KC.v,ekspedisi:KC.ek,koli:KC.kl,items:KC.items.map(x=>({kode:x.k,qty:x.q}))}],'KV '+KC.v);
 KC={v:'',a:'',ek:'',kl:'',items:[],units:[]};$('#kv_v').value='';$('#kv_e').value='';$('#kv_k').value='';$('#kiq').value='';kInit();kStep(1);toast('Kirim vendor disimpan, dikirim di latar belakang.')}
function kdShow(r){if(!r.doc){toast(r.id+' tersimpan, tapi surat jalan gagal dibuat. Buka dari List Kirim Vendor.');return}KD=r.doc;$('#kdT').textContent=r.id+' tersimpan';$('#kdS').textContent='Surat Jalan Retur siap dicetak atau dibagikan (kertas '+(r.doc.size||'A4')+').';kdM=kdM||new bootstrap.Modal($('#kd'));kdM.show()}
HOOK.saveKV=r=>{eLoad();if(r)kdShow(r)};
/* ---- List Kirim Vendor ---- */
function kList(){cread('kvList',[$('#klq').value],r=>{KL=r;rKL()})}
function rKL(){$('#klL').innerHTML=KL.map((o,i)=>'<div class="itm d-flex align-items-center gap-2"><div class="flex-grow-1" style="min-width:0"><div class="fw-semibold text-truncate">'+esc(o.vendor)+'</div><div class="meta">'+o.id+' &bull; '+o.tgl+(o.eks?' &bull; '+esc(o.eks):'')+(o.koli!==''?' &bull; '+esc(o.koli)+' koli':'')+'</div><div class="small text-muted">'+o.items.length+' item, '+o.items.reduce((t,x)=>t+x.qty,0)+' pcs</div></div><button class="btn btn-primary btn-sm" onclick="kpOpen('+i+')">Buka</button></div>').join('')||'<div class="text-center text-muted py-4">Tidak ada data.</div>'}
function kpOpen(i){KP={o:KL[i],items:[]};kpM=kpM||new bootstrap.Modal($('#kp'));rKP();kpM.show()}
function rKP(){const o=KP.o,row=(a,b)=>'<div class="d-flex justify-content-between py-1 border-bottom"><span class="text-muted">'+a+'</span><span class="text-end">'+b+'</span></div>';
 $('#kpT').textContent=o.id+' | '+o.vendor;$('#kpS').textContent=o.alamat||'Alamat vendor belum diisi';
 $('#kpB').innerHTML=row('Tanggal',o.tgl)+row('Ekspedisi',esc(o.eks||'-'))+row('Total koli',o.koli===''?'-':esc(o.koli))+'<div class="fw-semibold mt-3 mb-1">Barang</div>'+o.items.map(i=>'<div class="small">'+i.qty+' &times; <b>'+esc(i.kode)+'</b> <span class="text-muted">'+esc(desc[i.kode]||'')+'</span></div>').join('')+
  '<div class="fw-semibold mt-3">Surat Jalan Retur</div><div class="d-flex gap-2 mt-1"><button class="btn btn-primary" onclick="kpDoc(\'print\')"><i class="bi bi-printer"></i> Print</button><button class="btn btn-outline-primary" onclick="kpDoc(\'share\')"><i class="bi bi-share"></i> Bagikan / simpan PDF</button></div>';
 $('#kpF').innerHTML='<button class="btn btn-outline-danger me-auto" onclick="kDel()"><i class="bi bi-trash"></i> Hapus</button><button class="btn btn-outline-secondary" onclick="kEdit()"><i class="bi bi-pencil"></i> Edit</button><button class="btn btn-light" data-bs-dismiss="modal">Tutup</button>'}
async function kpDoc(m){try{const d=await rd('kvDoc',[KP.o.id]);m==='print'?printHtml(d.html):shareB64(d.pdf,d.name)}catch(e){toast(e.message)}}
function kDel(){const id=KP.o.id;if(!confirm('Hapus '+id+'? Stok rusak yang tadinya terpotong ikut dikembalikan dan unit berlabelnya kembali siap kirim. Tidak bisa dibatalkan.'))return;enq('pwaDeleteKV',[id],'Hapus '+id);KL=KL.filter(x=>x.id!==id);rKL();kpM.hide();toast('Penghapusan dikirim di latar belakang.')}
function kEdit(){const o=KP.o,V=D.vendors.map(v=>v.n);if(V.indexOf(o.vendor)<0)V.push(o.vendor);KP.items=o.items.map(i=>({k:i.kode,q:i.qty}));
 $('#kpB').innerHTML='<label class="form-label small mb-1">Vendor</label><select id="ke_v" class="form-select mb-2">'+V.map(n=>'<option'+(n===o.vendor?' selected':'')+'>'+esc(n)+'</option>').join('')+'</select><label class="form-label small mb-1">Ekspedisi</label>'+eksBox('ke_e',o.eks)+'<label class="form-label small mb-1">Total koli</label><input id="ke_k" type="number" inputmode="numeric" class="form-control mb-3" value="'+esc(o.koli)+'"><div id="ke_i"></div>';rKE();
 $('#kpF').innerHTML='<button class="btn btn-light" onclick="rKP()">Batal</button><button class="btn btn-primary" onclick="kEditSave()">Simpan</button>'}
function rKE(){SRC.keS={pick:'',get:()=>{const h=new Set(KP.items.map(i=>i.k));return D.items.filter(i=>!h.has(i[0])).map(i=>[i[0],i[1],'rusak '+rusak(i[0])])}};
 $('#ke_i').innerHTML=KP.items.map((x,i)=>'<div class="itm"><div class="d-flex justify-content-between"><div><b>'+esc(x.k)+'</b><div class="small text-muted">'+esc(desc[x.k]||'')+'</div></div><button class="btn btn-outline-danger btn-sm align-self-start" onclick="KP.items.splice('+i+',1);rKE()"><i class="bi bi-trash"></i></button></div><div class="input-group mt-2" style="max-width:160px"><button class="btn btn-outline-secondary" onclick="keQ('+i+','+(x.q-1)+')">&minus;</button><input type="number" inputmode="numeric" class="form-control text-center" value="'+x.q+'" onchange="keQ('+i+',this.value)"><button class="btn btn-outline-secondary" onclick="keQ('+i+','+(x.q+1)+')">+</button></div></div>').join('')+
 '<div class="itm" style="background:var(--s1)"><div class="small fw-semibold mb-1">Tambah barang</div>'+srchBox('keS','Ketik kode atau nama barang')+'<div class="d-flex gap-2 mt-2"><input id="ke_n" type="number" inputmode="numeric" min="1" value="1" class="form-control text-center" style="max-width:90px"><button class="btn btn-primary flex-fill" onclick="keAdd()">Tambah</button></div></div>'}
function keQ(i,v){KP.items[i].q=Math.max(1,Math.floor(+v||1));rKE()}
function keAdd(){const k=SRC.keS.pick;if(!k)return toast('Cari dan pilih barang dulu.');KP.items.push({k:k,q:Math.max(1,Math.floor(+$('#ke_n').value||1))});rKE()}
function kEditSave(){if(!KP.items.length)return toast('Minimal satu item. Untuk membatalkan, gunakan Hapus.');
 enq('pwaEditKV',[KP.o.id,{vendor:$('#ke_v').value,ekspedisi:$('#ke_e').value,koli:$('#ke_k').value,items:KP.items.map(x=>({kode:x.k,qty:x.q}))}],'Edit '+KP.o.id);kpM.hide();toast('Perubahan dikirim di latar belakang.')}
HOOK.pwaDeleteKV=HOOK.pwaEditKV=()=>{uLoad();if(!$('#kl').hidden)kList()};
/* ---- Servisan Kirim Vendor: scan QR satu per satu (kamera hidup saat tombol QR ditekan, mati setelah 1 unit terbaca) ---- */
const SCR={sk:[],st:[]},CAM={};let SKV='',SKPH='',STPH='',skM,SKOP=false;
const smOf=id=>String(id).replace(/-\d+$/,'');
function scBox(p){return '<div class="input-group"><input id="'+p+'x" class="form-control" placeholder="Scan QR atau ketik ID unit" autocomplete="off" onkeydown="if(event.key===\'Enter\')scAdd(\''+p+'\')"><button class="btn btn-primary" onclick="scCam(\''+p+'\')" title="Scan QR"><i class="bi bi-qr-code-scan"></i></button></div><video id="'+p+'v" playsinline muted class="w-100 rounded bg-dark mt-2" style="max-height:40vh" hidden></video><div id="'+p+'m" class="small text-muted mt-1"></div><div class="table-responsive mt-2"><table class="table table-sm align-middle mb-0"><thead><tr><th>SM</th><th>Kode barang</th><th>SN</th><th></th></tr></thead><tbody id="'+p+'t"></tbody></table></div>'}
const scMsg=(p,t)=>{const e=$('#'+p+'m');if(e)e.textContent=t};
function scRows(p){const e=$('#'+p+'t');if(!e)return;e.innerHTML=SCR[p].map((r,i)=>'<tr><td>'+esc(r.sm)+'</td><td>'+esc(r.kode)+'</td><td>'+esc(r.sn||'-')+'</td><td class="text-end"><button class="btn btn-sm btn-outline-danger" onclick="SCR[\''+p+'\'].splice('+i+',1);scRows(\''+p+'\')"><i class="bi bi-trash"></i></button></td></tr>').join('')||'<tr><td colspan="4" class="text-muted text-center py-3">Belum ada unit. Tekan tombol QR lalu scan label.</td></tr>';scChk(p)}
function scChk(p){const b=$(p==='sk'?'#skGo':'#stGo');if(b)b.disabled=!(SCR[p].length&&(p==='sk'?SKPH:STPH))}
function scAdd(p){const raw=$('#'+p+'x').value.trim();if(!raw)return;$('#'+p+'x').value='';
 const pt=raw.split('|'),id=pt[0].trim(),u=UN.find(x=>x.id===id);let kode=(pt[1]||'').trim(),sn=(pt[2]||'').trim();
 if(!kode&&u){kode=u.kode;sn=u.sn}
 if(!kode)return scMsg(p,'Unit '+id+' tidak dikenal. Scan QR label (label lama yang QR-nya hanya ID perlu dicetak ulang).');
 if(SCR[p].some(r=>r.id===id))return scMsg(p,id+' sudah ada di tabel.');
 const need=p==='sk'?'LABEL':'DI_VENDOR';if(u&&u.st!==need)return scMsg(p,id+' berstatus '+u.st+(p==='sk'?', bukan siap kirim.':', bukan di vendor.'));
 SCR[p].push({id:id,sm:smOf(id),kode:kode,sn:sn});scRows(p);scMsg(p,'\u2713 '+id+' - '+kode+(sn?' ('+sn+')':'')+'. Total '+SCR[p].length+' unit.')}
function scOff(p){const c=CAM[p];if(c){c.on=false;c.s.getTracks().forEach(t=>t.stop())}CAM[p]=null;const v=$('#'+p+'v');if(v){v.srcObject=null;v.hidden=true}}
async function scCam(p){if(CAM[p]){scOff(p);return}
 const v=$('#'+p+'v');
 try{const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}}),me={s:s,on:true};CAM[p]=me;v.srcObject=s;v.hidden=false;await v.play();
  if(!('BarcodeDetector'in window)){scOff(p);return scMsg(p,'Scan otomatis tidak didukung di browser ini. Ketik ID unit lalu Enter.')}
  const bd=new BarcodeDetector({formats:['qr_code']});scMsg(p,'Arahkan kamera ke QR label...');
  while(CAM[p]===me&&me.on){try{const r=await bd.detect(v);if(r.length){$('#'+p+'x').value=r[0].rawValue;scOff(p);scAdd(p);if(navigator.vibrate)navigator.vibrate(60);return}}catch(e){}await new Promise(k=>setTimeout(k,200))}}
 catch(e){scOff(p);scMsg(p,'Kamera tidak bisa dibuka. Ketik ID unit lalu Enter.')}}
function skFill(){const e=$('#sk_v');if(!e)return;const v=e.value;e.innerHTML='<option value="">Pilih vendor</option>'+D.vendors.map(x=>'<option value="'+esc(x.n)+'"'+(x.n===v?' selected':'')+'>'+esc(x.n)+'</option>').join('')}
function skOpen(){const v=$('#sk_v').value;if(!v)return toast('Pilih vendor dulu.');if(v!==SKV&&SCR.sk.length&&!confirm('Vendor diganti, daftar scan sebelumnya dikosongkan. Lanjut?')){$('#sk_v').value=SKV;return}if(v!==SKV){SCR.sk=[];SKPH=''}SKV=v;skM=skM||new bootstrap.Modal($('#skmd'));
 $('#skT').textContent='Kirim ke '+v;$('#skB').innerHTML=scBox('sk')+'<label class="form-label fw-semibold mt-3">Foto tanda terima dari service center <span class="text-danger">*</span></label><div class="d-flex gap-2">'+pickBtns('skPho(this)','btn-outline-primary')+'</div><img id="skpv" class="img-fluid rounded mt-2"'+(SKPH?' src="'+SKPH+'"':' hidden')+' style="max-height:200px">';scRows('sk');skM.show()}
async function skPho(i){const f=i.files[0];if(!f)return;SKPH=await shrink(f);$('#skpv').src=SKPH;$('#skpv').hidden=false;scChk('sk')}
function skSave(){const m={};SCR.sk.forEach(r=>m[r.kode]=(m[r.kode]||0)+1);const it=Object.keys(m).map(k=>({kode:k,qty:m[k]}));
 if(!confirm('Kirim '+SCR.sk.length+' unit ke '+SKV+'?'))return;
 enq('pwaSaveKV',[{vendor:SKV,ekspedisi:'Ambil',koli:SCR.sk.length,items:it,units:SCR.sk.map(r=>r.id),photo:SKPH}],'Kirim vendor '+SKV);
 SCR.sk.forEach(r=>{const x=UN.find(y=>y.id===r.id);if(x)x.st='DI_VENDOR'});SCR.sk=[];SKPH='';SKV='';scOff('sk');skM.hide();$('#sk_v').value='';toast('Kirim servisan disimpan, dikirim di latar belakang.')}
HOOK.pwaSaveKV=r=>{uLoad();if(r&&r.fotoGagal)toast('Kirim vendor tersimpan, tapi foto gagal terkirim ke Telegram: '+(r.fotoGagal===true?'cek tujuan Telegram di Pwa.gs':r.fotoGagal))};
/* ---- Terima Servisan dari Vendor ---- */
function stInit(){if(!$('#stx')){$('#stB').innerHTML=scBox('st');$('#stpb').innerHTML=pickBtns('stPho(this)','btn-outline-primary')}scRows('st')}
async function stPho(i){const f=i.files[0];if(!f)return;STPH=await shrink(f);$('#stpv').src=STPH;$('#stpv').hidden=false;scChk('st')}
function stSave(){if(!confirm('Simpan penerimaan '+SCR.st.length+' unit dari vendor? Stok rusak bertambah.'))return;
 enq('terimaVendor',[{units:SCR.st.map(r=>r.id),photo:STPH}],'Terima dari vendor');
 SCR.st.forEach(r=>{const x=UN.find(y=>y.id===r.id);if(x)x.st='KEMBALI'});SCR.st=[];STPH='';scOff('st');$('#stpv').hidden=true;scRows('st');toast('Terima servisan disimpan, dikirim di latar belakang.')}
HOOK.terimaVendor=r=>{uLoad();if(r&&r.id)toast('Terima Vendor '+r.id+' tersimpan. Stok rusak bertambah.')};
/* ---- draft: simpan & pulihkan isian Kirim Vendor, Kirim Servisan, Terima Servisan ---- */
function getDraft(){const a=document.querySelector('.nl.active');return{tab:a?a.dataset.t:'ph',KC:KC,kv_e:$('#kv_e').value,kv_k:$('#kv_k').value,kstep:['k1','k2','k3'].findIndex(x=>!$('#'+x).hidden)+1,SCRsk:SCR.sk,SKV:SKV,SKPH:SKPH,SCRst:SCR.st,STPH:STPH,skop:SKOP}}
async function restoreDraft(){const d=await kvg('draft:'+ROLE);if(!d)return;
 KC=d.KC||KC;SCR.sk=d.SCRsk||[];SKV=d.SKV||'';SKPH=d.SKPH||'';SCR.st=d.SCRst||[];STPH=d.STPH||'';
 $('#kv_v').value=KC.v||'';kInit();$('#kv_e').value=d.kv_e||'';$('#kv_k').value=d.kv_k||'';kC1();skFill();if(SKV)$('#sk_v').value=SKV;
 const t=d.tab||'ph';go(t);if(t==='ki'&&d.kstep>1)kStep(d.kstep);
 if(t==='st'){if(STPH){$('#stpv').src=STPH;$('#stpv').hidden=false}scRows('st')}
 if(d.skop&&SKV)skOpen()}
init();
