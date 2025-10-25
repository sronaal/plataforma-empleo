import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Search, MapPin, Briefcase, Code, Palette, TrendingUp, Users, DollarSign, Laptop, Building2 } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface HomePageProps {
  onNavigate: (page: string) => void;
  onSearch?: (query: string) => void;
}

export function HomePage({ onNavigate, onSearch }: HomePageProps) {
  const categories = [
    { name: "Tecnología", icon: Code, count: 1254, color: "bg-blue-100 text-blue-600" },
    { name: "Diseño", icon: Palette, count: 432, color: "bg-purple-100 text-purple-600" },
    { name: "Marketing", icon: TrendingUp, count: 678, color: "bg-green-100 text-green-600" },
    { name: "Recursos Humanos", icon: Users, count: 234, color: "bg-orange-100 text-orange-600" },
    { name: "Finanzas", icon: DollarSign, count: 521, color: "bg-yellow-100 text-yellow-600" },
    { name: "Administración", icon: Briefcase, count: 845, color: "bg-red-100 text-red-600" },
  ];

  const featuredJobs = [
    {
      id: 1,
      title: "Desarrollador Full Stack Senior",
      company: "TechCorp Solutions",
      location: "Madrid, España",
      type: "Remoto",
      salary: "45.000€ - 65.000€",
      logo: "https://images.unsplash.com/photo-1712159018726-4564d92f3ec2?w=100&h=100&fit=crop",
      featured: true
    },
    {
      id: 2,
      title: "Diseñador UX/UI",
      company: "Creative Studio",
      location: "Barcelona, España",
      type: "Híbrido",
      salary: "35.000€ - 50.000€",
      logo: "https://images.unsplash.com/photo-1712159018726-4564d92f3ec2?w=100&h=100&fit=crop",
      featured: true
    },
    {
      id: 3,
      title: "Marketing Manager",
      company: "Digital Growth",
      location: "Valencia, España",
      type: "Presencial",
      salary: "40.000€ - 55.000€",
      logo: "https://images.unsplash.com/photo-1712159018726-4564d92f3ec2?w=100&h=100&fit=crop",
      featured: true
    },
  ];

  const topCompanies = [
    { name: "Google", jobs: 45 },
    { name: "Microsoft", jobs: 38 },
    { name: "Amazon", jobs: 52 },
    { name: "Meta", jobs: 29 },
    { name: "Apple", jobs: 34 },
    { name: "Netflix", jobs: 21 },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 to-blue-800 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <ImageWithFallback 
            src="https://images.unsplash.com/photo-1759844197486-5b3612c7d534?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjB0ZWFtd29yayUyMGNvbGxhYm9yYXRpb258ZW58MXx8fHwxNzYxMDk3MjI0fDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Hero background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl mb-6">
              Encuentra tu próximo empleo ideal
            </h1>
            <p className="text-xl mb-8 text-blue-100">
              Miles de oportunidades laborales te esperan. Conecta con las mejores empresas y da el siguiente paso en tu carrera profesional.
            </p>

            {/* Buscador principal */}
            <Card className="bg-white p-2">
              <CardContent className="p-0">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                  <div className="flex items-center gap-2 px-3 py-2 border-r">
                    <Search className="w-5 h-5 text-gray-400" />
                    <Input 
                      placeholder="Cargo o palabra clave"
                      className="border-0 focus-visible:ring-0 p-0"
                    />
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2 border-r">
                    <MapPin className="w-5 h-5 text-gray-400" />
                    <Input 
                      placeholder="Ubicación"
                      className="border-0 focus-visible:ring-0 p-0"
                    />
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2">
                    <Laptop className="w-5 h-5 text-gray-400" />
                    <select className="flex-1 bg-transparent border-0 outline-none text-gray-700">
                      <option>Tipo de trabajo</option>
                      <option>Remoto</option>
                      <option>Presencial</option>
                      <option>Híbrido</option>
                    </select>
                  </div>
                </div>
                <Button 
                  className="w-full bg-blue-600 hover:bg-blue-700 mt-2"
                  onClick={() => onNavigate('search')}
                >
                  <Search className="w-5 h-5 mr-2" />
                  Buscar empleos
                </Button>
              </CardContent>
            </Card>

            <div className="mt-6 flex flex-wrap justify-center gap-2 text-sm">
              <span className="text-blue-100">Búsquedas populares:</span>
              <Badge variant="secondary" className="bg-white/20 hover:bg-white/30 cursor-pointer">Desarrollador</Badge>
              <Badge variant="secondary" className="bg-white/20 hover:bg-white/30 cursor-pointer">Diseñador</Badge>
              <Badge variant="secondary" className="bg-white/20 hover:bg-white/30 cursor-pointer">Marketing</Badge>
              <Badge variant="secondary" className="bg-white/20 hover:bg-white/30 cursor-pointer">Remoto</Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Categorías destacadas */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl text-center mb-10 text-gray-900">
          Explora por categoría
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category) => (
            <Card 
              key={category.name}
              className="hover:shadow-lg transition-shadow cursor-pointer group"
              onClick={() => onNavigate('search')}
            >
              <CardContent className="p-6 text-center">
                <div className={`${category.color} w-14 h-14 rounded-lg flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                  <category.icon className="w-7 h-7" />
                </div>
                <h3 className="mb-1 text-gray-900">{category.name}</h3>
                <p className="text-sm text-gray-500">{category.count} empleos</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Ofertas destacadas */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-3xl text-gray-900">
              Ofertas destacadas
            </h2>
            <Button variant="outline" onClick={() => onNavigate('search')}>
              Ver todas
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredJobs.map((job) => (
              <Card 
                key={job.id} 
                className="hover:shadow-xl transition-shadow cursor-pointer group"
                onClick={() => onNavigate('job-detail')}
              >
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <ImageWithFallback 
                      src={job.logo}
                      alt={job.company}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    {job.featured && (
                      <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">
                        Destacado
                      </Badge>
                    )}
                  </div>
                  <h3 className="text-xl mb-2 text-gray-900 group-hover:text-blue-600 transition-colors">
                    {job.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{job.company}</p>
                  <div className="space-y-2 text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Laptop className="w-4 h-4" />
                      <span>{job.type}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4" />
                      <span>{job.salary}</span>
                    </div>
                  </div>
                  <Button className="w-full mt-4 bg-blue-600 hover:bg-blue-700">
                    Ver detalles
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Empresas destacadas */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl text-center mb-10 text-gray-900">
          Empresas que confían en nosotros
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {topCompanies.map((company) => (
            <Card 
              key={company.name}
              className="hover:shadow-lg transition-shadow cursor-pointer"
            >
              <CardContent className="p-6 text-center">
                <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Building2 className="w-8 h-8 text-gray-600" />
                </div>
                <h3 className="mb-1 text-gray-900">{company.name}</h3>
                <p className="text-sm text-gray-500">{company.jobs} empleos</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Call to action */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl mb-4">
            ¿Listo para dar el siguiente paso?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Crea tu perfil gratis y comienza a recibir ofertas personalizadas
          </p>
          <div className="flex justify-center gap-4">
            <Button 
              size="lg" 
              className="bg-white text-blue-600 hover:bg-gray-100"
              onClick={() => onNavigate('profile')}
            >
              Crear perfil
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-blue-700"
              onClick={() => onNavigate('search')}
            >
              Explorar empleos
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
