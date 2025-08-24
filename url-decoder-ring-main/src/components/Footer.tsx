import { Globe2, MessageCircle, Mail, Phone, MapPin, Facebook, Instagram, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 grid md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
                <Globe2 className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">VisaCoachIA</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              La plataforma #1 para dominicanos que buscan obtener su visa americana B1/B2. 
              Más de 15,000 usuarios confían en nosotros.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                <Facebook className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                <Instagram className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                <Youtube className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                <MessageCircle className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Herramientas</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#simulador" className="hover:text-white transition-colors">Simulador IA</a></li>
              <li><a href="#ds160" className="hover:text-white transition-colors">Guía DS-160</a></li>
              <li><a href="#financiero" className="hover:text-white transition-colors">Asistente Financiero</a></li>
              <li><a href="#roadmap" className="hover:text-white transition-colors">Roadmap Personal</a></li>
              <li><a href="#comunidad" className="hover:text-white transition-colors">Comunidad</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4">Contacto</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-center space-x-2">
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp: +1 (809) 555-0123</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>info@visacoachai.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>+1 (809) 555-0124</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>Santo Domingo, RD</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © {currentYear} VisaCoachIA. Todos los derechos reservados.
            </div>
            
            <div className="flex space-x-6 text-sm text-gray-400">
              <a href="#privacy" className="hover:text-white transition-colors">Privacidad</a>
              <a href="#terms" className="hover:text-white transition-colors">Términos</a>
              <a href="#cookies" className="hover:text-white transition-colors">Cookies</a>
              <a href="#support" className="hover:text-white transition-colors">Soporte</a>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="border-t border-gray-800 py-4">
          <div className="flex flex-wrap justify-center items-center gap-6 text-xs text-gray-500">
            <span>🔒 Sitio Seguro SSL</span>
            <span>✅ Verificado por Google</span>
            <span>🏆 4.9★ en Reseñas</span>
            <span>📱 +15,000 Usuarios Activos</span>
            <span>🇩🇴 Hecho para Dominicanos</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;