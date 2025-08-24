import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Bot, 
  Calculator, 
  FileText, 
  Route, 
  Sparkles, 
  Shield, 
  CheckCircle,
  TrendingUp,
  Mic,
  Brain,
  Upload,
  BarChart3
} from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      id: "simulador",
      icon: Bot,
      badge: "Top Feature",
      badgeVariant: "default" as const,
      title: "Simulador de Entrevista IA",
      description: "Practica con nuestro simulador avanzado que usa IA para simular entrevistas reales del consulado.",
      features: [
        "Preguntas personalizadas",
        "Análisis de voz y confianza", 
        "Feedback instantáneo"
      ],
      ctaText: "Probar Simulador",
      ctaHref: "#simulador",
      gradient: "from-blue-500 to-purple-600",
      bgColor: "bg-blue-50",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600"
    },
    {
      id: "financiero",
      icon: Calculator,
      badge: "Recomendado",
      badgeVariant: "secondary" as const,
      title: "Asistente Financiero",
      description: "Analiza tus estados bancarios y calcula tu probabilidad de aprobación financiera.",
      features: [
        "Análisis automático de documentos",
        "Cálculo de probabilidad",
        "Recomendaciones personalizadas"
      ],
      ctaText: "Subir Documentos", 
      ctaHref: "#financiero",
      gradient: "from-green-500 to-emerald-600",
      bgColor: "bg-green-50",
      iconBg: "bg-green-100",
      iconColor: "text-green-600"
    },
    {
      id: "ds160",
      icon: FileText,
      badge: "Esencial",
      badgeVariant: "outline" as const,
      title: "Guía DS-160",
      description: "Completa tu formulario DS-160 paso a paso con ejemplos específicos para dominicanos.",
      features: [
        "Guía paso a paso",
        "Ejemplos en español",
        "Validación automática"
      ],
      ctaText: "Comenzar DS-160",
      ctaHref: "#ds160",
      gradient: "from-purple-500 to-pink-600",
      bgColor: "bg-purple-50",
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600"
    },
    {
      id: "roadmap",
      icon: Route,
      badge: "Personalizado",
      badgeVariant: "outline" as const,
      title: "Roadmap Personalizado",
      description: "Recibe un plan personalizado basado en tu perfil y metas específicas.",
      features: [
        "Evaluación de perfil",
        "Timeline personalizado",
        "Seguimiento de progreso"
      ],
      ctaText: "Crear Roadmap",
      ctaHref: "#roadmap",
      gradient: "from-orange-500 to-red-600",
      bgColor: "bg-orange-50",
      iconBg: "bg-orange-100",
      iconColor: "text-orange-600"
    }
  ];

  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Todo lo que Necesitas para tu Visa
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Herramientas avanzadas diseñadas específicamente para dominicanos que buscan 
            obtener su visa B1/B2 americana
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={feature.id} 
              className={`group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${feature.bgColor} border-0 animate-fade-in-up`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <CardHeader className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className={`w-12 h-12 ${feature.iconBg} rounded-xl flex items-center justify-center`}>
                    <feature.icon className={`w-6 h-6 ${feature.iconColor}`} />
                  </div>
                  <Badge variant={feature.badgeVariant} className="text-xs">
                    {feature.badge}
                  </Badge>
                </div>
                
                <div>
                  <CardTitle className="text-2xl text-gray-900 group-hover:text-gray-800 transition-colors">
                    {feature.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600 text-base mt-2">
                    {feature.description}
                  </CardDescription>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                <div className="space-y-3">
                  {feature.features.map((item, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>

                <Button 
                  className={`w-full bg-gradient-to-r ${feature.gradient} text-white border-0 hover:opacity-90 transition-all duration-200 group-hover:shadow-lg`}
                  size="lg"
                >
                  {feature.ctaText}
                  <TrendingUp className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Features Row */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="text-center p-6 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in-up">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Mic className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Análisis de Voz</h3>
            <p className="text-gray-600">Tecnología avanzada para evaluar tu tono y confianza</p>
          </div>

          <div className="text-center p-6 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in-up" style={{ animationDelay: '150ms' }}>
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Brain className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">IA Personalizada</h3>
            <p className="text-gray-600">Algoritmos adaptados al perfil dominicano</p>
          </div>

          <div className="text-center p-6 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <BarChart3 className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Reportes Detallados</h3>
            <p className="text-gray-600">Análisis completo de tu preparación</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;