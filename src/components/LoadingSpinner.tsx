import { Scale } from "lucide-react";

interface LoadingSpinnerProps {
  message?: string;
  size?: "sm" | "md" | "lg";
}

const LoadingSpinner = ({ message = "Analyzing document...", size = "md" }: LoadingSpinnerProps) => {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-16 h-16"
  };

  const textClasses = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg"
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className="relative">
        <div className={`${sizeClasses[size]} animate-spin-slow`}>
          <Scale className="w-full h-full text-primary" />
        </div>
        <div className="absolute inset-0 animate-pulse-soft">
          <div className="w-full h-full rounded-full bg-primary/10" />
        </div>
      </div>
      <p className={`${textClasses[size]} text-muted-foreground font-medium animate-pulse-soft`}>
        {message}
      </p>
    </div>
  );
};

export default LoadingSpinner;
