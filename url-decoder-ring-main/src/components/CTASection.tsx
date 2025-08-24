import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  MessageCircle, 
  Star, 
  Clock, 
  Shield, 
  Globe,
  CheckCircle,
  Sparkles
} from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-primary" />
      <div className="absolute inset-0 bg-black/10" />
      
      {/* Floating Elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full animate-float" />
      <div className="absolute bottom-10 right-10 w-16 h-16 bg-white/10 rounded-full animate-bounce-gentle" />
      <div className="absolute top-1/2 left-1/4 w-12 h-12 bg-white/10 rounded-full animate-pulse-slow" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-in-up">
          <Badge variant="outline" className="mb-6 bg-white/20 text-white border-white/30">
            <Sparkles className="w-4 h-4 mr-2" />
            Oferta Especial - Tiempo Limitado
          </Badge>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Comienza tu Proceso de Visa
            <br />
            <span className="text-yellow-300">Hoy Mismo</span>
          </h2>
          
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Únete a más de 15,000 dominicanos que ya tienen su visa americana. 
            Tu sueño de viajar a Estados Unidos está más cerca de lo que piensas.
          </p>
        </div>

        {/* Main CTA Card */}
        <Card className="gradient-card border-0 shadow-2xl mb-12 animate-scale-in">
          <CardContent className="p-8 lg:p-12">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                  Acceso Completo por Solo
                </h3>
                <div className="flex items-baseline space-x-2 mb-6">
                  <span className="text-4xl lg:text-5xl font-bold text-primary">$97</span>
                  <span className="text-xl text-gray-500 line-through">$297</span>
                  <Badge className="bg-red-500 text-white">67% OFF</Badge>
                </div>
                
                <div className="space-y-3 mb-8">
                  {[
                    "Simulador de Entrevista IA Ilimitado",
                    "Asistente Financiero Completo", 
                    "Guía DS-160 Paso a Paso",
                    "Roadmap Personalizado",
                    "Soporte 24/7 en Español",
                    "Garantía de Satisfacción 30 días"
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <Button 
                  size="lg" 
                  className="w-full gradient-primary text-white border-0 hover:opacity-90 text-lg h-14"
                  asChild
                >
                  <a href="/interview-ai">
                    <TrendingUp className="w-5 h-5 mr-2" />
                    Comenzar Ahora - Solo $97
                  </a>
                </Button>
                
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="w-full text-lg h-14 border-green-200 text-green-700 hover:bg-green-50"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Consulta Gratis por WhatsApp
                </Button>

                <div className="flex items-center justify-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Shield className="w-4 h-4" />
                    <span>Pago Seguro</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-500" />
                    <span>4.9/5 ★★★★★</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>Acceso Inmediato</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Urgency Indicators */}
        <div className="grid md:grid-cols-3 gap-6 text-center">
          <div className="animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            <div className="text-2xl font-bold text-white mb-2">127</div>
            <div className="text-white/80">Personas registradas hoy</div>
          </div>
          <div className="animate-fade-in-up" style={{ animationDelay: '400ms' }}>
            <div className="text-2xl font-bold text-yellow-300 mb-2">72h</div>
            <div className="text-white/80">Quedan para la oferta</div>
          </div>
          <div className="animate-fade-in-up" style={{ animationDelay: '600ms' }}>
            <div className="text-2xl font-bold text-white mb-2">8</div>
            <div className="text-white/80">Cupos disponibles</div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-12 flex flex-wrap justify-center items-center gap-8 opacity-80">
          <div className="flex items-center space-x-2 text-white">
            <Shield className="w-5 h-5" />
            <span className="text-sm">SSL Seguro</span>
          </div>
          <div className="flex items-center space-x-2 text-white">
            <Globe className="w-5 h-5" />
            <span className="text-sm">Reconocido Internacionalmente</span>
          </div>
          <div className="flex items-center space-x-2 text-white">
            <CheckCircle className="w-5 h-5" />
            <span className="text-sm">Garantía 30 días</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;