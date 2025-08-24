import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Quote, CheckCircle } from "lucide-react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "María González",
      location: "Santo Domingo",
      rating: 5,
      verified: true,
      text: "Conseguí mi visa a la primera gracias al simulador de IA. Las preguntas fueron exactamente las mismas que me hicieron en el consulado. ¡Increíble!",
      achievement: "Visa aprobada en 1er intento",
      avatar: "MG",
      color: "bg-blue-500"
    },
    {
      name: "Carlos Martínez",
      location: "Santiago",
      rating: 5,
      verified: true,
      text: "El asistente financiero me ayudó a organizar mis documentos perfectamente. El oficial consular quedó impresionado con mi preparación.",
      achievement: "Documentos perfectos",
      avatar: "CM",
      color: "bg-green-500"
    },
    {
      name: "Ana Pérez",
      location: "La Vega",
      rating: 5,
      verified: true,
      text: "La guía DS-160 me salvó de cometer errores que podrían haber arruinado mi solicitud. Súper detallada y fácil de seguir.",
      achievement: "DS-160 sin errores",
      avatar: "AP",
      color: "bg-purple-500"
    },
    {
      name: "José Rodríguez",
      location: "San Pedro de Macorís",
      rating: 5,
      verified: true,
      text: "Después de 2 negativas, usé VisaCoachIA y finalmente conseguí mi visa. El roadmap personalizado hizo toda la diferencia.",
      achievement: "Aprobado después de 2 negativas",
      avatar: "JR",
      color: "bg-orange-500"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <Badge variant="outline" className="mb-4 bg-green-50 text-green-700 border-green-200">
            <CheckCircle className="w-4 h-4 mr-2" />
            Historias de Éxito Reales
          </Badge>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Dominicanos que Ya Tienen su Visa
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Más de 15,000 dominicanos han conseguido su visa B1/B2 con nuestra ayuda. 
            Estos son algunos de sus testimonios.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-fade-in-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <CardContent className="p-8">
                <div className="flex items-start space-x-4 mb-6">
                  <div className={`w-12 h-12 ${testimonial.color} rounded-full flex items-center justify-center text-white font-semibold`}>
                    {testimonial.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                      {testimonial.verified && (
                        <CheckCircle className="w-4 h-4 text-blue-500" />
                      )}
                    </div>
                    <p className="text-sm text-gray-600">{testimonial.location}</p>
                    <div className="flex items-center mt-2">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="relative mb-6">
                  <Quote className="absolute -top-2 -left-2 w-8 h-8 text-gray-200" />
                  <p className="text-gray-700 leading-relaxed pl-6">
                    "{testimonial.text}"
                  </p>
                </div>

                <Badge 
                  variant="outline" 
                  className="bg-green-50 text-green-700 border-green-200"
                >
                  ✅ {testimonial.achievement}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Statistics */}
        <div className="mt-16 bg-gradient-to-r from-blue-50 to-purple-50 rounded-3xl p-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-gray-900 mb-2">94%</div>
              <div className="text-gray-600">Tasa de Aprobación</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gray-900 mb-2">15,000+</div>
              <div className="text-gray-600">Visas Aprobadas</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gray-900 mb-2">4.9★</div>
              <div className="text-gray-600">Calificación Promedio</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gray-900 mb-2">24h</div>
              <div className="text-gray-600">Soporte Disponible</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;