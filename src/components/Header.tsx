import { Button } from "./ui/button";
import { Search, Briefcase } from "lucide-react";

interface HeaderProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

export function Header({ onNavigate, currentPage }: HeaderProps) {
  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
          <div className="bg-blue-600 rounded-lg p-2">
            <Briefcase className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl text-blue-600">EmpleosPro</span>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          <button 
            onClick={() => onNavigate('home')}
            className={`transition-colors ${currentPage === 'home' ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'}`}
          >
            Inicio
          </button>
          <button 
            onClick={() => onNavigate('search')}
            className={`transition-colors ${currentPage === 'search' ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'}`}
          >
            Buscar empleos
          </button>
          <button 
            onClick={() => onNavigate('recruiter')}
            className={`transition-colors ${currentPage === 'recruiter' ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'}`}
          >
            Para empresas
          </button>
        </nav>

        <div className="flex items-center gap-3">
          <Button variant="ghost" onClick={() => onNavigate('login')}>
            Iniciar sesión
          </Button>
          <Button 
            className="bg-blue-600 hover:bg-blue-700"
            onClick={() => onNavigate('register')}
          >
            Registrar cuenta
          </Button>
        </div>
      </div>
    </header>
  );
}
