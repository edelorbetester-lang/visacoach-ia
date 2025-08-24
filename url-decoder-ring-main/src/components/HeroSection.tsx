import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, MessageCircle, Users, TrendingUp, Award } from "lucide-react";

const HeroSection = () => {
  return (
    <section id="inicio" className="relative pt-20 pb-16 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 gradient-hero" />
      
      {/* Floating elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary-100 rounded-full animate-float opacity-60" />
      <div className="absolute top-40 right-20 w-16 h-16 bg-blue-100 rounded-full animate-bounce-gentle opacity-40" />
      <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-purple-100 rounded-full animate-pulse-slow opacity-50" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="animate-fade-in-up">
            <Badge variant="outline" className="mb-6 bg-primary-50 text-primary border-primary-200">
              <Users className="w-4 h-4 mr-2" />
              Plataforma #1 para Dominicanos
            </Badge>
            
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Obtén tu Visa B1/B2 
              <span className="bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
                {" "}con Confianza
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Simulador de entrevista con IA, asistente financiero y guía completa DS-160. 
              Todo lo que necesitas para aprobar tu visa americana.
            </p>

            {/* Statistics */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-1">94%</div>
                <div className="text-sm text-gray-600">Tasa de Éxito</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-1">15,000+</div>
                <div className="text-sm text-gray-600">Usuarios Activos</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-1">50,000+</div>
                <div className="text-sm text-gray-600">Entrevistas Simuladas</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="gradient-primary text-white border-0 hover:opacity-90 text-lg px-8">
                <TrendingUp className="w-5 h-5 mr-2" />
                Comenzar Gratis
              </Button>
              
              <Button variant="outline" size="lg" className="text-lg px-8" asChild>
                <a href="/interview-ai">
                  <Play className="w-5 h-5 mr-2" />
                  Ver Demo
                </a>
              </Button>
              
              <Button variant="outline" size="lg" className="text-lg px-8 border-green-200 text-green-700 hover:bg-green-50">
                <MessageCircle className="w-5 h-5 mr-2" />
                Comenzar por WhatsApp
              </Button>
            </div>
          </div>

          {/* Right Column - Interactive Demo */}
          <div className="relative animate-scale-in">
            <div className="gradient-card rounded-3xl p-8 shadow-2xl border">
              <div className="flex items-center justify-between mb-6">
                <Badge className="bg-primary text-white">
                  <Award className="w-4 h-4 mr-2" />
                  Simulador IA - Demo en Vivo
                </Badge>
                <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                  Entrevista en curso...
                </Badge>
              </div>

              <div className="space-y-6">
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-gray-800 font-medium">
                    "¿Cuál es el propósito de su viaje a Estados Unidos?"
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="text-sm text-gray-600">Confianza: 85%</div>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                  </div>
                  <div className="text-sm text-gray-600">Análisis de Voz</div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600">Pregunta 3 de 5</div>
                  <div className="text-sm font-medium text-gray-800">Progreso</div>
                </div>
                
                <div className="flex-1 bg-gray-200 rounded-full h-3">
                  <div className="bg-gradient-to-r from-primary to-blue-500 h-3 rounded-full animate-pulse" style={{ width: '60%' }}></div>
                </div>

                <Button className="w-full gradient-primary text-white border-0 hover:opacity-90" asChild>
                  <a href="/interview-ai">Probar Simulador Completo →</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;