import { useEffect, useState } from 'react';

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const pref = localStorage.getItem('cookies-preference');
    if (!pref) setVisible(true);
  }, []);
  const aceptar = () => {
    localStorage.setItem('cookies-preference','aceptadas');
    setVisible(false);
  };
  const rechazar = () => {
    localStorage.setItem('cookies-preference','rechazadas');
    setVisible(false);
  };
  if (!visible) return null;
  return (
    <div style={{position:'fixed',bottom:0,left:0,right:0,background:'#000',color:'#fff',padding:16,zIndex:50}}>
      <span style={{maxWidth:800,display:'inline-block'}}>Usamos cookies propias y de terceros para analizar el uso del sitio y mejorar tu experiencia. Consulta nuestra <a href="/politica-privacidad">Política de Cookies</a>.</span>
      <div style={{float:'right'}}>
        <button onClick={rechazar} style={{marginRight:8}}>Rechazar</button>
        <button onClick={aceptar} style={{background:'#c53030',color:'#fff'}}>Aceptar</button>
      </div>
    </div>
  );
}
