import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Marie',
    location: 'Pobé',
    rating: 5,
    text: 'Service impeccable ! Intervention rapide pour un dépannage urgent. Professionnel, efficace et à l\'écoute. Je recommande vivement !',
    date: 'Il y a 2 semaines',
  },
  {
    name: 'Jean',
    location: 'Ouidah',
    rating: 5,
    text: 'Excellente prestation pour la rénovation complète de mon installation électrique. Travail soigné, respect des délais et des normes. Prix très correct.',
    date: 'Il y a 1 mois',
  },
  {
    name: 'Sophie',
    location: 'Lokossa',
    rating: 5,
    text: 'Très satisfaite de l\'installation de mon nouveau tableau électrique. Équipe professionnelle et de bon conseil. Merci pour votre expertise !',
    date: 'Il y a 3 semaines',
  },
  {
    name: 'Pierre',
    location: 'Bohicon',
    rating: 5,
    text: 'Dépannage en urgence un dimanche soir. Intervention dans l\'heure, problème résolu rapidement. Un grand merci pour votre disponibilité !',
    date: 'Il y a 1 semaine',
  },
  {
    name: 'Isabelle',
    location: '	Porto-Novo',
    rating: 5,
    text: 'Installation domotique parfaitement réalisée. Explications claires, travail de qualité. Je suis ravie du résultat final !',
    date: 'Il y a 2 mois',
  },
  {
    name: 'Thomas',
    location: 'Cotonou',
    rating: 5,
    text: 'Professionnel sérieux et compétent. Mise aux normes de mon installation avec un excellent rapport qualité-prix. À recommander sans hésitation !',
    date: 'Il y a 3 semaines',
  },
];

export default function Testimonials() {
  return (
    <section id="temoignages" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Témoignages Clients
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            La satisfaction de nos clients est notre priorité. Découvrez leurs
            avis
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-4">
                <Quote className="h-10 w-10 text-blue-200" />
                <div className="flex space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
              </div>

              <p className="text-gray-700 mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>

              <div className="border-t pt-4">
                <p className="font-bold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-600">{testimonial.location}</p>
                <p className="text-xs text-gray-500 mt-1">{testimonial.date}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-2 bg-white px-6 py-3 rounded-full shadow-md">
            <Star className="h-6 w-6 fill-yellow-400 text-yellow-400" />
            <span className="text-2xl font-bold text-gray-900">4.9/5</span>
            <span className="text-gray-600">sur 250+ avis</span>
          </div>
        </div>
      </div>
    </section>
  );
}
