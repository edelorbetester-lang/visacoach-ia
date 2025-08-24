import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DollarSign, TrendingUp, FileText, ArrowLeft, Calculator, PieChart } from "lucide-react";
import { Link } from "react-router-dom";

const FinancialAssistant = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-background to-accent/20">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Link to="/" className="inline-flex items-center text-primary hover:text-primary-600 mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver al inicio
          </Link>
          <h1 className="text-4xl font-bold text-foreground mb-4">Asistente Financiero</h1>
          <p className="text-lg text-muted-foreground">
            Analice y prepare su perfil financiero para la entrevista consular
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Panel de Estado */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <PieChart className="w-5 h-5 mr-2 text-primary" />
                  Resumen Financiero
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">$25,000</div>
                  <p className="text-sm text-muted-foreground">Recursos Totales Estimados</p>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Ingresos Mensuales</span>
                    <Badge variant="secondary">$2,100</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Ahorros</span>
                    <Badge variant="secondary">$15,000</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Propiedades</span>
                    <Badge variant="secondary">$8,000</Badge>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Fortaleza Financiera</span>
                    <Badge className="bg-success text-success-foreground">Fuerte</Badge>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-success h-2 rounded-full" style={{ width: '78%' }}></div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">78% de probabilidad de aprobación</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contenido Principal */}
          <div className="lg:col-span-2 space-y-8">
            {/* Calculadora de Gastos */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calculator className="w-5 h-5 mr-2 text-primary" />
                  Calculadora de Gastos de Viaje
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-medium">Gastos Básicos</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                        <span className="text-sm">Vuelos (ida y vuelta)</span>
                        <span className="font-medium">$800</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                        <span className="text-sm">Alojamiento (10 noches)</span>
                        <span className="font-medium">$1,200</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                        <span className="text-sm">Alimentación</span>
                        <span className="font-medium">$600</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                        <span className="text-sm">Transporte local</span>
                        <span className="font-medium">$300</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-medium">Gastos Adicionales</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                        <span className="text-sm">Entretenimiento</span>
                        <span className="font-medium">$400</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                        <span className="text-sm">Compras</span>
                        <span className="font-medium">$500</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                        <span className="text-sm">Emergencias (20%)</span>
                        <span className="font-medium">$760</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-primary/10 rounded-lg border border-primary/20">
                        <span className="text-sm font-medium">Total Estimado</span>
                        <span className="font-bold text-primary">$4,560</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-success/10 border border-success/20 rounded-lg p-4">
                  <h4 className="font-medium text-success mb-2">✓ Capacidad Financiera Adecuada</h4>
                  <p className="text-sm text-muted-foreground">
                    Sus recursos actuales ($25,000) cubren cómodamente los gastos estimados del viaje. 
                    Esto demuestra solvencia financiera sólida para el consulado.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Documentos Requeridos */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="w-5 h-5 mr-2 text-primary" />
                  Documentos Financieros Requeridos
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-medium">Documentos Obligatorios</h4>
                    <div className="space-y-3">
                      <div className="flex items-center p-3 bg-muted rounded-lg">
                        <div className="w-4 h-4 bg-success rounded-full mr-3"></div>
                        <span className="text-sm">Estados de cuenta bancarios (3 meses)</span>
                      </div>
                      <div className="flex items-center p-3 bg-muted rounded-lg">
                        <div className="w-4 h-4 bg-success rounded-full mr-3"></div>
                        <span className="text-sm">Certificado laboral con salario</span>
                      </div>
                      <div className="flex items-center p-3 bg-muted rounded-lg">
                        <div className="w-4 h-4 bg-success rounded-full mr-3"></div>
                        <span className="text-sm">Declaración de impuestos (último año)</span>
                      </div>
                      <div className="flex items-center p-3 bg-muted rounded-lg">
                        <div className="w-4 h-4 bg-warning rounded-full mr-3"></div>
                        <span className="text-sm">Título de propiedad inmobiliaria</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-medium">Documentos Recomendados</h4>
                    <div className="space-y-3">
                      <div className="flex items-center p-3 bg-muted rounded-lg">
                        <div className="w-4 h-4 bg-primary rounded-full mr-3"></div>
                        <span className="text-sm">Inversiones y portafolio</span>
                      </div>
                      <div className="flex items-center p-3 bg-muted rounded-lg">
                        <div className="w-4 h-4 bg-primary rounded-full mr-3"></div>
                        <span className="text-sm">Carta de patrocinio (si aplica)</span>
                      </div>
                      <div className="flex items-center p-3 bg-muted rounded-lg">
                        <div className="w-4 h-4 bg-primary rounded-full mr-3"></div>
                        <span className="text-sm">Reservas de hotel</span>
                      </div>
                      <div className="flex items-center p-3 bg-muted rounded-lg">
                        <div className="w-4 h-4 bg-primary rounded-full mr-3"></div>
                        <span className="text-sm">Itinerario de vuelos</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Análisis de Riesgos */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-primary" />
                  Análisis de Riesgos Financieros
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-success/10 border border-success/20 rounded-lg p-4">
                  <h4 className="font-medium text-success mb-2">Fortalezas Identificadas</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Ingresos estables y demostrables</li>
                    <li>• Ahorros suficientes para el viaje</li>
                    <li>• Historial bancario consistente</li>
                  </ul>
                </div>

                <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
                  <h4 className="font-medium text-warning mb-2">Áreas de Mejora</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Considere obtener una carta de empleo actualizada</li>
                    <li>• Documente inversiones adicionales si las tiene</li>
                    <li>• Prepare explicación clara de sus fuentes de ingresos</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Botones de Acción */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="flex-1">
                <DollarSign className="w-4 h-4 mr-2" />
                Generar Reporte Financiero
              </Button>
              <Button variant="outline" className="flex-1">
                Descargar Lista de Documentos
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinancialAssistant;