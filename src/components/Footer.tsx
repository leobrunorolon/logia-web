const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 mt-28">
      <div className="max-w-6xl mx-auto px-6 py-12 text-center text-sm text-gray-500">
        <p className="text-gold font-semibold tracking-widest mb-4">
          Alte. Howard N° 67
        </p>

        <p className="max-w-2xl mx-auto leading-relaxed">
          Institución filosófica y fraternal dedicada al perfeccionamiento
          moral, intelectual y espiritual del ser humano.
        </p>

        <p className="mt-8 text-xs text-gray-600">
          © {new Date().getFullYear()} Alte. Howard N° 67. Todos los derechos
          reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
