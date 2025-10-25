import { Briefcase, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-blue-600 rounded-lg p-2">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl text-white">EmpleosPro</span>
            </div>
            <p className="text-sm">
              Tu plataforma confiable para encontrar el empleo ideal y conectar con el mejor talento.
            </p>
          </div>

          <div>
            <h3 className="text-white mb-4">Para candidatos</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Buscar empleos</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Crear perfil</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Subir CV</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Consejos de carrera</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white mb-4">Para empresas</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Publicar oferta</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Buscar talento</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Planes y precios</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Recursos</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white mb-4">Síguenos</h3>
            <div className="flex gap-3">
              <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-blue-600 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-blue-600 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-blue-600 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-blue-600 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
            <div className="mt-4 text-sm">
              <p>contacto@empleospro.com</p>
              <p>+34 900 123 456</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; 2025 EmpleosPro. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
