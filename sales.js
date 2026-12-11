/* sales.js: Input Kiriman, List Servisan (buat BK), List Kiriman (Input SM, Edit), tanda terima. Dimuat setelah index.html, menimpa fungsi lama yang sama namanya. */
const HOOK={};let MODE='in',KJ='BKKP',cur=null,plan=[],spB=null,spP='',eb=null,SHD=null,lastP='';const EXP=new Set();
const dsc=k=>{if(dsc.d!==D){dsc.d=D;dsc.m={};D.items.forEach(i=>dsc.m[i[0]]=i[1])}return dsc.m[k]||''};
const bagus=k=>D.bagus?Math.max(0,D.bagus[k]||0):Infinity,STK=()=>MODE==='kk'&&KJ==='BKKP',inCart=k=>cart.filter(x=>x.k===k).reduce((t,x)=>t+x.q,0);
const queued=(fn,f)=>Q.some(j=>j.fn===fn&&j.st==='wait'&&f(j.args));
const LB={belum:'Belum diproses',sebagian:'Sebagian',sudah:'Sudah diproses'};
function mdl(h){let m=$('#mdl');if(!m){m=document.createElement('div');m.id='mdl';m.style.cssText='position:fixed;inset:0;background:#0007;z-index:20;overflow:auto;padding:12px';document.body.appendChild(m)}m.innerHTML='<div class="c" style="max-width:600px;margin:auto">'+h+'</div>';m.hidden=false}
const mdlX=()=>{const m=$('#mdl');if(m)m.hidden=true};
function rLists(){if(!D||!$('#psm'))return;if(!$('#psm').hidden)rSM();if(!$('#pbp').hidden)rBP()}
/* ---- tab & mode form ---- */
function tab(t){const nm=t==='kk'?'kk':(t==='in'?'in':MODE);if(nm!==MODE&&(t==='in'||t==='kk')){if(cart.length&&!confirm('Keranjang akan dikosongkan. Lanjut?'))return;MODE=nm;cart=[];S={c:null,pj:S.pj,pt:S.pt,photo:''};$('#cq').value='';$('#ca').textContent='';$('#pv').hidden=true}
 ['in','kk','sm','bp','q'].forEach(x=>$('#t'+x).className=x===t?'on':'');$('#p1').hidden=!(t==='in'||t==='kk');$('#psm').hidden=t!=='sm';$('#pbp').hidden=t!=='bp';$('#p2').hidden=t!=='q';
 if(t==='in'||t==='kk')setMode();if(t==='sm')rSM();if(t==='bp')rBP();if(t==='q')rQ()}
function setMode(){const kk=MODE==='kk';$('#kkf').hidden=!kk;$('#fpt').hidden=$('#fph').hidden=kk;$('#sv').textContent=kk?'Simpan '+KJ:'Simpan SM';rCart()}
function kjSet(v){if(v===KJ)return;if(cart.length&&!confirm('Keranjang akan dikosongkan karena jenis kiriman berubah. Lanjut?')){$('#kj').value=KJ;return}KJ=v;cart=[];setMode()}
function fillSel(){const f=(id,a,ph,v)=>{const e=$(id);v=e.value||v||'';e.innerHTML='<option value="">'+ph+'</option>'+a.map(x=>'<option'+(x===v?' selected':'')+'>'+esc(x)+'</option>').join('')};
 const L=D.perusahaan||[];if(!S.pt&&L.length===1)S.pt=L[0];f('#pt',L,'Pilih perusahaan',S.pt);f('#pj',D.penjuals||[],'Pilih penjual',S.pj);
 f('#kpg',D.pengirim||[],'Pilih pengirim');f('#kbr',D.rusakKinds||[],'Pilih status',(D.rusakKinds||[]).find(x=>/belum/i.test(x))||'');S.pt=$('#pt').value;S.pj=$('#pj').value;chk()}
function chk(){$('#sv').disabled=!(S.c&&S.pj&&(MODE==='kk'?($('#kpg').value&&$('#kbr').value):(S.pt&&S.photo))&&cart.length)}
function rItems(){const q=$('#iq').value.toLowerCase().trim();
 $('#ir').innerHTML=!q?'':D.items.map((i,n)=>[i,n]).filter(a=>(a[0][0]+' '+a[0][1]).toLowerCase().includes(q)).slice(0,20).map(a=>{const k=a[0][0];return '<div class="r"><div><b>'+esc(k)+'</b>'+(STK()?' <span class="m">stok '+(D.bagus?bagus(k):'-')+'</span>':'')+'<div class="m">'+esc(a[0][1])+'</div></div><button class="b"'+(STK()&&bagus(k)-inCart(k)<=0?' disabled':'')+' onclick="add('+a[1]+')">Add</button></div>'}).join('')||'<div class="m">Tidak ditemukan.</div>'}
function add(n){const k=D.items[n][0];if(STK()&&inCart(k)+1>bagus(k))return toast('Stok bagus '+k+' tinggal '+bagus(k)+'.');const m=cart.find(x=>x.k===k);m?m.q++:cart.push({k:k,q:1,t:''});$('#iq').value='';$('#ir').innerHTML='';rCart();toast(k+' masuk keranjang')}
function cQ(i,v){const o=inCart(cart[i].k)-cart[i].q;cart[i].q=Math.max(1,Math.min(STK()?bagus(cart[i].k)-o:1e9,Math.floor(+v||1)));rCart()}
function save(){const kk=MODE==='kk',it=cart.map(x=>({kode:x.k,qty:x.q,ket:x.t}));if(!confirm((kk?'Simpan '+KJ:'Simpan SM')+' untuk '+S.c[0]+' ('+$('#cn').textContent+')?'))return;
 kk?enq('saveBKKP',[{jenis:KJ,customer:S.c[0],penjual:S.pj,barangRusak:$('#kbr').value,pengirim:$('#kpg').value,items:it}],KJ+' '+S.c[0]):enq('saveSM',[{customer:S.c[0],penjual:S.pj,photo:S.photo,perusahaan:S.pt,items:it}],'SM '+S.c[0]);
 toast('Disimpan, dikirim di latar belakang.');S={c:null,pj:S.pj,pt:S.pt,photo:''};cart=[];$('#cq').value='';$('#ca').textContent='';$('#pv').hidden=true;rCart()}
/* ---- List Servisan: buat BK ---- */
function rSM(){const q=$('#sq').value.toLowerCase(),f=$('#sf').value,
 L=D.sms.filter(s=>(f==='all'||(f==='sudah')===(s.status==='sudah'))&&(!q||(s.cust+s.alamat+s.id+s.penjual).toLowerCase().includes(q)));
 $('#sl').innerHTML=L.slice(0,60).map(s=>'<div class="c" onclick="openSM(\''+s.id+'\')"><b>'+esc(s.cust)+'</b> <span class="m">'+esc(s.alamat)+'</span><div class="m">'+s.id+' &bull; '+s.tgl+' &bull; '+esc(s.penjual)+' &bull; '+s.items.length+' item'+(s.bks.length?' &bull; '+s.bks.join(', '):'')+'</div><div class="m"><b>'+LB[s.status]+'</b>'+(queued('pwaCreateBK',a=>a[0]===s.id)?' &middot; BK dikirim...':'')+(!s.adm&&s.status!=='sudah'?' &middot; <span style="color:#8a5a14">Admin belum cek dan foto SM</span>':'')+'</div></div>').join('')||'<div class="c m">Tidak ada data.</div>'}
function openSM(id){cur=D.sms.find(s=>s.id===id);if(!cur)return;if(queued('pwaCreateBK',a=>a[0]===id))return toast('BK untuk '+id+' sedang dikirim.');
 plan=cur.items.filter(i=>i.sisa>0).map(i=>({k:i.kode,j:'',q:i.sisa}));const done=cur.status==='sudah'||!cur.adm,dflt=(D.rusakKinds.find(x=>/sudah\s*diambil/i.test(x))||''),
 op=(a,v,p)=>'<option value="">'+p+'</option>'+a.map(x=>'<option'+(x===v?' selected':'')+'>'+esc(x)+'</option>').join('');
 mdl('<h3 style="margin:0">'+esc(cur.cust)+'</h3><div class="m">'+esc(cur.alamat)+'<br>'+cur.id+' | '+cur.tgl+' | Penjual '+esc(cur.penjual)+'</div>'+(done?'':'<label>Pengirim *</label><select id="png" onchange="lastP=this.value;rM()">'+op(D.pengirim,lastP,'Pilih pengirim')+'</select><label>Barang rusak *</label><select id="brk" onchange="rM()">'+op(D.rusakKinds,dflt,'Pilih status')+'</select>')+'<div id="mB"></div><div style="display:flex;gap:8px;margin-top:10px"><button class="b2" style="flex:1" onclick="mdlX()">'+(done?'Tutup':'Batal')+'</button>'+(done?'':'<button class="b" style="flex:1" id="mGo" onclick="mk()">Buat BK</button>')+'</div>');rM()}
function rM(){const s=cur;
 if(s.status==='sudah'||!s.adm){$('#mB').innerHTML=(s.adm?'':'<div style="color:#8a5a14;margin:8px 0"><b>Admin belum cek dan foto SM.</b> BK baru bisa dibuka setelah admin memfoto tanda terima SM ini.</div>')+s.items.map(i=>'<div class="r"><div><b>'+esc(i.kode)+'</b><div class="m">'+esc(dsc(i.kode))+'</div></div>'+i.qty+' pcs</div>').join('')+(s.bks.length?'<div class="m">BK terkait: '+s.bks.join(', ')+'</div>':'');return}
 let ok=plan.some(l=>l.q>0&&l.j)&&$('#png').value&&$('#brk').value,sum={};
 const rows=s.items.filter(i=>i.sisa>0).map(it=>{const ls=plan.map((l,x)=>[l,x]).filter(a=>a[0].k===it.kode),b=bagus(it.kode);
  return '<div style="border:1px solid #dfe8e0;border-radius:10px;padding:8px;margin-top:8px"><div style="display:flex;justify-content:space-between;gap:8px"><div><b>'+esc(it.kode)+'</b><div class="m">'+esc(dsc(it.kode))+(it.ket?' | '+esc(it.ket):'')+'</div></div><div class="m">sisa '+it.sisa+' &middot; bagus '+(b===Infinity?'-':b)+'</div></div>'+
  ls.map(a=>{const l=a[0],x=a[1];if(l.q>0&&!l.j)ok=false;if(l.j==='BKKP')sum[l.k]=(sum[l.k]||0)+l.q;
   return '<div class="q" style="margin-top:6px"><select onchange="setJ('+x+',this.value)"><option value="">Pilih jenis</option>'+[['BKKP','BKKP - Kirim pengganti'],['BKRD','BKRD - Retur duit'],['BKKS','BKKS - Servis, kembali ke konsumen']].map(c=>'<option value="'+c[0]+'"'+(l.j===c[0]?' selected':'')+(c[0]==='BKKP'&&b<=0?' disabled':'')+'>'+c[1]+'</option>').join('')+'</select><input type="number" inputmode="numeric" min="0" max="'+it.sisa+'" value="'+l.q+'" onchange="setQ('+x+',this.value)">'+(ls.length<2&&it.sisa>1?'<button class="b2" onclick="split('+x+')">Pecah</button>':'')+'</div>'}).join('')+'</div>'}).join('');
 const bad=Object.keys(sum).filter(k=>sum[k]>bagus(k));if(bad.length)ok=false;
 $('#mB').innerHTML='<div class="q" style="margin:8px 0"><span class="m">Isi semua:</span><select onchange="allJ(this.value)"><option value="">Pilih jenis</option><option>BKKP</option><option>BKRD</option><option>BKKS</option></select></div>'+rows+(bad.length?'<div style="color:#b3261e;margin-top:8px">BKKP melebihi stok bagus: '+bad.join(', ')+'. Ganti sebagian ke BKRD atau BKKS.</div>':'');$('#mGo').disabled=!ok}
function setJ(x,v){plan[x].j=v;rM()}
function setQ(x,v){const l=plan[x],it=cur.items.find(i=>i.kode===l.k),o=plan.filter(m=>m.k===l.k&&m!==l);l.q=Math.max(0,Math.min(it.sisa,Math.floor(+v||0)));if(o.length===1)o[0].q=it.sisa-l.q;rM()}
function split(x){const l=plan[x],h=Math.floor(l.q/2);plan.splice(x+1,0,{k:l.k,j:'',q:l.q-h});l.q=h;rM()}
function allJ(j){if(!j)return;plan.forEach(l=>l.j=(j==='BKKP'&&l.q>bagus(l.k))?'':j);rM()}
function mk(){const L=plan.filter(l=>l.q>0).map(l=>({kode:l.k,qty:l.q,jenis:l.j}));if(!confirm('Buat BK untuk '+L.length+' baris item?'))return;
 enq('pwaCreateBK',[cur.id,L,{barangRusak:$('#brk').value,pengirim:$('#png').value}],'BK '+cur.id);mdlX();toast('BK dikirim di latar belakang.');rSM()}
/* ---- List Kiriman: Input SM & Edit ---- */
function rBP(){const q=$('#bq').value.toLowerCase(),L=D.bkkp.filter(b=>(!q||(b.id+b.cust+b.alamat).toLowerCase().includes(q))&&!queued('saveSM',a=>a[0].linkBk===b.id));
 $('#bc').textContent=L.length+' kiriman menunggu barang rusak';
 $('#bl').innerHTML=L.map(b=>{const open=EXP.has(b.id),n=b.items.length,qe=queued('editBK',a=>a[0]===b.id);
  return '<div class="c" style="border-left:5px solid #d9923b"><b>'+esc(b.cust)+'</b> <span class="m">'+esc(b.alamat)+'</span><div class="m">'+b.id+' &bull; '+b.tgl+' &bull; '+esc(b.penjual)+' &bull; '+n+' item</div>'+
  (open?b.items:b.items.slice(0,2)).map(i=>'<div class="m">'+i.qty+' &times; <b>'+esc(i.kode)+'</b> '+esc(dsc(i.kode))+'</div>').join('')+(n>2?'<a href="#" onclick="EXP.has(\''+b.id+'\')?EXP.delete(\''+b.id+'\'):EXP.add(\''+b.id+'\');rBP();return false">'+(open?'Tutup':'+'+(n-2)+' item lagi')+'</a>':'')+
  '<div class="m" style="color:#8a5a14">'+(!b.sj?'Admin belum upload foto surat jalan':'Sudah difoto admin, tidak bisa diedit')+(qe?' &middot; edit dikirim...':'')+'</div><div class="q" style="margin-top:8px"><button class="b"'+(b.sj?'':' disabled')+' onclick="bpSM(\''+b.id+'\')">Input SM</button><button class="b2"'+(b.sj||qe?' disabled':'')+' onclick="bpEdit(\''+b.id+'\')">Edit</button></div></div>'}).join('')||'<div class="c m">Tidak ada kiriman yang menunggu barang rusak.</div>'}
function bpSM(id){spB=D.bkkp.find(x=>x.id===id);if(!spB||!spB.sj)return toast('Admin belum upload foto surat jalan.');spP='';
 mdl('<h3 style="margin:0">'+esc(spB.cust)+'</h3><div class="m">'+spB.id+' | '+spB.tgl+' | Penjual '+esc(spB.penjual)+'</div><div style="margin:8px 0">'+spB.items.map(i=>i.qty+' &times; <b>'+esc(i.kode)+'</b> '+esc(dsc(i.kode))).join('<br>')+'</div><label>Nama perusahaan</label><select id="spPT">'+(D.perusahaan||[]).map(x=>'<option>'+esc(x)+'</option>').join('')+'</select><label>Foto nota pink konsumen (opsional)</label><label class="b2" style="display:inline-block;margin:0 6px 0 0">Kamera<input type="file" accept="image/*" capture="environment" hidden onchange="spPho(this)"></label><label class="b2" style="display:inline-block;margin:0">Galeri<input type="file" accept="image/*" hidden onchange="spPho(this)"></label><img id="spV" hidden style="max-width:100%;max-height:200px;margin-top:8px"><div class="m">Kosongkan kalau tidak ada nota pink (barang baru dikirim lebih dulu).</div><div style="display:flex;gap:8px;margin-top:10px"><button class="b2" style="flex:1" onclick="mdlX()">Batal</button><button class="b" style="flex:1" onclick="spSave()">Simpan SM</button></div>')}
async function spPho(i){const f=i.files[0];if(!f)return;spP=await shrink(f);$('#spV').src=spP;$('#spV').hidden=false}
function spSave(){enq('saveSM',[{customer:spB.cust,penjual:spB.penjual,photo:spP,perusahaan:$('#spPT').value,linkBk:spB.id,items:spB.items.map(i=>({kode:i.kode,qty:i.qty,ket:''}))}],'SM dari '+spB.id);mdlX();toast('SM dikirim di latar belakang.');rBP()}
const kpOnly=()=>String(eb.id).indexOf('BKKP')===0,ebMax=i=>!kpOnly()?1e9:(i.o>0?(D.bagus?i.o+bagus(i.kode):1e9):bagus(i.kode));
function bpEdit(id){const b=D.bkkp.find(x=>x.id===id);if(!b||b.sj)return toast(id+' sudah difoto surat jalannya, tidak bisa diedit.');eb=JSON.parse(JSON.stringify(b));eb.items.forEach(i=>i.o=i.qty);
 mdl('<h3 style="margin:0">'+esc(eb.id)+' | '+esc(eb.cust)+'</h3><div class="m">Ubah jumlah (0 = batalkan item) atau tambah barang lain.</div><div id="ebB"></div><label>Tambah barang</label><input id="ebS" placeholder="Cari kode atau nama barang" oninput="ebFind()" autocomplete="off"><div id="ebR"></div><div style="display:flex;gap:8px;margin-top:10px"><button class="b2" onclick="eb.items.forEach(i=>i.qty=0);rEb()">Batalkan semua</button><button class="b2" style="flex:1" onclick="mdlX()">Tutup</button><button class="b" style="flex:1" id="ebGo" onclick="ebSave()">Simpan</button></div>');rEb()}
function rEb(){$('#ebB').innerHTML=eb.items.map((i,x)=>'<div class="r"><div><b>'+esc(i.kode)+'</b>'+(i.o===0?' <span class="m">baru</span>':'')+(i.qty===0?' <span style="color:#b3261e">dibatalkan</span>':'')+'<div class="m">'+esc(dsc(i.kode))+'</div></div><div class="q"><button class="b2" onclick="ebQ('+x+','+(i.qty-1)+')">-</button><input type="number" inputmode="numeric" value="'+i.qty+'" onchange="ebQ('+x+',this.value)"><button class="b2" onclick="ebQ('+x+','+(i.qty+1)+')">+</button></div></div>').join('');$('#ebGo').disabled=!eb.items.some(i=>i.qty!==i.o)}
function ebQ(x,v){const i=eb.items[x];i.qty=Math.max(0,Math.min(ebMax(i),Math.floor(+v||0)));rEb()}
function ebFind(){const q=$('#ebS').value.toLowerCase().trim(),h=new Set(eb.items.map(i=>i.kode));
 $('#ebR').innerHTML=!q?'':D.items.map((i,n)=>[i,n]).filter(a=>!h.has(a[0][0])&&(!kpOnly()||!D.bagus||bagus(a[0][0])>0)&&(a[0][0]+' '+a[0][1]).toLowerCase().includes(q)).slice(0,8).map(a=>'<div class="r"><div><b>'+esc(a[0][0])+'</b>'+(kpOnly()&&D.bagus?' <span class="m">stok '+bagus(a[0][0])+'</span>':'')+'<div class="m">'+esc(a[0][1])+'</div></div><button class="b" onclick="ebAdd('+a[1]+')">Tambah</button></div>').join('')||'<div class="m">Tidak ditemukan.</div>'}
function ebAdd(n){eb.items.push({kode:D.items[n][0],qty:1,o:0});$('#ebS').value='';$('#ebR').innerHTML='';rEb()}
function ebSave(){const it=eb.items.filter(i=>i.qty>0).map(i=>({kode:i.kode,qty:i.qty}));
 if(!confirm(it.length?'Simpan perubahan '+eb.id+'? Pesan di Telegram ikut diedit.':'Batalkan seluruh '+eb.id+'?'))return;
 enq('editBK',[eb.id,{items:it,sales:true}],'Edit '+eb.id);mdlX();toast('Perubahan dikirim di latar belakang.');rBP()}
/* ---- tanda terima SM: gambar dibuat di HP, dikirim ke Telegram lewat antrean ---- */
HOOK.saveSM=r=>{if(!r||!r.tt)return;const img=ttImage(r.tt);enq('uploadTT',[r.id,img],'Tanda terima '+r.id);SHD={i:img,n:r.id+'-tanda-terima.png'};
 mdl('<h3 style="margin:0">'+esc(r.id)+' tersimpan</h3><img src="'+img+'" style="max-width:100%;border:1px solid #ccc;margin:8px 0"><div class="m">Tanda terima dikirim ke Telegram di latar belakang.</div><button class="b" style="width:100%;margin-top:8px" onclick="shareDataUrl(SHD.i,SHD.n)">Bagikan tanda terima ke konsumen</button><button class="b2" style="width:100%;margin-top:6px" onclick="mdlX()">Selesai</button>')};
async function shareDataUrl(u,name){const f=new File([Uint8Array.from(atob(u.split(',')[1]),ch=>ch.charCodeAt(0))],name,{type:'image/png'});
 try{if(navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f],title:name});else throw 0}
 catch(e){if(e&&e.name==='AbortError')return;const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=name;document.body.appendChild(a);a.click();a.remove();toast('Share tidak didukung, file diunduh.')}}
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
