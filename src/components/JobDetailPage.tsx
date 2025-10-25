import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { MapPin, Briefcase, DollarSign, Clock, Building2, Laptop, Users, Globe, CheckCircle2 } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface JobDetailPageProps {
  onNavigate: (page: string) => void;
}

export function JobDetailPage({ onNavigate }: JobDetailPageProps) {
  const relatedJobs = [
    {
      id: 1,
      title: "Frontend Developer React",
      company: "StartUp Innovate",
      salary: "38.000€ - 52.000€",
      type: "Remoto"
    },
    {
      id: 2,
      title: "Backend Developer Node.js",
      company: "CodeFactory",
      salary: "42.000€ - 58.000€",
      type: "Híbrido"
    },
    {
      id: 3,
      title: "Full Stack Developer",
      company: "WebSolutions",
      salary: "40.000€ - 60.000€",
      type: "Remoto"
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Contenido principal */}
        <div className="lg:col-span-2">
          <Card>
            <CardContent className="p-8">
              {/* Header del empleo */}
              <div className="flex gap-4 mb-6">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1712159018726-4564d92f3ec2?w=100&h=100&fit=crop"
                  alt="TechCorp Solutions"
                  className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                />
                <div className="flex-1">
                  <h1 className="text-3xl text-gray-900 mb-2">
                    Desarrollador Full Stack Senior
                  </h1>
                  <p className="text-xl text-gray-600 mb-3">TechCorp Solutions</p>
                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                      Remoto
                    </Badge>
                    <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                      Tiempo completo
                    </Badge>
                    <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100">
                      Senior
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Información rápida */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="text-xs text-gray-500">Ubicación</p>
                    <p className="text-sm">Madrid, España</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <DollarSign className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="text-xs text-gray-500">Salario</p>
                    <p className="text-sm">45K - 65K €</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Briefcase className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="text-xs text-gray-500">Experiencia</p>
                    <p className="text-sm">5+ años</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Clock className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="text-xs text-gray-500">Publicado</p>
                    <p className="text-sm">Hace 2 días</p>
                  </div>
                </div>
              </div>

              <Separator className="mb-6" />

              {/* Descripción del puesto */}
              <section className="mb-6">
                <h2 className="text-2xl text-gray-900 mb-4">Descripción del puesto</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Estamos buscando un Desarrollador Full Stack Senior altamente motivado para unirse a nuestro equipo de desarrollo. 
                  Serás responsable de diseñar, desarrollar y mantener aplicaciones web escalables utilizando tecnologías modernas 
                  como React, Node.js, y bases de datos SQL/NoSQL.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Trabajarás en proyectos innovadores que impactan a miles de usuarios, colaborando con equipos multidisciplinarios 
                  en un ambiente ágil y dinámico. Valoramos la creatividad, el aprendizaje continuo y el trabajo en equipo.
                </p>
              </section>

              {/* Responsabilidades */}
              <section className="mb-6">
                <h2 className="text-2xl text-gray-900 mb-4">Responsabilidades</h2>
                <ul className="space-y-2">
                  {[
                    "Desarrollar y mantener aplicaciones web utilizando React, TypeScript y Node.js",
                    "Diseñar arquitecturas escalables y eficientes",
                    "Colaborar con diseñadores UX/UI para implementar interfaces atractivas",
                    "Escribir código limpio, testeable y bien documentado",
                    "Participar en revisiones de código y mentoría de desarrolladores junior",
                    "Optimizar el rendimiento de aplicaciones existentes",
                    "Implementar mejores prácticas de seguridad y accesibilidad"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Requisitos */}
              <section className="mb-6">
                <h2 className="text-2xl text-gray-900 mb-4">Requisitos</h2>
                <ul className="space-y-2">
                  {[
                    "5+ años de experiencia en desarrollo full stack",
                    "Dominio de React, TypeScript, Node.js y Express",
                    "Experiencia con bases de datos SQL (PostgreSQL, MySQL) y NoSQL (MongoDB)",
                    "Conocimiento de patrones de diseño y arquitectura de software",
                    "Experiencia con Git, CI/CD y metodologías ágiles",
                    "Inglés nivel intermedio-avanzado (B2 o superior)",
                    "Excelentes habilidades de comunicación y trabajo en equipo"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Beneficios */}
              <section className="mb-6">
                <h2 className="text-2xl text-gray-900 mb-4">Beneficios</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {[
                    "Salario competitivo",
                    "Trabajo 100% remoto",
                    "Horario flexible",
                    "Seguro médico privado",
                    "Presupuesto para formación",
                    "Equipamiento completo",
                    "Vacaciones adicionales",
                    "Ambiente colaborativo"
                  ].map((benefit, index) => (
                    <div key={index} className="flex items-center gap-2 text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Botón de postulación */}
              <div className="flex gap-3">
                <Button className="flex-1 bg-blue-600 hover:bg-blue-700" size="lg">
                  Postularme ahora
                </Button>
                <Button variant="outline" size="lg">
                  Guardar
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          {/* Información de la empresa */}
          <Card className="mb-6 sticky top-24">
            <CardContent className="p-6">
              <h3 className="text-xl text-gray-900 mb-4">Sobre la empresa</h3>
              
              <div className="mb-4">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1712159018726-4564d92f3ec2?w=200&h=120&fit=crop"
                  alt="TechCorp office"
                  className="w-full h-32 rounded-lg object-cover mb-3"
                />
                <h4 className="text-lg text-gray-900 mb-2">TechCorp Solutions</h4>
                <p className="text-sm text-gray-600 mb-4">
                  Empresa líder en desarrollo de soluciones tecnológicas innovadoras. 
                  Trabajamos con clientes globales para transformar ideas en productos digitales exitosos.
                </p>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <Building2 className="w-4 h-4" />
                  <span>Tecnología e IT</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Users className="w-4 h-4" />
                  <span>200-500 empleados</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Globe className="w-4 h-4" />
                  <span>www.techcorp.com</span>
                </div>
              </div>

              <Separator className="my-4" />

              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => onNavigate('recruiter')}
              >
                Ver todos los empleos
              </Button>
            </CardContent>
          </Card>

          {/* Empleos relacionados */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-xl text-gray-900 mb-4">Empleos relacionados</h3>
              <div className="space-y-4">
                {relatedJobs.map((job) => (
                  <div 
                    key={job.id} 
                    className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                    onClick={() => window.scrollTo(0, 0)}
                  >
                    <h4 className="text-gray-900 mb-1">{job.title}</h4>
                    <p className="text-sm text-gray-600 mb-2">{job.company}</p>
                    <div className="flex justify-between items-center text-xs text-gray-500">
                      <span>{job.salary}</span>
                      <Badge variant="secondary" className="text-xs">
                        {job.type}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
