import { Phone, MessageCircle, Mail, MapPin, Clock, Send } from 'lucide-react';

export default function Contact() {
  const handleCall = () => {
    window.location.href = 'tel:+22969453180';
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/22969453180?text=Bonjour, je souhaite obtenir un devis pour', '_blank');
  };

  const handleEmail = () => {
    window.location.href = 'mailto:joakp5230@gmail.com';
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Contactez-Nous
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Besoin d'un électricien ? Nous sommes à votre disposition pour
            toute question ou demande de devis
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white p-8 rounded-3xl">
              <h3 className="text-2xl font-bold mb-6">
                Informations de Contact
              </h3>

              <div className="space-y-6">
                <button
                  onClick={handleCall}
                  className="flex items-start space-x-4 w-full text-left group hover:transform hover:translate-x-2 transition"
                >
                  <div className="bg-white/20 p-3 rounded-xl group-hover:bg-white/30 transition">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-semibold mb-1">Téléphone</p>
                    <p className="text-blue-100 text-lg">01 69 45 31 80</p>
                    <p className="text-sm text-blue-200">Cliquez pour appeler</p>
                  </div>
                </button>

                <button
                  onClick={handleWhatsApp}
                  className="flex items-start space-x-4 w-full text-left group hover:transform hover:translate-x-2 transition"
                >
                  <div className="bg-white/20 p-3 rounded-xl group-hover:bg-white/30 transition">
                    <MessageCircle className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-semibold mb-1">WhatsApp</p>
                    <p className="text-blue-100 text-lg">69 45 31 80</p>
                    <p className="text-sm text-blue-200">Message instantané</p>
                  </div>
                </button>

                <button
                  onClick={handleEmail}
                  className="flex items-start space-x-4 w-full text-left group hover:transform hover:translate-x-2 transition"
                >
                  <div className="bg-white/20 p-3 rounded-xl group-hover:bg-white/30 transition">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-semibold mb-1">Email</p>
                    <p className="text-blue-100 text-lg break-all">
                      joakp5230@gmail.com
                    </p>
                    <p className="text-sm text-blue-200">
                      Réponse sous 24h
                    </p>
                  </div>
                </button>

                <div className="flex items-start space-x-4">
                  <div className="bg-white/20 p-3 rounded-xl">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-semibold mb-1">Zone d'intervention</p>
                    <p className="text-blue-100">
                      Cotonou, Bénin 
                    </p>
                    <p className="text-sm text-blue-200">
                      Déplacement rapide
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-white/20 p-3 rounded-xl">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-semibold mb-1">Horaires</p>
                    <p className="text-blue-100">Disponible 24h/24 - 7j/7</p>
                    <p className="text-sm text-blue-200">
                      Urgences acceptées
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-2xl">
              <h4 className="font-bold text-gray-900 mb-3">
                Intervention d'urgence
              </h4>
              <p className="text-gray-600 mb-4">
                Panne électrique ? Problème urgent ? Nous intervenons rapidement
                pour résoudre votre problème.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={handleCall}
                  className="flex-1 bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition"
                >
                  Appel d'urgence
                </button>
                <button
                  onClick={handleWhatsApp}
                  className="flex-1 bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition"
                >
                  WhatsApp urgent
                </button>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-8 rounded-3xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Demande de Devis Gratuit
            </h3>
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                const formData = new FormData(form);
                const formValues = Object.fromEntries(formData.entries());
                
                // Formater le message pour WhatsApp
                const message = `Nouvelle demande de devis :%0A%0A` +
                  `👤 Nom : ${formValues.nom}%0A` +
                  `📞 Téléphone : ${formValues.telephone}%0A` +
                  `📧 Email : ${formValues.email}%0A` +
                  `📝 Message : ${formValues.message}`;
                
                // Rediriger vers WhatsApp avec le message formaté
                window.open(`https://wa.me/22969453180?text=${message}`, '_blank');
              }}
              className="space-y-6"
            >
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Nom Complet *
                </label>
                <input
                  name="nom"
                  type="text"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition outline-none"
                  placeholder="Votre nom et prénom"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Téléphone *
                </label>
                <input
                  name="telephone"
                  type="tel"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition outline-none"
                  placeholder="61 00 00 00"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Email *
                </label>
                <input
                  name="email"
                  type="email"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition outline-none"
                  placeholder="votre@email.com"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Votre demande *
                </label>
                <textarea
                  name="message"
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition outline-none"
                  placeholder="Décrivez votre projet ou votre demande..."
                  required
                ></textarea>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold py-4 px-6 rounded-lg hover:shadow-xl transform hover:-translate-y-1 transition duration-300 flex items-center justify-center space-x-2"
                >
                  <Send className="h-5 w-5" />
                  <span>Envoyer ma demande</span>
                </button>
              </div>

              <p className="text-sm text-gray-500 text-center">
                Réponse garantie sous 2 heures pendant les horaires ouvrables
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
