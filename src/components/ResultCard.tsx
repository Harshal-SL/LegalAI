import { ReactNode } from "react";
import { LucideIcon } from "lucide-react";

interface ResultCardProps {
  title: string;
  icon: LucideIcon;
  children: ReactNode;
  delay?: number;
}

const ResultCard = ({ title, icon: Icon, children, delay = 0 }: ResultCardProps) => {
  return (
    <div 
      className="card-gradient rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300 animate-slide-up overflow-hidden"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
            <Icon className="w-5 h-5 text-primary" />
          </div>
          <h3 className="text-lg font-heading font-semibold text-foreground">
            {title}
          </h3>
        </div>
        <div className="text-muted-foreground leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
};

export default ResultCard;
