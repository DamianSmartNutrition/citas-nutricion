export const metadata = {
  title: 'Agendar Cita - Nutrición',
  description: 'Sistema de reservas para consulta nutricional',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body style={{ margin: 0, fontFamily: 'system-ui, -apple-system, sans-serif', backgroundColor: '#f4f7f6', color: '#333' }}>
        {children}
      </body>
    </html>
  );
}