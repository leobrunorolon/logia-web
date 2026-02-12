interface Value {
  title: string;
  description: string;
}

const values: Value[] = [
  {
    title: 'Libertad',
    description:
      'Promovemos el pensamiento libre y la autonomía moral del individuo.',
  },
  {
    title: 'Igualdad',
    description: 'Todos los seres humanos son iguales en dignidad y derechos.',
  },
  {
    title: 'Fraternidad',
    description:
      'Fomentamos la unión, el respeto y la solidaridad entre las personas.',
  },
];

const Home: React.FC = () => {
  return (
    <div className="px-6 md:px-12 py-20 max-w-6xl mx-auto">
      {/* HERO */}
      <section className="text-center mb-32 pt-10">
        <div className="flex justify-center mb-10">
          <div className="w-20 h-20 border-2 border-gold rotate-45 opacity-80"></div>
        </div>

        <h1 className="text-6xl font-bold text-gold mb-8 tracking-wide">
          Alte. Howard N° 67
        </h1>

        <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
          Institución filosófica y fraternal dedicada al perfeccionamiento
          moral, intelectual y espiritual del ser humano.
        </p>
      </section>

      {/* QUÉ ES */}
      <section className="mb-28">
        <h2 className="text-3xl font-semibold text-gold mb-6 tracking-wide">
          ¿Qué es la Masonería?
        </h2>

        <p className="text-gray-400 leading-relaxed text-lg max-w-4xl">
          La Masonería es una institución iniciática que trabaja simbólicamente
          en la construcción del individuo como mejor ser humano y ciudadano,
          basada en principios universales como la libertad, la igualdad y la
          fraternidad.
        </p>
      </section>

      {/* VALORES */}
      <section>
        <h2 className="text-3xl font-semibold text-gold mb-12 tracking-wide">
          Nuestros Valores
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {values.map((value) => (
            <div
              key={value.title}
              className="border border-gold/30 p-8 rounded-2xl 
              hover:border-gold hover:shadow-lg hover:shadow-gold/10 
              transition duration-300"
            >
              <h3 className="text-xl font-semibold text-gold mb-4 tracking-wide">
                {value.title}
              </h3>

              <p className="text-gray-400 leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
