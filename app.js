const SUPABASE_URL = "https://bgistirnospxvtpdzmwa.supabase.co";
const SUPABASE_KEY = "sb_publishable_L6D_oHoEu0aK-aSOOwYn6g_YlrzNgoE";

let tiempo = 3600;

async function validarCodigo(codigo, tipo){
  let res = await fetch(SUPABASE_URL + "/rest/v1/codigos?codigo=eq." + codigo + "&tipo=eq." + tipo + "&usado=eq.false", {
    headers: { apikey: SUPABASE_KEY, Authorization: "Bearer " + SUPABASE_KEY }
  });
  let datos = await res.json();
  return datos.length > 0;
}

async function entrar(){
  let c = document.getElementById('codigo').value;
  let ok = await validarCodigo(c, 'MAGISTRAL');
  if(!ok){
    document.getElementById('error').innerText = 'Código inválido o vencido. Pide uno nuevo.';
    return;
  }
  document.getElementById('login').style.display = 'none';
  document.getElementById('home').style.display = 'block';
  setInterval(()=>{
    tiempo--;
    let m = Math.floor(tiempo/60);
    let s = tiempo % 60;
    document.getElementById('timer').innerText = m + ':' + (s<10?'0':'') + s;
    if(tiempo <= 0){
      alert('Sesión terminada. Ingresa un nuevo código.');
      location.reload();
    }
  }, 1000);
}

function buscar(){}

async function descargar(){
  let c = document.getElementById('codigoApp').value;
  let ok = await validarCodigo(c, 'APP');
  if(!ok){
    document.getElementById('msgDescarga').innerText = 'Código de app inválido o ya usado.';
    return;
  }
  document.getElementById('msgDescarga').innerText = 'Código válido. Descargando Nómina Clara...';
  window.location.href = "https://github.com/JoseAngel9491/nomina-clara/releases/download/v1.0/app-debug.apk";
}
