const dateNode=document.getElementById('today');const clockNode=document.getElementById('clock');
function updateClock(){const now=new Date();dateNode.textContent=new Intl.DateTimeFormat('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(now);clockNode.textContent=new Intl.DateTimeFormat('id-ID',{hour:'2-digit',minute:'2-digit',hour12:false}).format(now)}
updateClock();setInterval(updateClock,30000);
const dialog=document.getElementById('infoDialog'),title=document.getElementById('dialogTitle'),message=document.getElementById('dialogText');
const labels={yasin:'Surat Yasin',tahlil:'Bacaan Tahlil',quran:'Al-Qur’an',doa:'Kumpulan Doa'};
const descriptions={yasin:'Bagian Surat Yasin akan menampilkan teks Arab, latin, terjemahan, audio, dan penanda bacaan.',tahlil:'Susunan bacaan tahlil akan dilengkapi teks Arab, latin, terjemahan, dan urutan bacaan.',quran:'Mushaf Al-Qur’an dirancang dengan daftar surah, juz, pencarian, dan penanda bacaan.',doa:'Kumpulan doa harian dan doa arwah akan disusun berdasarkan kategori.'};
function showDialog(heading,body){title.textContent=heading;message.textContent=body;dialog.showModal()}
function closeDialog(){dialog.close()}
document.querySelectorAll('[data-page]').forEach(button=>button.addEventListener('click',()=>showDialog(labels[button.dataset.page],descriptions[button.dataset.page])));
document.getElementById('closeDialog').addEventListener('click',closeDialog);document.getElementById('okDialog').addEventListener('click',closeDialog);
document.getElementById('searchBtn').addEventListener('click',()=>showDialog('Pencarian','Pencarian ayat dan doa akan tersedia setelah konten bacaan dimasukkan.'));
document.getElementById('settingsBtn').addEventListener('click',()=>showDialog('Pengaturan','Pengaturan ukuran huruf, tema, audio, dan mode offline akan tersedia di bagian ini.'));
document.getElementById('navSettings').addEventListener('click',()=>{setActive('settings');showDialog('Pengaturan','Atur kenyamanan membaca, ukuran huruf, tema, dan audio.')});
document.getElementById('bookmarkBtn').addEventListener('click',()=>{setActive('bookmark');showDialog('Favorit bacaan','Ayat dan bacaan yang Anda tandai akan tersimpan di sini.')});
document.getElementById('navReading').addEventListener('click',()=>{setActive('reading');showDialog('Daftar bacaan','Pilih Surat Yasin, Tahlil, Al-Qur’an, atau Kumpulan Doa dari beranda.')});
document.getElementById('allReadings').addEventListener('click',()=>{setActive('reading');showDialog('Semua bacaan','Pilih salah satu bacaan dari empat kategori di beranda.')});
function setActive(key){document.querySelectorAll('.nav-item').forEach(item=>item.classList.toggle('active',item.dataset.nav===key))}
document.querySelector('[data-nav="home"]').addEventListener('click',()=>{setActive('home');window.scrollTo({top:0,behavior:'smooth'})});
if('serviceWorker'in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js?v=8').catch(()=>{}))}
