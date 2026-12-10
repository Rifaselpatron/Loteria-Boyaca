// ===============================
// CONFIGURACIÓN: CAMBIA ESTOS DATOS
// ===============================
const WHATSAPP = "573216513686"; // WhatsApp de atención, con código de país
const X_URL = "https://x.com/"; // Enlace genérico hasta configurar tus redes
const BANK_KEY = "29700056307";
const BANK_NAME = "Emeli Rodríguez";
// ===============================

const TOTAL = 10000;

/*
  NÚMEROS MARCADOS COMO VENDIDOS / NO DISPONIBLES
  ----------------------------------------------
  Se conservan los números que ya estaban marcados:
  6001–6499 y 6600–7423.
  Además, se agregan los números solicitados previamente y los 600 números nuevos indicados.
*/
const RESERVED_NUMBERS = [
  ...Array.from({length: 499}, (_, i) => 6001 + i),
  ...Array.from({length: 824}, (_, i) => 6600 + i),
  ...Array.from({length: 1323}, (_, i) => 1000 + i),
  ...Array.from({length: 600}, (_, i) => 100 + i),
  // Números solicitados como vendidos: 2323–2999, 4000–4990 y 5000–5922.
  ...Array.from({length: 677}, (_, i) => 2323 + i),
  ...Array.from({length: 991}, (_, i) => 4000 + i),
  ...Array.from({length: 923}, (_, i) => 5000 + i),
  // Números enviados como vendidos: 9000–9999, excepto 9061.
  ...Array.from({length: 1000}, (_, i) => 9000 + i).filter(n => n !== 9061),
  // 600 números adicionales solicitados como vendidos.
  700, 701, 702, 703, 704, 705, 706, 707, 708, 709, 710, 711, 712, 713, 714, 715, 716, 717, 718, 719, 720, 721, 722, 723, 724, 725, 726, 727, 728, 729, 730, 731, 732, 733, 734, 735, 736, 737, 738, 739, 740, 741, 742, 743, 744, 745, 746, 747, 748, 749, 750, 751, 752, 753, 754, 755, 756, 757, 758, 759, 760, 761, 762, 763, 764, 765, 766, 767, 768, 769, 770, 771, 772, 773, 774, 775, 776, 777, 778, 779, 780, 781, 782, 783, 784, 785, 786, 787, 788, 789, 790, 791, 792, 793, 794, 795, 796, 797, 798, 799, 800, 801, 802, 803, 804, 805, 806, 807, 808, 809, 810, 811, 812, 813, 814, 815, 817, 818, 821, 822, 823, 824, 825, 826, 827, 828, 829, 830, 838, 839, 840, 841, 842, 843, 844, 846, 847, 848, 849, 860, 861, 862, 864, 865, 866, 867, 868, 869, 870, 871, 872, 874, 875, 876, 877, 878, 879, 880, 881, 882, 883, 884, 886, 887, 888, 890, 891, 892, 893, 894, 896, 897, 899, 900, 902, 903, 904, 905, 906, 907, 908, 909, 920, 922, 924, 925, 926, 927, 929, 940, 942, 944, 945, 946, 947, 949, 950, 952, 954, 955, 956, 957, 959, 960, 962, 964, 965, 966, 967, 969, 970, 972, 974, 975, 976, 977, 979, 990, 992, 994, 995, 996, 997, 999, 4991, 4992, 4993, 4994, 4995, 4996, 4997, 4998, 4999, 5924, 5925, 5926, 5927, 5929, 5940, 5942, 5944, 5945, 5946, 5947, 5949, 5950, 5952, 5954, 5955, 5956, 5957, 5959, 5960, 5962, 5964, 5965, 5966, 5967, 5969, 5970, 5972, 5974, 5975, 5976, 5977, 5979, 5982, 5983, 5984, 5985, 5986, 5987, 5988, 5989, 5990, 5992, 5994, 5995, 5996, 5997, 5999, 6000, 6500, 7424, 7425, 7426, 7427, 7428, 7429, 7430, 7431, 7432, 7433, 7434, 7435, 7436, 7437, 7438, 7439, 7440, 7441, 7442, 7443, 7444, 7445, 7446, 7447, 7448, 7449, 7450, 7451, 7452, 7453, 7454, 7455, 7456, 7457, 7458, 7459, 7460, 7461, 7462, 7463, 7464, 7465, 7466, 7467, 7468, 7469, 7470, 7471, 7472, 7473, 7474, 7475, 7476, 7477, 7478, 7479, 7480, 7483, 7484, 7485, 7487, 7488, 7489, 7490, 7491, 7492, 7493, 7494, 7495, 7496, 7497, 7498, 7499, 7500, 7531, 7533, 7534, 7535, 7537, 7538, 7539, 7543, 7544, 7545, 7547, 7548, 7549, 7553, 7554, 7555, 7557, 7558, 7559, 7573, 7574, 7575, 7577, 7578, 7579, 7583, 7584, 7585, 7587, 7588, 7589, 7593, 7594, 7595, 7597, 7598, 7599, 7733, 7734, 7735, 7737, 7738, 7739, 7743, 7744, 7745, 7747, 7748, 7749, 7753, 7754, 7755, 7757, 7758, 7759, 7773, 7774, 7775, 7778, 7779, 7783, 7784, 7785, 7787, 7788, 7789, 7793, 7794, 7795, 7797, 7798, 7799, 7833, 7834, 7835, 7837, 7838, 7839, 7843, 7844, 7845, 7933, 7934, 7935, 7937, 7938, 7939, 7943, 7944, 7945, 7947, 7948, 7949, 7953, 7954, 7955, 7957, 7958, 7959, 7973, 7974, 7975, 7977, 7978, 7979, 7983, 7984, 7985, 7988, 7989, 7993, 7994, 7995, 7997, 7998, 7999, 8333, 8334, 8335, 8337, 8338, 8339, 8343, 8344, 8345, 8347, 8348, 8349, 8353, 8354, 8355, 8357, 8358, 8359, 8373, 8374, 8375, 8377, 8378, 8379, 8383, 8384, 8385, 8387, 8388, 8389, 8393, 8394, 8397, 8398, 8399, 8433, 8434, 8435, 8437, 8438, 8439, 8443, 8444, 8445, 8447, 8448, 8449, 8453, 8454, 8455, 8457, 8458, 8459, 8473, 8474, 8475, 8477, 8478, 8479, 8483, 8484, 8485, 8487, 8488, 8489, 8493, 8494, 8495, 8497, 8498, 8499, 8533, 8534, 8535, 8537, 8538, 8539, 8543, 8544, 8545, 8547, 8548, 8549, 8553, 8554, 8555, 8557, 8558, 8559, 8573, 8574, 8575, 8577, 8578, 8579, 8583, 8584, 8585, 8587, 8589, 8593, 8594, 8595, 8597, 8598, 8599, 8733, 8734, 8735, 8737, 8738, 8739, 8743, 8744, 8745, 8747, 8748, 8749, 8753, 8754, 8755, 8757, 8758, 8759, 8773, 8774, 8775
];
const BLOCKED = new Set(RESERVED_NUMBERS);
const selected = new Set();


const availableEl = document.getElementById("availableCount");
const blockedEl = document.getElementById("blockedCount");
const progressPercentEl = document.getElementById("progressPercent");
const progressFillEl = document.getElementById("progressFill");
function updateInventoryStats(){
  const blockedCount = BLOCKED.size;
  const availableCount = TOTAL - blockedCount;
  const percent = Math.round((blockedCount / TOTAL) * 100);
  if(availableEl) availableEl.textContent = availableCount.toLocaleString("es-CO");
  if(blockedEl) blockedEl.textContent = blockedCount.toLocaleString("es-CO");
  if(progressPercentEl) progressPercentEl.textContent = percent;
  if(progressFillEl) progressFillEl.style.width = percent + "%";
}
updateInventoryStats();

const grid=document.getElementById("numbers");
const numberSearch=document.getElementById("numberSearch");
const resultsLabel=document.getElementById("resultsLabel");
let activeFilter="all";
const numberButtons=new Map();
const selectedCount=document.getElementById("selectedCount");
const selectedText=document.getElementById("selectedText");
const totalPrice=document.getElementById("totalPrice");
const reserveBtn=document.getElementById("reserveBtn");
const stickyCheckout=document.getElementById("stickyCheckout");
const stickyNumbers=document.getElementById("stickyNumbers");
const stickyCount=document.getElementById("stickyCount");
const stickyTotal=document.getElementById("stickyTotal");
const stickyPayBtn=document.getElementById("stickyPayBtn");

function fmt(n){return String(n).padStart(4,"0");}
function money(value){return "$"+value.toLocaleString("es-CO")+" COP";}

/* Promoción: 1 boleta = $50.000 COP; cada grupo de 5 = $95.000 COP.
   Los números adicionales fuera de grupos completos de 5 cuestan $50.000 cada uno. */
function calculatePrice(count){
  const groupsOfFive = Math.floor(count / 5);
  const remaining = count % 5;
  return groupsOfFive * 95000 + remaining * 50000;
}

function render(){
 const frag=document.createDocumentFragment();
 for(let n=1;n<=TOTAL;n++){
  const b=document.createElement("button");
  b.type="button";
  b.className="number "+(BLOCKED.has(n)?"unavailable":"available");
  b.textContent=fmt(n);
  if(BLOCKED.has(n)){
   b.disabled=true;b.title="No disponible";
  }else{
   b.title="Seleccionar número";
   b.addEventListener("click",()=>toggle(n,b));
  }
  numberButtons.set(n,b);
  frag.appendChild(b);
 }
 grid.appendChild(frag);
 applyNumberFilters();
}

function toggle(n,b){
 if(BLOCKED.has(n)) return;
 if(selected.has(n)){selected.delete(n);b.classList.remove("selected");}
 else{selected.add(n);b.classList.add("selected");}
 update();
 if(activeFilter==="selected") applyNumberFilters();
} 

function applyNumberFilters(){
 const query=(numberSearch?.value||"").replace(/\D/g,"").slice(0,4);
 let visible=0;
 numberButtons.forEach((button,n)=>{
   const isBlocked=BLOCKED.has(n);
   const matchesQuery=!query || fmt(n).includes(query);
   const matchesFilter=activeFilter==="all" ||
     (activeFilter==="available" && !isBlocked) ||
     (activeFilter==="blocked" && isBlocked) ||
     (activeFilter==="selected" && selected.has(n));
   const show=matchesQuery && matchesFilter;
   button.hidden=!show;
   if(show) visible++;
 });
 if(resultsLabel) resultsLabel.textContent=`Mostrando ${visible.toLocaleString("es-CO")} de 10.000 números`;
}

function update(){
 const nums=[...selected].sort((a,b)=>a-b);
 const count=nums.length;
 const price=calculatePrice(count);

 selectedCount.textContent=count;
 selectedText.textContent=count
  ? "🎟️ Números seleccionados: "+nums.map(fmt).join(", ")
  : "Aún no has seleccionado números.";

 totalPrice.textContent=money(price);
 reserveBtn.textContent=count
  ? `💳 PAGAR — ${money(price)}`
  : "💳 PAGAR — $0 COP";
 reserveBtn.disabled=!count;

 // Barra inferior: aparece automáticamente cuando hay una selección.
 if(stickyCheckout){
   stickyCheckout.classList.toggle("show", count>0);
   stickyNumbers.textContent=count
     ? nums.map(fmt).join(", ")
     : "Selecciona tus números";
   stickyCount.textContent=count;
   stickyTotal.textContent=money(price);
   stickyPayBtn.disabled=!count;
   stickyPayBtn.textContent=count ? `💳 PAGAR — ${money(price)}` : "💳 PAGAR";
 }


}

function openPaymentModal(){
 if(!selected.size){
   alert("🎟️ Selecciona al menos un número disponible.");
   return;
 }
 const nums=[...selected].sort((a,b)=>a-b);
 const price=calculatePrice(nums.length);
 const modalNumbers = document.getElementById('modalNumbers');
 const modalCount = document.getElementById('modalCount');
 const modalTotal = document.getElementById('modalTotal');
 const paymentModal = document.getElementById('paymentModal');
 if(!modalNumbers || !modalCount || !modalTotal || !paymentModal){
   alert('No se pudo abrir el resumen de pago. Recarga la página e inténtalo de nuevo.');
   return;
 }
 // Escribe el resumen completo antes de mostrar el modal.
 modalNumbers.textContent = nums.map(fmt).join(', ');
 modalCount.textContent = String(nums.length);
 modalTotal.textContent = money(price);

 paymentModal.classList.add('show');
 paymentModal.setAttribute('aria-hidden','false');
 document.body.classList.add('modal-open');
}

function closePaymentModal(){
 document.getElementById('paymentModal').classList.remove('show');
 document.getElementById('paymentModal').setAttribute('aria-hidden','true');
 document.body.classList.remove('modal-open');
}

document.getElementById('closePaymentModal').onclick=closePaymentModal;
document.getElementById('paymentModalBackdrop').onclick=closePaymentModal;

document.addEventListener('keydown',(e)=>{
 if(e.key==='Escape') closePaymentModal();
});

function openWhatsApp(message){
 const phone = String(WHATSAPP).replace(/\D/g, "");
 const text = encodeURIComponent(message);
 const url = `https://api.whatsapp.com/send?phone=${phone}&text=${text}`;
 // Usamos location en vez de window.open para evitar que el navegador bloquee la ventana emergente.
 window.location.href = url;
}

document.getElementById('modalWhatsappBtn').onclick=()=>{
 const nums=[...selected].sort((a,b)=>a-b).map(fmt).join(", ");
 const price=calculatePrice(selected.size);
 const msg=`Hola, quiero confirmar mis números de la rifa.\n\n🎟️ Números: ${nums}\n🔢 Cantidad: ${selected.size}\n💰 Total: ${money(price)}\n🏦 Bancolombia\nTitular: Emeli Rodríguez\nLlave Bre-B: 29700056307\nTipo de cuenta: Ahorros\n📲 Realicé el pago por medio de la Llave Bre-B y envío el comprobante para confirmar la compra y solicitar mi factura.`;
 openWhatsApp(msg);
};

document.getElementById("clearBtn").onclick=()=>{
 selected.clear();
 document.querySelectorAll(".number.selected").forEach(x=>x.classList.remove("selected"));
 update();
 applyNumberFilters();
};

numberSearch?.addEventListener("input",applyNumberFilters);
document.querySelectorAll(".filter-tab").forEach(tab=>{
 tab.addEventListener("click",()=>{
   activeFilter=tab.dataset.filter;
   document.querySelectorAll(".filter-tab").forEach(item=>item.classList.toggle("active",item===tab));
   applyNumberFilters();
 });
});

reserveBtn.onclick=openPaymentModal;
stickyPayBtn.onclick=openPaymentModal;
document.getElementById("whatsappBtn").onclick=()=>{
 const price=calculatePrice(selected.size);
 const nums=[...selected].sort((a,b)=>a-b).map(fmt).join(", ");
 const msg=selected.size
   ? `Hola, quiero enviar mis números para la rifa.\n\n🎟️ Números: ${nums}\n💰 Total: ${money(price)}.\n📲 Estos son los números que deseo solicitar.`
   : "Hola, quiero enviar mis números para la rifa. Estos son los números que deseo solicitar.";
 openWhatsApp(msg);
};

document.querySelectorAll(".copy-btn").forEach(btn=>{
 btn.addEventListener("click", async ()=>{
  const target=document.getElementById(btn.dataset.copy);
  const value=target ? target.textContent.trim() : "";
  try { await navigator.clipboard.writeText(value); }
  catch(e) { const field=document.createElement("textarea"); field.value=value; document.body.appendChild(field); field.select(); document.execCommand("copy"); field.remove(); }
  const old=btn.textContent; btn.textContent="✅ ¡Copiado!"; btn.classList.add("copied");
  setTimeout(()=>{btn.textContent=old;btn.classList.remove("copied");},1600);
 });
});
document.querySelectorAll('.socials a:first-child, .footer-links a:first-child').forEach(a=>a.href=X_URL);
update();
render();
