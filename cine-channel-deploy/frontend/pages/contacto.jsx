import { useState } from 'react';
export default function Contacto() {
  const [nombre,setNombre] = useState(''); const [email,setEmail] = useState(''); const [mensaje,setMensaje] = useState(''); const [enviado,setEnviado] = useState(false);
  const handleSubmit = async e => {
    e.preventDefault();
    await fetch('/api/contacto', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({nombre,email,mensaje})});
    setEnviado(true);
  };
  if (enviado) return <div style={{padding:40,color:'#fff',background:'#000'}}>¡Gracias! Te responderemos pronto.</div>;
  return (
    <div style={{padding:40,color:'#fff',background:'#000',minHeight:'100vh'}}>
      <h1>Contacto y Soporte</h1>
      <form onSubmit={handleSubmit}>
        <div><label>Nombre</label><input value={nombre} onChange={e=>setNombre(e.target.value)} required /></div>
        <div><label>Email</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} required /></div>
        <div><label>Mensaje</label><textarea value={mensaje} onChange={e=>setMensaje(e.target.value)} required /></div>
        <button type="submit" style={{background:'#c53030',color:'#fff'}}>Enviar mensaje</button>
      </form>
    </div>
  );
}
