import { Scale } from "lucide-react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="w-full py-4 px-4 md:px-6">
      <div className="max-w-5xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center shadow-button transition-transform duration-300 group-hover:scale-105">
            <Scale className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-heading font-bold text-foreground">
              Bharat<span className="text-gradient">Law</span> AI
            </h1>
          </div>
        </Link>
      </div>
    </header>
  );
};

export default Header;
