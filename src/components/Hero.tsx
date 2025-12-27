import { Phone, MessageCircle, Award, Clock, Shield } from 'lucide-react';

export default function Hero() {
  const handleCall = () => {
    window.location.href = 'tel:+22969453180';
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/22969453180', '_blank');
  };

  return (
    <section
      id="accueil"
      className="pt-20 min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50"
    >
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
              Disponible 24h/24 - 7j/7
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Votre Électricien{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-700">
                de Confiance
              </span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Expert en installation, dépannage et rénovation électrique.
              Service rapide, professionnel et garanti dans toute la région.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={handleCall}
                className="group flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-lg font-semibold hover:shadow-2xl transform hover:-translate-y-1 transition duration-300"
              >
                <Phone className="h-5 w-5 group-hover:rotate-12 transition" />
                <span>01 69 45 31 80</span>
              </button>
              <button
                onClick={handleWhatsApp}
                className="group flex items-center space-x-2 bg-green-500 text-white px-8 py-4 rounded-lg font-semibold hover:shadow-2xl transform hover:-translate-y-1 transition duration-300"
              >
                <MessageCircle className="h-5 w-5 group-hover:scale-110 transition" />
                <span>WhatsApp</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-8">
              <div className="text-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition">
                <Award className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <p className="font-bold text-gray-900">Certifié</p>
                <p className="text-sm text-gray-600">Professionnel</p>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition">
                <Clock className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <p className="font-bold text-gray-900">Rapide</p>
                <p className="text-sm text-gray-600">Intervention</p>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition">
                <Shield className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <p className="font-bold text-gray-900">Garantie</p>
                <p className="text-sm text-gray-600">Travaux</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-600 rounded-3xl transform rotate-3"></div>
            <img
              src="/images/maison.jpg"
              alt="Électricien professionnel au travail"
              className="relative rounded-3xl shadow-2xl w-full h-[500px] object-cover"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl">
              <p className="text-4xl font-bold text-blue-600">15+</p>
              <p className="text-gray-700 font-semibold">Années d'expérience</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
