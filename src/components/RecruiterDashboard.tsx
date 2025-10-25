import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Plus, Briefcase, Users, Eye, TrendingUp, MapPin, DollarSign, Edit, Trash2, CheckCircle2 } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface RecruiterDashboardProps {
  onNavigate: (page: string) => void;
}

export function RecruiterDashboard({ onNavigate }: RecruiterDashboardProps) {
  const stats = [
    { label: "Vacantes activas", value: "12", icon: Briefcase, color: "bg-blue-100 text-blue-600" },
    { label: "Total postulaciones", value: "324", icon: Users, color: "bg-green-100 text-green-600" },
    { label: "Vistas totales", value: "1,542", icon: Eye, color: "bg-purple-100 text-purple-600" },
    { label: "Tasa de conversión", value: "21%", icon: TrendingUp, color: "bg-orange-100 text-orange-600" },
  ];

  const activeJobs = [
    {
      id: 1,
      title: "Desarrollador Full Stack Senior",
      location: "Madrid, España",
      type: "Remoto",
      salary: "45.000€ - 65.000€",
      applications: 45,
      views: 234,
      status: "Activa",
      posted: "Hace 5 días"
    },
    {
      id: 2,
      title: "Diseñador UX/UI",
      location: "Barcelona, España",
      type: "Híbrido",
      salary: "35.000€ - 50.000€",
      applications: 32,
      views: 189,
      status: "Activa",
      posted: "Hace 8 días"
    },
    {
      id: 3,
      title: "Product Manager",
      location: "Valencia, España",
      type: "Presencial",
      salary: "50.000€ - 70.000€",
      applications: 28,
      views: 156,
      status: "Activa",
      posted: "Hace 12 días"
    },
  ];

  const applicants = [
    {
      id: 1,
      name: "Ana García Martínez",
      position: "Full Stack Developer",
      photo: "https://images.unsplash.com/photo-1581065178047-8ee15951ede6?w=80&h=80&fit=crop",
      location: "Madrid",
      experience: "7 años",
      salary: "55.000€",
      match: 95,
      appliedFor: "Desarrollador Full Stack Senior",
      status: "En revisión"
    },
    {
      id: 2,
      name: "Carlos Ruiz López",
      position: "Senior Developer",
      photo: "https://images.unsplash.com/photo-1581065178047-8ee15951ede6?w=80&h=80&fit=crop",
      location: "Barcelona",
      experience: "5 años",
      salary: "50.000€",
      match: 88,
      appliedFor: "Desarrollador Full Stack Senior",
      status: "Entrevista programada"
    },
    {
      id: 3,
      name: "María Fernández Soto",
      position: "UX/UI Designer",
      photo: "https://images.unsplash.com/photo-1581065178047-8ee15951ede6?w=80&h=80&fit=crop",
      location: "Madrid",
      experience: "4 años",
      salary: "42.000€",
      match: 92,
      appliedFor: "Diseñador UX/UI",
      status: "En revisión"
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl text-gray-900 mb-2">Panel de Reclutador</h1>
          <p className="text-gray-600">Gestiona tus vacantes y postulaciones</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-5 h-5 mr-2" />
          Publicar nueva oferta
        </Button>
      </div>

      {/* Métricas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-3xl text-gray-900">{stat.value}</p>
                </div>
                <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tabs principales */}
      <Tabs defaultValue="vacancies" className="space-y-6">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="vacancies">Mis vacantes</TabsTrigger>
          <TabsTrigger value="applicants">Postulantes</TabsTrigger>
        </TabsList>

        {/* Vacantes activas */}
        <TabsContent value="vacancies" className="space-y-4">
          {activeJobs.map((job) => (
            <Card key={job.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-xl text-gray-900">{job.title}</h3>
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                        {job.status}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>{job.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Briefcase className="w-4 h-4" />
                        <span>{job.type}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="w-4 h-4" />
                        <span>{job.salary}</span>
                      </div>
                    </div>

                    <div className="flex gap-6 text-sm">
                      <div>
                        <span className="text-gray-600">Postulaciones: </span>
                        <span className="text-blue-600">{job.applications}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Vistas: </span>
                        <span className="text-gray-900">{job.views}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Publicado: </span>
                        <span className="text-gray-900">{job.posted}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Eye className="w-4 h-4 mr-2" />
                    Ver postulantes ({job.applications})
                  </Button>
                  <Button variant="outline" size="sm">
                    <Edit className="w-4 h-4 mr-2" />
                    Editar
                  </Button>
                  <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                    <Trash2 className="w-4 h-4 mr-2" />
                    Eliminar
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* Postulantes */}
        <TabsContent value="applicants" className="space-y-4">
          {applicants.map((applicant) => (
            <Card key={applicant.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex gap-4">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src={applicant.photo} alt={applicant.name} />
                    <AvatarFallback>{applicant.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>

                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-xl text-gray-900 mb-1">{applicant.name}</h3>
                        <p className="text-gray-600">{applicant.position}</p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 mb-1">
                          <span className="text-sm text-gray-600">Match:</span>
                          <span className="text-lg text-green-600">{applicant.match}%</span>
                        </div>
                        <Badge 
                          className={
                            applicant.status === "Entrevista programada" 
                              ? "bg-blue-100 text-blue-700 hover:bg-blue-100"
                              : "bg-yellow-100 text-yellow-700 hover:bg-yellow-100"
                          }
                        >
                          {applicant.status}
                        </Badge>
                      </div>
                    </div>

                    <p className="text-sm text-gray-600 mb-3">
                      Aplicó para: <span className="text-blue-600">{applicant.appliedFor}</span>
                    </p>

                    <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>{applicant.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Briefcase className="w-4 h-4" />
                        <span>{applicant.experience} de experiencia</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="w-4 h-4" />
                        <span>Salario esperado: {applicant.salary}</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button 
                        className="bg-blue-600 hover:bg-blue-700" 
                        size="sm"
                        onClick={() => onNavigate('profile')}
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        Ver perfil completo
                      </Button>
                      <Button variant="outline" size="sm">
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        Aceptar
                      </Button>
                      <Button variant="outline" size="sm">
                        Contactar
                      </Button>
                      <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                        Rechazar
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>

      {/* Tips rápidos */}
      <Card className="mt-8 bg-blue-50 border-blue-200">
        <CardContent className="p-6">
          <h3 className="text-xl text-gray-900 mb-4">💡 Consejos para mejorar tus ofertas</h3>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <span>Incluye un rango salarial claro para atraer más candidatos cualificados</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <span>Describe los beneficios y la cultura de tu empresa</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <span>Responde a las postulaciones en menos de 48 horas para mejorar tu reputación</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
