const Contact: React.FC = () => {
  return (
    <div className="px-6 md:px-12 py-20 max-w-4xl mx-auto text-center">
      <h2 className="text-4xl font-semibold text-gold mb-6 tracking-wide">
        Contacto
      </h2>

      <p className="text-gray-400 mb-12 max-w-2xl mx-auto">
        Si desea recibir más información o establecer contacto con nuestra
        logia, puede completar el siguiente formulario.
      </p>

      <div className="border border-gold/30 rounded-2xl overflow-hidden shadow-lg shadow-gold/10">
        <iframe
          src="https://forms.gle/RDqy3thUxcjp6iTHA"
          width="100%"
          height="700"
          loading="lazy"
        >
          Cargando…
        </iframe>
      </div>
    </div>
  );
};

export default Contact;
