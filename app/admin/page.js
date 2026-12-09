'use client';
import { useState } from 'react';

export default function AdminPage() {
  const [clave, setClave] = useState('');
  const [autorizado, setAutorizado] = useState(false);
  const [citas, setCitas] = useState([]);
  const [error, setError] = useState(false);
  const [cargando, setCargando] = useState(false);

  const cargarCitas = async (e) => {
    if (e) e.preventDefault();
    setCargando(true);
    setError(false);

    const res = await fetch(`/api/citas?clave=${encodeURIComponent(clave)}`);
    setCargando(false);

    if (res.status === 401) {
      setError(true);
      return;
    }

    const data = await res.json();
    if (data.autorizado) {
      setAutorizado(true);
      setCitas(data.citas);
    }
  };

  if (!autorizado) {
    return (
      <div style={{ maxWidth: '360px', margin: '60px auto', background: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', textAlign: 'center' }}>
        <h2 style={{ color: '#2e7d32', marginTop: 0 }}>Acceso Privado</h2>
        <p style={{ color: '#666', fontSize: '14px' }}>Ingresa tu clave de administrador para ver las citas agendadas.</p>
        <form onSubmit={cargarCitas}>
          <input type="password" required placeholder="Contraseña" value={clave} onChange={e => setClave(e.target.value)}
            style={{ width: '100%', padding: '12px', margin: '15px 0', border: '1px solid #ccc', borderRadius: '6px', boxSizing: 'border-box', fontSize: '16px' }} />
          <button type="submit" disabled={cargando}
            style={{ width: '100%', padding: '12px', backgroundColor: '#1b5e20', color: 'white', border: 'none', borderRadius: '6px', fontSize: '16px', cursor: 'pointer', fontWeight: 'bold' }}>
            {cargando ? 'Verificando...' : 'Ingresar'}
          </button>
        </form>
        {error && <p style={{ color: '#d32f2f', fontSize: '13px', marginTop: '10px' }}>Contraseña incorrecta</p>}
      </div>
    );
  }

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ maxWidth: '950px', margin: '0 auto', background: 'white', padding: '25px', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', overflowX: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ color: '#2e7d32', margin: 0 }}>Registro de Citas ({citas.length})</h2>
          <button onClick={() => cargarCitas()} style={{ padding: '8px 16px', fontSize: '14px', backgroundColor: '#0277bd', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
            Actualizar Lista
          </button>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px', fontSize: '14px' }}>
          <thead>
            <tr style={{ backgroundColor: '#2e7d32', color: 'white', textAlign: 'left' }}>
              <th style={{ padding: '12px' }}>Registro</th>
              <th style={{ padding: '12px' }}>Nombre</th>
              <th style={{ padding: '12px' }}>Teléfono</th>
              <th style={{ padding: '12px' }}>Correo</th>
              <th style={{ padding: '12px' }}>Servicio</th>
              <th style={{ padding: '12px' }}>Fecha Cita</th>
              <th style={{ padding: '12px' }}>Hora</th>
            </tr>
          </thead>
          <tbody>
            {citas.length === 0 ? (
              <tr><td colSpan="7" style={{ padding: '20px', textAlign: 'center' }}>Aún no hay citas registradas.</td></tr>
            ) : (
              citas.map(c => (
                <tr key={c.id} style={{ borderBottom: '1px solid #e0e0e0' }}>
                  <td style={{ padding: '12px' }}>{new Date(c.created_at).toLocaleDateString('es-MX')}</td>
                  <td style={{ padding: '12px', fontWeight: 'bold' }}>{c.nombre}</td>
                  <td style={{ padding: '12px' }}>{c.telefono}</td>
                  <td style={{ padding: '12px' }}>{c.correo}</td>
                  <td style={{ padding: '12px' }}>{c.servicio}</td>
                  <td style={{ padding: '12px' }}>{c.fecha}</td>
                  <td style={{ padding: '12px' }}>{c.hora}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}