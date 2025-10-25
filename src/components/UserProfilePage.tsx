import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { MapPin, Mail, Phone, Linkedin, Github, Globe, Download, Edit, Briefcase, GraduationCap, Award } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface UserProfilePageProps {
  onNavigate: (page: string) => void;
}

export function UserProfilePage({ onNavigate }: UserProfilePageProps) {
  const skills = [
    "React", "TypeScript", "Node.js", "JavaScript", "CSS", "HTML",
    "Git", "MongoDB", "PostgreSQL", "Express", "REST APIs", "GraphQL"
  ];

  const experience = [
    {
      title: "Desarrollador Full Stack Senior",
      company: "TechCorp Solutions",
      period: "2021 - Presente",
      description: "Desarrollo de aplicaciones web escalables con React y Node.js. Liderazgo de equipo y mentoría a desarrolladores junior."
    },
    {
      title: "Desarrollador Frontend",
      company: "Digital Agency",
      period: "2019 - 2021",
      description: "Creación de interfaces de usuario responsivas y accesibles. Colaboración con diseñadores UX/UI."
    },
    {
      title: "Desarrollador Web Junior",
      company: "StartUp Tech",
      period: "2017 - 2019",
      description: "Desarrollo de sitios web y aplicaciones utilizando tecnologías modernas. Aprendizaje continuo y crecimiento profesional."
    }
  ];

  const education = [
    {
      degree: "Ingeniería en Informática",
      institution: "Universidad Politécnica de Madrid",
      period: "2013 - 2017",
      description: "Especialización en desarrollo de software y bases de datos."
    },
    {
      degree: "Bootcamp Full Stack Developer",
      institution: "Coding Academy",
      period: "2017",
      description: "Programa intensivo de 12 semanas en desarrollo web moderno."
    }
  ];

  const certifications = [
    "AWS Certified Developer",
    "MongoDB Certified Developer",
    "Scrum Master Certified"
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header del perfil */}
      <Card className="mb-6">
        <CardContent className="p-8">
          <div className="flex flex-col md:flex-row gap-6">
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1581065178047-8ee15951ede6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMGJ1c2luZXNzfGVufDF8fHx8MTc2MTA1MjMxNnww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Profile"
              className="w-32 h-32 rounded-full object-cover flex-shrink-0"
            />
            <div className="flex-1">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h1 className="text-3xl text-gray-900 mb-1">Ana García Martínez</h1>
                  <p className="text-xl text-gray-600 mb-2">Desarrolladora Full Stack Senior</p>
                  <div className="flex flex-wrap gap-2 text-gray-600">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">Madrid, España</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Mail className="w-4 h-4" />
                      <span className="text-sm">ana.garcia@email.com</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Phone className="w-4 h-4" />
                      <span className="text-sm">+34 600 123 456</span>
                    </div>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  <Edit className="w-4 h-4 mr-2" />
                  Editar perfil
                </Button>
              </div>

              <p className="text-gray-700 mb-4 leading-relaxed">
                Desarrolladora full stack apasionada por crear soluciones tecnológicas innovadoras. 
                Con más de 7 años de experiencia en desarrollo web, especializada en React, Node.js y 
                arquitecturas escalables. Me encanta resolver problemas complejos y aprender nuevas tecnologías.
              </p>

              <div className="flex gap-3">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Download className="w-4 h-4 mr-2" />
                  Descargar CV
                </Button>
                <Button variant="outline">
                  <Linkedin className="w-4 h-4 mr-2" />
                  LinkedIn
                </Button>
                <Button variant="outline">
                  <Github className="w-4 h-4 mr-2" />
                  GitHub
                </Button>
                <Button variant="outline">
                  <Globe className="w-4 h-4 mr-2" />
                  Portfolio
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Columna principal */}
        <div className="lg:col-span-2 space-y-6">
          {/* Experiencia laboral */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl text-gray-900 flex items-center gap-2">
                  <Briefcase className="w-6 h-6 text-blue-600" />
                  Experiencia laboral
                </h2>
                <Button variant="ghost" size="sm">
                  <Edit className="w-4 h-4" />
                </Button>
              </div>
              <div className="space-y-6">
                {experience.map((exp, index) => (
                  <div key={index}>
                    {index > 0 && <Separator className="mb-6" />}
                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                        <Briefcase className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl text-gray-900 mb-1">{exp.title}</h3>
                        <p className="text-gray-600 mb-1">{exp.company}</p>
                        <p className="text-sm text-gray-500 mb-2">{exp.period}</p>
                        <p className="text-gray-700">{exp.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Educación */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl text-gray-900 flex items-center gap-2">
                  <GraduationCap className="w-6 h-6 text-blue-600" />
                  Educación
                </h2>
                <Button variant="ghost" size="sm">
                  <Edit className="w-4 h-4" />
                </Button>
              </div>
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <div key={index}>
                    {index > 0 && <Separator className="mb-6" />}
                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center flex-shrink-0">
                        <GraduationCap className="w-6 h-6 text-purple-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl text-gray-900 mb-1">{edu.degree}</h3>
                        <p className="text-gray-600 mb-1">{edu.institution}</p>
                        <p className="text-sm text-gray-500 mb-2">{edu.period}</p>
                        <p className="text-gray-700">{edu.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Habilidades */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl text-gray-900">Habilidades</h2>
                <Button variant="ghost" size="sm">
                  <Edit className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <Badge 
                    key={index}
                    className="bg-blue-100 text-blue-700 hover:bg-blue-200"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Certificaciones */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl text-gray-900 flex items-center gap-2">
                  <Award className="w-5 h-5 text-blue-600" />
                  Certificaciones
                </h2>
                <Button variant="ghost" size="sm">
                  <Edit className="w-4 h-4" />
                </Button>
              </div>
              <ul className="space-y-3">
                {certifications.map((cert, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-700">
                    <Award className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Idiomas */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl text-gray-900">Idiomas</h2>
                <Button variant="ghost" size="sm">
                  <Edit className="w-4 h-4" />
                </Button>
              </div>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-gray-900">Español</span>
                    <span className="text-sm text-gray-500">Nativo</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-600 w-full"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-gray-900">Inglés</span>
                    <span className="text-sm text-gray-500">Avanzado (C1)</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-600 w-11/12"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-gray-900">Francés</span>
                    <span className="text-sm text-gray-500">Intermedio (B1)</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-600 w-2/3"></div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Disponibilidad */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-xl text-gray-900 mb-4">Disponibilidad</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Estado:</span>
                  <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                    Disponible
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Modalidad:</span>
                  <span className="text-gray-900">Remoto / Híbrido</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Incorporación:</span>
                  <span className="text-gray-900">Inmediata</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
