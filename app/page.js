'use client';
import { useState } from 'react';

export default function ReservaPage() {
  const [form, setForm] = useState({
    nombre: '', telefono: '', correo: '',
    servicio: 'Consulta de Primera Vez', fecha: '', hora: '09:00 AM'
  });
  const [cargando, setCargando] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState('');

  const hoy = new Date().toISOString().split('T')[0];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCargando(true);

    const res = await fetch('/api/citas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });

    const data = await res.json();
    setCargando(false);

    if (data.exito) {
      setWhatsappUrl(data.whatsappUrl);
      window.open(data.whatsappUrl, '_blank');
    } else {
      alert('Error al guardar la cita: ' + data.error);
    }
  };

  const inputStyle = {
    width: '100%', padding: '10px 12px', marginBottom: '16px',
    border: '1px solid #ccc', borderRadius: '6px', boxSizing: 'border-box', fontSize: '15px'
  };

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ maxWidth: '480px', margin: '0 auto', background: '#fff', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.08)' }}>
        {!whatsappUrl ? (
          <>
            <h2 style={{ color: '#2e7d32', marginTop: 0, textAlign: 'center' }}>Agenda tu Consulta</h2>
            <p style={{ textAlign: 'center', color: '#666', fontSize: '14px', marginBottom: '25px' }}>
              Completa tus datos para reservar tu sesión nutricional
            </p>
            <form onSubmit={handleSubmit}>
              <label style={{ display: 'block', marginBottom: '6px', fontWeight: '600', fontSize: '14px' }}>Nombre completo *</label>
              <input type="text" required placeholder="Ej. Ana García" style={inputStyle}
                value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} />

              <label style={{ display: 'block', marginBottom: '6px', fontWeight: '600', fontSize: '14px' }}>WhatsApp / Teléfono *</label>
              <input type="tel" required placeholder="Ej. 55 1234 5678" style={inputStyle}
                value={form.telefono} onChange={e => setForm({ ...form, telefono: e.target.value })} />

              <label style={{ display: 'block', marginBottom: '6px', fontWeight: '600', fontSize: '14px' }}>Correo electrónico *</label>
              <input type="email" required placeholder="correo@ejemplo.com" style={inputStyle}
                value={form.correo} onChange={e => setForm({ ...form, correo: e.target.value })} />

              <label style={{ display: 'block', marginBottom: '6px', fontWeight: '600', fontSize: '14px' }}>Tipo de consulta *</label>
              <select style={inputStyle} value={form.servicio} onChange={e => setForm({ ...form, servicio: e.target.value })}>
                <option value="Consulta de Primera Vez">Consulta de Primera Vez (Valoración + Plan)</option>
                <option value="Consulta de Seguimiento">Consulta de Seguimiento</option>
                <option value="Nutrición Deportiva">Nutrición Deportiva</option>
                <option value="Consulta Online">Consulta Online (Videollamada)</option>
              </select>

              <label style={{ display: 'block', marginBottom: '6px', fontWeight: '600', fontSize: '14px' }}>Fecha deseada *</label>
              <input type="date" required min={hoy} style={inputStyle}
                value={form.fecha} onChange={e => setForm({ ...form, fecha: e.target.value })} />

              <label style={{ display: 'block', marginBottom: '6px', fontWeight: '600', fontSize: '14px' }}>Horario preferido *</label>
              <select style={inputStyle} value={form.hora} onChange={e => setForm({ ...form, hora: e.target.value })}>
                <option value="08:00 AM">08:00 AM</option>
                <option value="09:00 AM">09:00 AM</option>
                <option value="10:00 AM">10:00 AM</option>
                <option value="11:00 AM">11:00 AM</option>
                <option value="12:00 PM">12:00 PM</option>
                <option value="01:00 PM">01:00 PM</option>
                <option value="02:00 PM">02:00 PM</option>
                <option value="03:00 PM">03:00 PM</option>
                <option value="04:00 PM">04:00 PM</option>
                <option value="05:00 PM">05:00 PM</option>
              </select>

              <button type="submit" disabled={cargando} style={{
                width: '100%', padding: '14px', backgroundColor: cargando ? '#9e9e9e' : '#2e7d32',
                color: 'white', border: 'none', borderRadius: '6px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer'
              }}>
                {cargando ? 'Guardando cita...' : 'Confirmar Cita'}
              </button>
            </form>
          </>
        ) : (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <h2 style={{ color: '#2e7d32' }}>¡Cita Registrada!</h2>
            <p>Tus datos se guardaron correctamente. Haz clic abajo para enviar tu confirmación por WhatsApp:</p>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" style={{
              display: 'inline-block', marginTop: '15px', backgroundColor: '#25D366',
              color: 'white', textDecoration: 'none', padding: '12px 24px', borderRadius: '6px', fontWeight: 'bold'
            }}>
              Enviar confirmación a WhatsApp
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
