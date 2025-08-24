import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { MapPin, Clock, CheckCircle, ArrowRight, ArrowLeft, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

const PersonalizedRoadmap = () => {
  const roadmapSteps = [
    {
      id: 1,
      title: "Evaluación Inicial",
      status: "completed",
      duration: "Completado",
      description: "Análisis de perfil y objetivos de viaje",
      tasks: ["Perfil personal completado", "Objetivos de viaje definidos", "Riesgos identificados"]
    },
    {
      id: 2,
      title: "Preparación Financiera",
      status: "in-progress",
      duration: "En progreso",
      description: "Organización y análisis de documentos financieros",
      tasks: ["Estados de cuenta bancarios", "Certificado laboral", "Declaración de impuestos"]
    },
    {
      id: 3,
      title: "Formulario DS-160",
      status: "pending",
      duration: "2-3 días",
      description: "Completar formulario de solicitud de visa",
      tasks: ["Información personal", "Historial de viajes", "Preguntas de seguridad"]
    },
    {
      id: 4,
      title: "Entrenamiento con IA",
      status: "pending",
      duration: "1-2 semanas",
      description: "Práctica intensiva con simulador de entrevistas",
      tasks: ["Sesiones de práctica", "Análisis de respuestas", "Corrección de debilidades"]
    },
    {
      id: 5,
      title: "Programación de Cita",
      status: "pending",
      duration: "1 día",
      description: "Agendar entrevista consular",
      tasks: ["Pago de tarifas", "Selección de fecha", "Confirmación de cita"]
    },
    {
      id: 6,
      title: "Entrevista Consular",
      status: "pending",
      duration: "1 día",
      description: "Entrevista en el consulado estadounidense",
      tasks: ["Presentación de documentos", "Entrevista oral", "Decisión consular"]
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-success text-success-foreground';
      case 'in-progress': return 'bg-primary text-primary-foreground';
      case 'pending': return 'bg-muted text-muted-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-background to-accent/20">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Link to="/" className="inline-flex items-center text-primary hover:text-primary-600 mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver al inicio
          </Link>
          <h1 className="text-4xl font-bold text-foreground mb-4">Roadmap Personalizado</h1>
          <p className="text-lg text-muted-foreground">
            Su guía paso a paso hacia la aprobación de visa
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Panel de Progreso */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MapPin className="w-5 h-5 mr-2 text-primary" />
                  Progreso General
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">25%</div>
                  <p className="text-sm text-muted-foreground">Completado</p>
                  <Progress value={25} className="mt-4" />
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Tiempo estimado restante</span>
                    <Badge variant="secondary">3-4 semanas</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Probabilidad de éxito</span>
                    <Badge className="bg-success text-success-foreground">85%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Siguiente paso</span>
                    <Badge className="bg-primary text-primary-foreground">Financiero</Badge>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <h4 className="font-medium mb-3">Próximas Fechas Importantes</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 text-primary mr-2" />
                      <span>DS-160: En 5 días</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 text-primary mr-2" />
                      <span>Entrevista: En 4 semanas</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Roadmap Steps */}
          <div className="lg:col-span-2 space-y-6">
            {roadmapSteps.map((step, index) => (
              <Card key={step.id} className={`transition-all duration-300 ${
                step.status === 'in-progress' ? 'ring-2 ring-primary' : ''
              }`}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${
                        step.status === 'completed' ? 'bg-success text-success-foreground' :
                        step.status === 'in-progress' ? 'bg-primary text-primary-foreground' :
                        'bg-muted text-muted-foreground'
                      }`}>
                        {step.status === 'completed' ? (
                          <CheckCircle className="w-5 h-5" />
                        ) : (
                          step.id
                        )}
                      </div>
                      {step.title}
                    </CardTitle>
                    <Badge className={getStatusColor(step.status)}>
                      {step.duration}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground ml-11">{step.description}</p>
                </CardHeader>
                <CardContent className="ml-11">
                  <div className="space-y-3">
                    {step.tasks.map((task, taskIndex) => (
                      <div key={taskIndex} className="flex items-center">
                        <div className={`w-4 h-4 rounded-full mr-3 ${
                          step.status === 'completed' ? 'bg-success' :
                          step.status === 'in-progress' && taskIndex === 0 ? 'bg-primary' :
                          'bg-muted'
                        }`}></div>
                        <span className={`text-sm ${
                          step.status === 'completed' ? 'line-through text-muted-foreground' : ''
                        }`}>
                          {task}
                        </span>
                      </div>
                    ))}
                  </div>

                  {step.status === 'in-progress' && (
                    <div className="mt-4 pt-4 border-t">
                      <Button className="w-full">
                        Continuar con este paso
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  )}

                  {step.status === 'pending' && index === 2 && (
                    <div className="mt-4 pt-4 border-t">
                      <Button variant="outline" className="w-full" disabled>
                        <Clock className="w-4 h-4 mr-2" />
                        Disponible después del paso anterior
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}

            {/* Consejos Personalizados */}
            <Card>
              <CardHeader>
                <CardTitle>Consejos Personalizados para su Perfil</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
                  <h4 className="font-medium text-primary mb-2">Fortalezas de su Perfil</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Empleo estable con ingresos demostrables</li>
                    <li>• Sin historial de negaciones previas</li>
                    <li>• Vínculos familiares sólidos en República Dominicana</li>
                  </ul>
                </div>

                <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
                  <h4 className="font-medium text-warning mb-2">Áreas de Enfoque</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Practique respuestas sobre duración exacta del viaje</li>
                    <li>• Prepare documentación detallada de gastos planificados</li>
                    <li>• Ensaye explicación clara de vínculos laborales</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Botones de Acción */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="flex-1">
                Continuar con Siguiente Paso
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button variant="outline" className="flex-1">
                Descargar Roadmap Completo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonalizedRoadmap;