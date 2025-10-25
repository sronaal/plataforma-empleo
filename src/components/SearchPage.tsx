import { useState } from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Checkbox } from "./ui/checkbox";
import { Slider } from "./ui/slider";
import { MapPin, Briefcase, DollarSign, Clock, Building2, Laptop } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface SearchPageProps {
  onNavigate: (page: string) => void;
}

export function SearchPage({ onNavigate }: SearchPageProps) {
  const [salaryRange, setSalaryRange] = useState([20000, 80000]);

  const jobs = [
    {
      id: 1,
      title: "Desarrollador Full Stack Senior",
      company: "TechCorp Solutions",
      location: "Madrid, España",
      type: "Remoto",
      contract: "Tiempo completo",
      salary: "45.000€ - 65.000€",
      posted: "Hace 2 días",
      logo: "https://images.unsplash.com/photo-1712159018726-4564d92f3ec2?w=80&h=80&fit=crop",
      description: "Buscamos un desarrollador full stack con experiencia en React y Node.js..."
    },
    {
      id: 2,
      title: "Diseñador UX/UI",
      company: "Creative Studio",
      location: "Barcelona, España",
      type: "Híbrido",
      contract: "Tiempo completo",
      salary: "35.000€ - 50.000€",
      posted: "Hace 1 día",
      logo: "https://images.unsplash.com/photo-1712159018726-4564d92f3ec2?w=80&h=80&fit=crop",
      description: "Únete a nuestro equipo creativo para diseñar experiencias digitales..."
    },
    {
      id: 3,
      title: "Marketing Manager",
      company: "Digital Growth",
      location: "Valencia, España",
      type: "Presencial",
      contract: "Tiempo completo",
      salary: "40.000€ - 55.000€",
      posted: "Hace 3 días",
      logo: "https://images.unsplash.com/photo-1712159018726-4564d92f3ec2?w=80&h=80&fit=crop",
      description: "Lidera estrategias de marketing digital para empresas innovadoras..."
    },
    {
      id: 4,
      title: "Frontend Developer React",
      company: "StartUp Innovate",
      location: "Madrid, España",
      type: "Remoto",
      contract: "Tiempo completo",
      salary: "38.000€ - 52.000€",
      posted: "Hace 5 días",
      logo: "https://images.unsplash.com/photo-1712159018726-4564d92f3ec2?w=80&h=80&fit=crop",
      description: "Desarrollo de interfaces modernas con React y TypeScript..."
    },
    {
      id: 5,
      title: "Product Manager",
      company: "Tech Innovations",
      location: "Sevilla, España",
      type: "Híbrido",
      contract: "Tiempo completo",
      salary: "50.000€ - 70.000€",
      posted: "Hace 1 semana",
      logo: "https://images.unsplash.com/photo-1712159018726-4564d92f3ec2?w=80&h=80&fit=crop",
      description: "Gestiona el ciclo de vida de productos digitales exitosos..."
    },
    {
      id: 6,
      title: "Data Analyst",
      company: "Analytics Pro",
      location: "Barcelona, España",
      type: "Presencial",
      contract: "Tiempo completo",
      salary: "32.000€ - 45.000€",
      posted: "Hace 4 días",
      logo: "https://images.unsplash.com/photo-1712159018726-4564d92f3ec2?w=80&h=80&fit=crop",
      description: "Análisis de datos y generación de insights estratégicos..."
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl text-gray-900 mb-2">Resultados de búsqueda</h1>
        <p className="text-gray-600">Encontramos {jobs.length} empleos que coinciden con tu búsqueda</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Filtros laterales */}
        <aside className="lg:col-span-1">
          <Card className="sticky top-24">
            <CardContent className="p-6">
              <h2 className="text-xl mb-4 text-gray-900">Filtros</h2>

              {/* Modalidad */}
              <div className="mb-6">
                <h3 className="mb-3 text-gray-900">Modalidad</h3>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="remote" />
                    <label htmlFor="remote" className="text-sm cursor-pointer">
                      Remoto
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="hybrid" />
                    <label htmlFor="hybrid" className="text-sm cursor-pointer">
                      Híbrido
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="onsite" />
                    <label htmlFor="onsite" className="text-sm cursor-pointer">
                      Presencial
                    </label>
                  </div>
                </div>
              </div>

              {/* Tipo de contrato */}
              <div className="mb-6">
                <h3 className="mb-3 text-gray-900">Tipo de contrato</h3>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="fulltime" defaultChecked />
                    <label htmlFor="fulltime" className="text-sm cursor-pointer">
                      Tiempo completo
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="parttime" />
                    <label htmlFor="parttime" className="text-sm cursor-pointer">
                      Medio tiempo
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="freelance" />
                    <label htmlFor="freelance" className="text-sm cursor-pointer">
                      Freelance
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="internship" />
                    <label htmlFor="internship" className="text-sm cursor-pointer">
                      Prácticas
                    </label>
                  </div>
                </div>
              </div>

              {/* Rango salarial */}
              <div className="mb-6">
                <h3 className="mb-3 text-gray-900">Rango salarial anual</h3>
                <Slider 
                  value={salaryRange}
                  onValueChange={setSalaryRange}
                  min={20000}
                  max={100000}
                  step={5000}
                  className="mb-2"
                />
                <div className="flex justify-between text-sm text-gray-600">
                  <span>{salaryRange[0].toLocaleString()}€</span>
                  <span>{salaryRange[1].toLocaleString()}€</span>
                </div>
              </div>

              {/* Experiencia */}
              <div className="mb-6">
                <h3 className="mb-3 text-gray-900">Experiencia</h3>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="entry" />
                    <label htmlFor="entry" className="text-sm cursor-pointer">
                      Sin experiencia
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="junior" />
                    <label htmlFor="junior" className="text-sm cursor-pointer">
                      Junior (1-2 años)
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="mid" />
                    <label htmlFor="mid" className="text-sm cursor-pointer">
                      Mid (3-5 años)
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="senior" />
                    <label htmlFor="senior" className="text-sm cursor-pointer">
                      Senior (5+ años)
                    </label>
                  </div>
                </div>
              </div>

              <Button className="w-full bg-blue-600 hover:bg-blue-700">
                Aplicar filtros
              </Button>
            </CardContent>
          </Card>
        </aside>

        {/* Lista de empleos */}
        <div className="lg:col-span-3 space-y-4">
          {jobs.map((job) => (
            <Card 
              key={job.id} 
              className="hover:shadow-lg transition-shadow cursor-pointer group"
              onClick={() => onNavigate('job-detail')}
            >
              <CardContent className="p-6">
                <div className="flex gap-4">
                  <ImageWithFallback 
                    src={job.logo}
                    alt={job.company}
                    className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-xl text-gray-900 group-hover:text-blue-600 transition-colors mb-1">
                          {job.title}
                        </h3>
                        <p className="text-gray-600 flex items-center gap-2">
                          <Building2 className="w-4 h-4" />
                          {job.company}
                        </p>
                      </div>
                      <Badge 
                        className="bg-blue-100 text-blue-700 hover:bg-blue-100"
                      >
                        {job.type}
                      </Badge>
                    </div>

                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {job.description}
                    </p>

                    <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>{job.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Briefcase className="w-4 h-4" />
                        <span>{job.contract}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="w-4 h-4" />
                        <span>{job.salary}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{job.posted}</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button className="bg-blue-600 hover:bg-blue-700">
                        Ver detalles
                      </Button>
                      <Button variant="outline">
                        Guardar
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
