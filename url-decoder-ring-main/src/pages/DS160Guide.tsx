import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, FileText, AlertTriangle, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const DS160Guide = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-background to-accent/20">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Link to="/" className="inline-flex items-center text-primary hover:text-primary-600 mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver al inicio
          </Link>
          <h1 className="text-4xl font-bold text-foreground mb-4">Guía DS-160</h1>
          <p className="text-lg text-muted-foreground">
            Complete su formulario DS-160 correctamente con nuestra guía paso a paso
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Progreso */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="w-5 h-5 mr-2 text-primary" />
                  Progreso del Formulario
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">Completado</span>
                    <span className="text-sm text-muted-foreground">0%</span>
                  </div>
                  <Progress value={0} className="h-2" />
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center text-sm">
                    <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center mr-3 text-xs">1</div>
                    Información Personal
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center mr-3 text-xs">2</div>
                    Información de Viaje
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center mr-3 text-xs">3</div>
                    Historial de Viajes
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center mr-3 text-xs">4</div>
                    Información Laboral
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center mr-3 text-xs">5</div>
                    Familiares en EE.UU.
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center mr-3 text-xs">6</div>
                    Preguntas de Seguridad
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contenido Principal */}
          <div className="lg:col-span-2 space-y-8">
            {/* Información Personal */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center mr-3">1</div>
                  Información Personal
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
                  <div className="flex items-start">
                    <AlertTriangle className="w-5 h-5 text-warning mr-3 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-warning mb-2">¡Importante!</h4>
                      <p className="text-sm text-muted-foreground">
                        Toda la información debe coincidir exactamente con su pasaporte. 
                        Cualquier discrepancia puede resultar en retrasos o negación de la visa.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-medium">Datos Básicos</h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-success mr-2" />
                        Nombre completo (como aparece en el pasaporte)
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-success mr-2" />
                        Fecha de nacimiento
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-success mr-2" />
                        Lugar de nacimiento
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-success mr-2" />
                        Nacionalidad
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-success mr-2" />
                        Género
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-success mr-2" />
                        Estado civil
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-medium">Información de Contacto</h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-success mr-2" />
                        Dirección física actual
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-success mr-2" />
                        Número de teléfono
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-success mr-2" />
                        Dirección de correo electrónico
                      </div>
                      <div className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-success mr-2" />
                        Redes sociales (últimos 5 años)
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
                  <h4 className="font-medium text-primary mb-2">Consejo VisaCoachIA</h4>
                  <p className="text-sm text-muted-foreground">
                    Use solo una dirección de correo electrónico profesional. Evite direcciones con 
                    nombres poco serios o referencias a entretenimiento. Su email será parte de su 
                    perfil consular permanente.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Información de Viaje */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-muted text-muted-foreground flex items-center justify-center mr-3">2</div>
                  Información de Viaje
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Esta sección se completará cuando avance en el formulario...
                </p>
              </CardContent>
            </Card>

            {/* Botones de Acción */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="flex-1">
                Comenzar Formulario DS-160
              </Button>
              <Button variant="outline" className="flex-1">
                Descargar Lista de Verificación
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DS160Guide;