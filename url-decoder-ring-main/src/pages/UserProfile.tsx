import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { User, Mail, Phone, MapPin, ArrowLeft, Save } from "lucide-react";
import { Link } from "react-router-dom";

const UserProfile = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-background to-accent/20">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Link to="/" className="inline-flex items-center text-primary hover:text-primary-600 mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver al inicio
          </Link>
          <h1 className="text-4xl font-bold text-foreground mb-4">Perfil de Usuario</h1>
          <p className="text-lg text-muted-foreground">
            Mantenga su información actualizada para obtener recomendaciones personalizadas
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Información del Perfil */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="w-5 h-5 mr-2 text-primary" />
                  Resumen del Perfil
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <User className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="font-medium">María González</h3>
                  <p className="text-sm text-muted-foreground">Solicitante de visa turística</p>
                </div>
                
                <div className="space-y-3 text-sm">
                  <div className="flex items-center">
                    <Mail className="w-4 h-4 text-primary mr-2" />
                    <span>maria.gonzalez@email.com</span>
                  </div>
                  <div className="flex items-center">
                    <Phone className="w-4 h-4 text-primary mr-2" />
                    <span>+1 (809) 555-0123</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 text-primary mr-2" />
                    <span>Santo Domingo, RD</span>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <h4 className="font-medium mb-3">Estado del Proceso</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Perfil</span>
                      <span className="text-success">Completado</span>
                    </div>
                    <div className="flex justify-between">
                      <span>DS-160</span>
                      <span className="text-warning">En progreso</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Entrenamiento IA</span>
                      <span className="text-muted-foreground">Pendiente</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Formulario de Perfil */}
          <div className="lg:col-span-2 space-y-8">
            {/* Información Personal */}
            <Card>
              <CardHeader>
                <CardTitle>Información Personal</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">Nombre</Label>
                    <Input id="firstName" defaultValue="María" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Apellido</Label>
                    <Input id="lastName" defaultValue="González" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="email">Correo Electrónico</Label>
                    <Input id="email" type="email" defaultValue="maria.gonzalez@email.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Teléfono</Label>
                    <Input id="phone" defaultValue="+1 (809) 555-0123" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="birthDate">Fecha de Nacimiento</Label>
                    <Input id="birthDate" type="date" defaultValue="1990-05-15" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="maritalStatus">Estado Civil</Label>
                    <Select defaultValue="soltero">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="soltero">Soltero/a</SelectItem>
                        <SelectItem value="casado">Casado/a</SelectItem>
                        <SelectItem value="divorciado">Divorciado/a</SelectItem>
                        <SelectItem value="viudo">Viudo/a</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Información de Viaje */}
            <Card>
              <CardHeader>
                <CardTitle>Información de Viaje</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="travelPurpose">Propósito del Viaje</Label>
                    <Select defaultValue="turismo">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="turismo">Turismo</SelectItem>
                        <SelectItem value="negocios">Negocios</SelectItem>
                        <SelectItem value="familia">Visita Familiar</SelectItem>
                        <SelectItem value="medico">Tratamiento Médico</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="travelDuration">Duración del Viaje</Label>
                    <Input id="travelDuration" defaultValue="10 días" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="destinations">Destinos Planificados</Label>
                  <Textarea 
                    id="destinations" 
                    placeholder="Ej: Nueva York, Miami, Orlando"
                    defaultValue="Nueva York para turismo, Miami para playas"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="previousTravel">Historial de Viajes Internacionales</Label>
                  <Textarea 
                    id="previousTravel" 
                    placeholder="Describa sus viajes anteriores a otros países"
                    defaultValue="España (2019), México (2021), Colombia (2022)"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Información Laboral y Financiera */}
            <Card>
              <CardHeader>
                <CardTitle>Información Laboral y Financiera</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="employment">Situación Laboral</Label>
                    <Select defaultValue="empleado">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="empleado">Empleado</SelectItem>
                        <SelectItem value="independiente">Trabajador Independiente</SelectItem>
                        <SelectItem value="estudiante">Estudiante</SelectItem>
                        <SelectItem value="desempleado">Desempleado</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="employer">Empleador/Empresa</Label>
                    <Input id="employer" defaultValue="Tech Solutions RD" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="position">Cargo/Posición</Label>
                    <Input id="position" defaultValue="Desarrolladora de Software" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="monthlyIncome">Ingresos Mensuales (USD)</Label>
                    <Input id="monthlyIncome" defaultValue="2,100" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="savings">Ahorros Aproximados (USD)</Label>
                    <Input id="savings" defaultValue="15,000" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="properties">Propiedades</Label>
                    <Select defaultValue="casa">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="casa">Casa Propia</SelectItem>
                        <SelectItem value="apartamento">Apartamento Propio</SelectItem>
                        <SelectItem value="terreno">Terreno</SelectItem>
                        <SelectItem value="ninguna">Ninguna</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Botones de Acción */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="flex-1">
                <Save className="w-4 h-4 mr-2" />
                Guardar Cambios
              </Button>
              <Button variant="outline" className="flex-1">
                Cancelar
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;