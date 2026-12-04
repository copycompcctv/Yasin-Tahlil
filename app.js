const dateNode=document.getElementById('today');
const clockNode=document.getElementById('clock');
function updateClock(){
 const now=new Date();
 dateNode.textContent=new Intl.DateTimeFormat('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(now);
 clockNode.textContent=new Intl.DateTimeFormat('id-ID',{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).format(now);
}
updateClock();setInterval(updateClock,1000);
const dialog=document.getElementById('infoDialog'),title=document.getElementById('dialogTitle'),message=document.getElementById('dialogText');
const labels={yasin:'Surat Yasin',tahlil:'Bacaan Tahlil',quran:'Al-Qur’an',doa:'Kumpulan Doa'};
document.querySelectorAll('[data-page]').forEach(button=>button.addEventListener('click',()=>{title.textContent=labels[button.dataset.page];message.textContent='Bagian ini akan diisi dengan naskah Arab, transliterasi, dan terjemahan dari sumber yang diperiksa. Teks ayat tidak akan ditampilkan sebelum diverifikasi.';dialog.showModal()}));
function close(){dialog.close()}document.getElementById('closeDialog').addEventListener('click',close);document.getElementById('okDialog').addEventListener('click',close);
document.getElementById('menuBtn').addEventListener('click',()=>{title.textContent='Menu';message.textContent='Surat Yasin • Tahlil • Al-Qur’an • Kumpulan Doa';dialog.showModal()});
document.getElementById('settingsBtn').addEventListener('click',()=>{title.textContent='Pengaturan';message.textContent='Pengaturan ukuran huruf, tema gelap, audio, dan mode offline akan ditambahkan.';dialog.showModal()});
if('serviceWorker'in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(()=>{}))}