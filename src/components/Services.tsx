import {
  Zap,
  Home,
  Building,
  Lightbulb,
  Shield,
  Wrench,
  AlertTriangle,
  Plug,
} from 'lucide-react';

const services = [
  {
    icon: Home,
    title: 'Installation Électrique',
    description:
      'Installation complète de systèmes électriques pour maisons neuves et rénovations. Normes et sécurité garanties.',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: AlertTriangle,
    title: 'Dépannage Urgent',
    description:
      'Intervention rapide 24h/24 pour tous vos problèmes électriques. Disponibilité immédiate en cas d\'urgence.',
    color: 'from-orange-500 to-orange-600',
  },
  {
    icon: Building,
    title: 'Électricité Professionnelle',
    description:
      'Solutions électriques pour locaux commerciaux, bureaux et industries. Expertise en installations complexes.',
    color: 'from-blue-600 to-blue-700',
  },
  {
    icon: Lightbulb,
    title: 'Éclairage LED',
    description:
      'Installation d\'éclairage moderne et économique. Conseil personnalisé pour optimiser votre consommation.',
    color: 'from-yellow-500 to-yellow-600',
  },
  {
    icon: Shield,
    title: 'Mise aux Normes',
    description:
      'Diagnostic et mise en conformité de vos installations électriques selon les dernières normes en vigueur.',
    color: 'from-green-500 to-green-600',
  },
  {
    icon: Plug,
    title: 'Tableau Électrique',
    description:
      'Installation et rénovation de tableaux électriques. Protection optimale de votre installation.',
    color: 'from-blue-700 to-blue-800',
  },
  {
    icon: Wrench,
    title: 'Maintenance Préventive',
    description:
      'Contrôles réguliers et maintenance de vos installations pour prévenir les pannes et assurer la sécurité.',
    color: 'from-gray-600 to-gray-700',
  },
  {
    icon: Zap,
    title: 'Domotique',
    description:
      'Installation de systèmes domotiques intelligents pour un confort moderne et une gestion optimisée.',
    color: 'from-cyan-500 to-cyan-600',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Nos Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Une gamme complète de services électriques professionnels pour
            répondre à tous vos besoins
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-white p-6 rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div
                  className={`inline-block p-4 rounded-xl bg-gradient-to-r ${service.color} mb-4 group-hover:scale-110 transition-transform`}
                >
                  <Icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-3xl p-8 md:p-12 text-white">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4">
                Besoin d'un devis gratuit ?
              </h3>
              <p className="text-blue-100 text-lg">
                Contactez-nous dès maintenant pour une estimation gratuite et
                sans engagement. Réponse rapide garantie.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => window.location.href = 'tel:+33612345678'}
                className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition flex items-center justify-center space-x-2"
              >
                <Shield className="h-5 w-5" />
                <span>Devis Gratuit</span>
              </button>
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition"
              >
                Contactez-nous
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
