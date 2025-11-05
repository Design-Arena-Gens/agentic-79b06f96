"use client";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white mt-20">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-serif text-2xl font-bold mb-4">Promechi</h3>
            <p className="text-slate-400 leading-relaxed">
              Líder en distribución de equipamiento médico de alta especialidad.
              Comprometidos con la excelencia en el cuidado de la salud.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Contacto</h4>
            <ul className="space-y-2 text-slate-400">
              <li>Email: info@promechi.com</li>
              <li>Teléfono: +52 55 1234 5678</li>
              <li>Horario: Lun - Vie, 9:00 - 18:00</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Categorías</h4>
            <ul className="space-y-2 text-slate-400">
              <li>Traqueostomía</li>
              <li>Instrumental Quirúrgico</li>
              <li>Equipos de Diagnóstico</li>
              <li>Electromedicina</li>
              <li>Mobiliario</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-8 text-center text-slate-400">
          <p>&copy; 2025 Promechi. Todos los derechos reservados.</p>
          <p className="mt-2 text-sm">
            Catálogo profesional de productos médicos
          </p>
        </div>
      </div>
    </footer>
  );
}
