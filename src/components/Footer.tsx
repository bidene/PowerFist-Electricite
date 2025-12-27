import { Phone, Mail, MapPin, MessageCircle, Facebook, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="h-10 w-10 rounded-lg overflow-hidden bg-black">
                <img 
                  src="/images/logo.jpg" 
                  alt="Logo PowerFist Electricité" 
                  className="h-full w-full object-cover"
                />
              </div>
              <span className="text-xl font-bold text-white">
                PowerFist Electricité
              </span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-4">
              Votre partenaire de confiance pour tous vos travaux électriques.
              Service professionnel et rapide avec PowerFist Electricité.
            </p>
            <div className="flex space-x-3">
              <a
                href="#"
                className="bg-gray-800 p-2 rounded-lg hover:bg-blue-600 transition"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="bg-gray-800 p-2 rounded-lg hover:bg-blue-600 transition"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="bg-gray-800 p-2 rounded-lg hover:bg-blue-600 transition"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4">Nos Services</h3>
            <ul className="space-y-2">
              <li>
                <a href="#services" className="hover:text-blue-400 transition">
                  Installation électrique
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-blue-400 transition">
                  Dépannage urgent
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-blue-400 transition">
                  Mise aux normes
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-blue-400 transition">
                  Éclairage LED
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-blue-400 transition">
                  Domotique
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-blue-400 transition">
                  Maintenance
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4">Liens Rapides</h3>
            <ul className="space-y-2">
              <li>
                <a href="#accueil" className="hover:text-blue-400 transition">
                  Accueil
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-blue-400 transition">
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#realisations"
                  className="hover:text-blue-400 transition"
                >
                  Réalisations
                </a>
              </li>
              <li>
                <a
                  href="#temoignages"
                  className="hover:text-blue-400 transition"
                >
                  Témoignages
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-blue-400 transition">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  Mentions légales
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-blue-400 mt-1 flex-shrink-0" />
                <div>
                  <a
                    href="tel:+22969453180"
                    className="hover:text-blue-400 transition"
                  >
                   01 69 45 31 80
                  </a>
                  <p className="text-sm text-gray-500">Disponible 24/7</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <MessageCircle className="h-5 w-5 text-green-400 mt-1 flex-shrink-0" />
                <div>
                  <a
                    href="https://wa.me/22969453180"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-blue-400 transition"
                  >
                    WhatsApp
                  </a>
                  <p className="text-sm text-gray-500">Message rapide</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-blue-400 mt-1 flex-shrink-0" />
                <div>
                  <a
                    href="mailto:joakp5230@gmail.com"
                    className="hover:text-blue-400 transition break-all"
                  >
                    joakp5230@gmail.com
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-blue-400 mt-1 flex-shrink-0" />
                <div>
                  <p>Cotonou, Bénin</p>
                  <p className="text-sm text-gray-500">Toute la région</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-500 text-sm">
              © {currentYear} Électricien de Confiance. Tous droits réservés.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="hover:text-blue-400 transition">
                Politique de confidentialité
              </a>
              <a href="#" className="hover:text-blue-400 transition">
                Conditions d'utilisation
              </a>
              <a href="#" className="hover:text-blue-400 transition">
                CGV
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-600 to-blue-700 py-3">
        <div className="container mx-auto px-4">
          <p className="text-white text-center text-sm">
            Urgence électrique ? Appelez maintenant : <a href="tel:+2290169453180" className="font-bold underline">01 69 45 31 80</a> - Intervention rapide 24h/24
          </p>
        </div>
      </div>
    </footer>
  );
}
