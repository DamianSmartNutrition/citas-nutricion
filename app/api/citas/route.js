import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

// Guardar una nueva cita (Público)
export async function POST(request) {
  try {
    const body = await request.json();
    const { nombre, telefono, correo, servicio, fecha, hora } = body;

    const { error } = await supabase
      .from('citas')
      .insert([{ nombre, telefono, correo, servicio, fecha, hora }]);

    if (error) throw error;

    const miWhatsapp = process.env.WHATSAPP_NUMBER;
    const mensaje = `¡Hola! Acabo de agendar una consulta de nutrición:%0A%0A` +
                    `*Nombre:* ${nombre}%0A` +
                    `*Servicio:* ${servicio}%0A` +
                    `*Fecha:* ${fecha}%0A` +
                    `*Hora:* ${hora}%0A` +
                    `*Teléfono:* ${telefono}`;

    return NextResponse.json({
      exito: true,
      whatsappUrl: `https://wa.me/${miWhatsapp}?text=${mensaje}`
    });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

// Consultar citas (Protegido por contraseña)
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const clave = searchParams.get('clave');

  if (clave !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ autorizado: false }, { status: 401 });
  }

  const { data, error } = await supabase
    .from('citas')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ autorizado: true, citas: data });
}