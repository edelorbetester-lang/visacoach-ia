import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  BarChart3, 
  TrendingUp, 
  Calendar, 
  CheckCircle, 
  Clock, 
  AlertTriangle,
  ArrowLeft,
  Play,
  FileText,
  DollarSign
} from "lucide-react";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const stats = [
    { title: "Sesiones de Entrenamiento", value: "12", change: "+3 esta semana", icon: BarChart3 },
    { title: "Puntuación Promedio", value: "78%", change: "+12% mejora", icon: TrendingUp },
    { title: "Días para Entrevista", value: "24", change: "Fecha programada", icon: Calendar },
    { title: "Documentos Listos", value: "8/10", change: "2 pendientes", icon: FileText }
  ];

  const recentSessions = [
    {
      date: "2024-01-15",
      score: 85,
      duration: "25 min",
      improvement: "Excelente manejo de preguntas financieras"
    },
    {
      date: "2024-01-12",
      score: 72,
      duration: "30 min", 
      improvement: "Mejorar respuestas sobre vínculos familiares"
    },
    {
      date: "2024-01-10",
      score: 68,
      duration: "35 min",
      improvement: "Trabajar en confianza y fluidez"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-background to-accent/20">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Link to="/" className="inline-flex items-center text-primary hover:text-primary-600 mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver al inicio
          </Link>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">Dashboard</h1>
              <p className="text-lg text-muted-foreground">
                Bienvenido de vuelta, María. Aquí está tu progreso.
              </p>
            </div>
            <div className="mt-4 md:mt-0">
              <Badge className="bg-success text-success-foreground">
                85% Preparación Completa
              </Badge>
            </div>
          </div>
        </div>

        {/* Estadísticas Principales */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                      <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    </div>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">{stat.change}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Progreso Principal */}
          <div className="lg:col-span-2 space-y-8">
            {/* Progreso de Preparación */}
            <Card>
              <CardHeader>
                <CardTitle>Progreso de Preparación</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Completación General</span>
                    <span className="text-sm text-muted-foreground">85%</span>
                  </div>
                  <Progress value={85} className="h-2" />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-medium">Áreas Completadas</h4>
                    <div className="space-y-3">
                      <div className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-success mr-2" />
                        <span className="text-sm">Perfil Personal</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-success mr-2" />
                        <span className="text-sm">Documentos Financieros</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-success mr-2" />
                        <span className="text-sm">Formulario DS-160</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 text-primary mr-2" />
                        <span className="text-sm">Entrenamiento IA (85%)</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-medium">Próximos Pasos</h4>
                    <div className="space-y-3">
                      <div className="flex items-center">
                        <AlertTriangle className="w-4 h-4 text-warning mr-2" />
                        <span className="text-sm">Sesión de práctica intensiva</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 text-muted-foreground mr-2" />
                        <span className="text-sm">Revisión final de documentos</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 text-muted-foreground mr-2" />
                        <span className="text-sm">Confirmación de cita</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Sesiones Recientes */}
            <Card>
              <CardHeader>
                <CardTitle>Sesiones de Entrenamiento Recientes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentSessions.map((session, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                          <Play className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{session.date}</p>
                          <p className="text-sm text-muted-foreground">{session.duration}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-2">
                          <Badge variant={session.score >= 80 ? "default" : session.score >= 70 ? "secondary" : "outline"}>
                            {session.score}%
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">{session.improvement}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Panel Lateral */}
          <div className="space-y-8">
            {/* Acciones Rápidas */}
            <Card>
              <CardHeader>
                <CardTitle>Acciones Rápidas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Link to="/interview-ai">
                  <Button className="w-full justify-start">
                    <Play className="w-4 h-4 mr-2" />
                    Nueva Sesión de Entrenamiento
                  </Button>
                </Link>
                <Link to="/ds160">
                  <Button variant="outline" className="w-full justify-start">
                    <FileText className="w-4 h-4 mr-2" />
                    Revisar DS-160
                  </Button>
                </Link>
                <Link to="/financiero">
                  <Button variant="outline" className="w-full justify-start">
                    <DollarSign className="w-4 h-4 mr-2" />
                    Análisis Financiero
                  </Button>
                </Link>
                <Link to="/roadmap">
                  <Button variant="outline" className="w-full justify-start">
                    <Calendar className="w-4 h-4 mr-2" />
                    Ver Roadmap
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Recordatorios */}
            <Card>
              <CardHeader>
                <CardTitle>Recordatorios</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-warning/10 border border-warning/20 rounded-lg p-3">
                  <div className="flex items-start">
                    <AlertTriangle className="w-4 h-4 text-warning mr-2 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Cita Consular</p>
                      <p className="text-xs text-muted-foreground">
                        En 24 días - Confirme asistencia
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-primary/10 border border-primary/20 rounded-lg p-3">
                  <div className="flex items-start">
                    <Clock className="w-4 h-4 text-primary mr-2 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Práctica Diaria</p>
                      <p className="text-xs text-muted-foreground">
                        Recomendamos 30 min diarios
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-success/10 border border-success/20 rounded-lg p-3">
                  <div className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-success mr-2 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Documentos</p>
                      <p className="text-xs text-muted-foreground">
                        80% completados - ¡Buen progreso!
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Consejos del Día */}
            <Card>
              <CardHeader>
                <CardTitle>Consejo del Día</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center p-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-3">
                    <TrendingUp className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-medium mb-2">Practique su Historia</h4>
                  <p className="text-sm text-muted-foreground">
                    Prepare una narrativa clara y coherente sobre por qué quiere viajar a EE.UU. 
                    La consistencia es clave para generar confianza.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;