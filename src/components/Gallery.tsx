const projects = [
  {
    image:
      'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Installation Tableau Électrique',
    category: 'Résidentiel',
  },
  {
    image: '/images/verteiler.jpg',
    title: 'Verteiler',
    category: 'Commercial',
  },
  {
    image:
      'https://images.pexels.com/photos/257904/pexels-photo-257904.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Rénovation Électrique Complète',
    category: 'Résidentiel',
  },
  {
    image:
      '/images/domotique.jpg',
    title: 'Installation Domotique',
    category: 'Résidentiel',
  },
  {
    image:
      'https://images.pexels.com/photos/257775/pexels-photo-257775.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Mise aux Normes',
    category: 'Professionnel',
  },
  {
    image:
      'https://images.pexels.com/photos/257700/pexels-photo-257700.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Éclairage Extérieur',
    category: 'Résidentiel',
  },
];

export default function Gallery() {
  return (
    <section id="realisations" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Nos Réalisations
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Découvrez quelques-uns de nos projets récents et notre expertise en
            action
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="inline-block bg-blue-600 px-3 py-1 rounded-full text-sm font-semibold mb-2">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-bold">{project.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-600 text-lg mb-6">
            Plus de 500 projets réalisés avec succès
          </p>
          <div className="flex flex-wrap justify-center gap-8">
            <div className="text-center">
              <p className="text-4xl font-bold text-blue-600">500+</p>
              <p className="text-gray-600">Projets Réalisés</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-blue-600">100%</p>
              <p className="text-gray-600">Clients Satisfaits</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-blue-600">24/7</p>
              <p className="text-gray-600">Disponibilité</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-blue-600">15+</p>
              <p className="text-gray-600">Années d'Expérience</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
