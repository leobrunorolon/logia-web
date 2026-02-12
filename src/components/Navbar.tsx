import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  return (
    <header className="border-b border-white/10 backdrop-blur-sm bg-black/60">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo + Nombre */}
        <Link to="/" className="flex items-center gap-4 group">
          {/* Logo SVG Minimalista */}
          <div
            className="w-10 h-10 border-2 border-[#e6c55a] rotate-45 
                          group-hover:rotate-0 transition duration-300"
          />

          <div className="flex flex-col leading-tight">
            <span className="text-sm text-[#e6c55a] tracking-widest font-semibold">
              LOGIA SIMBÓLICA
            </span>
            <span className="text-xs text-gray-400 tracking-wide">
              Alte. Howard N° 67
            </span>
          </div>
        </Link>

        {/* Navegación */}
        <nav className="space-x-8 text-sm uppercase tracking-wider">
          <Link
            to="/"
            className="text-gray-300 hover:text-[#e6c55a] transition duration-300"
          >
            Inicio
          </Link>
          <Link
            to="/contacto"
            className="text-gray-300 hover:text-[#e6c55a] transition duration-300"
          >
            Contacto
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
