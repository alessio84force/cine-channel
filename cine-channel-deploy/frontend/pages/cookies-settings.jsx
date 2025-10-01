import { useState, useEffect } from 'react';
export default function CookiesSettings() {
  const [preference,setPreference] = useState(null);
  useEffect(()=>{ setPreference(localStorage.getItem('cookies-preference') || 'no-establecida'); },[]);
  const update = v => { localStorage.setItem('cookies-preference', v); setPreference(v); };
  return (
    <div style={{padding:40,color:'#fff',background:'#000',minHeight:'100vh'}}>
      <h1>Configuración de Cookies</h1>
      <p>Tu preferencia actual: {preference}</p>
      <div style={{marginTop:16}}>
        <button onClick={()=>update('rechazadas')}>Rechazar</button>
        <button onClick={()=>update('aceptadas')} style={{marginLeft:8}}>Aceptar</button>
      </div>
    </div>
  );
}
