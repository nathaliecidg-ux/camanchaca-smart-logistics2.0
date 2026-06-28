function login(){
  document.getElementById('loginScreen').style.display='none';
  document.getElementById('app').style.display='block';
  toast('Bienvenida a Camanchaca Smart Logistics');
}
function logout(){location.reload();}
function showPage(id, btn){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  if(btn){
    document.querySelectorAll('nav button').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
  }
}
function modal(title,text){
  document.getElementById('modalTitle').innerText=title;
  document.getElementById('modalText').innerText=text;
  document.getElementById('modal').classList.add('show');
}
function hideModal(){document.getElementById('modal').classList.remove('show');}
function closeModal(e){if(e.target.id==='modal')hideModal();}
function toast(text){
  const t=document.getElementById('toast');
  t.innerText=text;
  t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'),3500);
}
function toggleChat(){document.getElementById('chat').classList.toggle('show');}
function openNotifications(){
  modal('Centro de notificaciones','1) Stock crítico: Motor M320. 2) Proveedor SKF presenta retraso estimado. 3) IA recomienda compra preventiva de Correa A50.');
  document.getElementById('notifCount').innerText='0';
}
function toggleDark(){document.body.classList.toggle('dark');}
function simulateOperation(){
  toast('Simulación iniciada: solicitud creada, IA activada y camión en ruta.');
  document.getElementById('stockTotal').innerText='528';
  document.getElementById('ordersTotal').innerText='13';
  document.getElementById('alertsTotal').innerText='3';
  showPage('control');
  setTimeout(()=>toast('IA detectó riesgo de quiebre en Correa A50'),1200);
  setTimeout(()=>toast('Proveedor ABB recibió orden de compra simulada'),2600);
  setTimeout(()=>toast('Camión TRK-07 inició seguimiento GPS'),4200);
}
function filterInventory(){
  const val=document.getElementById('searchInv').value.toLowerCase();
  document.querySelectorAll('#inventoryTable tbody tr').forEach(row=>{
    row.style.display=row.innerText.toLowerCase().includes(val)?'':'none';
  });
}
setInterval(()=>{
  const s=62+Math.floor(Math.random()*13);
  const speed=document.getElementById('speed');
  const speedLive=document.getElementById('speedLive');
  if(speed) speed.innerText=s+' km/h';
  if(speedLive) speedLive.innerText=s+' km/h';
},2200);
