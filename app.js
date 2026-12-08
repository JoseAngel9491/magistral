let tiempo = 3600;
function entrar(){
  let c = document.getElementById('codigo').value;
  if(!c.startsWith('MAG-')){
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
function buscar(){
  // Por ahora solo tenemos Nómina Clara, aquí filtras después
}
function descargar(){
  let c = document.getElementById('codigoApp').value;
  if(!c.startsWith('NC-')){
    document.getElementById('msgDescarga').innerText = 'Código de app inválido.';
    return;
  }
  document.getElementById('msgDescarga').innerText = 'Descarga lista. APK Nómina Clara v1.0';
}
