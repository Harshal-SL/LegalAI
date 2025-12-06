import { ReactNode, useState, useRef, useEffect } from "react";
import { LucideIcon, Volume2, VolumeX, Pause } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ResultCardProps {
  title: string;
  icon: LucideIcon;
  children: ReactNode;
  delay?: number;
  contentText?: string;
}

const ResultCard = ({ title, icon: Icon, children, delay = 0, contentText }: ResultCardProps) => {
  const [isReading, setIsReading] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    return () => {
      // Cleanup: stop speech when component unmounts
      if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleReadAloud = () => {
    if (!contentText) return;

    // If already reading, stop it
    if (isReading) {
      window.speechSynthesis.cancel();
      setIsReading(false);
      setIsPaused(false);
      return;
    }

    // If paused, resume
    if (isPaused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
      setIsReading(true);
      return;
    }

    // Start new speech
    const utterance = new SpeechSynthesisUtterance(contentText);
    utteranceRef.current = utterance;

    // Configure speech parameters
    utterance.rate = 0.9; // Slightly slower for better clarity
    utterance.pitch = 1;
    utterance.volume = 1;

    // Event handlers
    utterance.onstart = () => {
      setIsReading(true);
      setIsPaused(false);
    };

    utterance.onend = () => {
      setIsReading(false);
      setIsPaused(false);
    };

    utterance.onerror = (event) => {
      console.error('Speech synthesis error:', event);
      setIsReading(false);
      setIsPaused(false);
    };

    // Start speaking
    window.speechSynthesis.speak(utterance);
  };

  const handlePauseResume = () => {
    if (isPaused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
    } else {
      window.speechSynthesis.pause();
      setIsPaused(true);
    }
  };

  return (
    <div 
      className="card-gradient rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300 animate-slide-up overflow-hidden"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="p-6">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
              <Icon className="w-5 h-5 text-primary" />
            </div>
            <h3 className="text-lg font-heading font-semibold text-foreground">
              {title}
            </h3>
          </div>
          
          {contentText && (
            <div className="flex items-center gap-2">
              {isReading && !isPaused && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handlePauseResume}
                  className="h-9 w-9 p-0"
                  title="Pause"
                >
                  <Pause className="w-4 h-4" />
                </Button>
              )}
              <Button
                variant={isReading ? "default" : "ghost"}
                size="sm"
                onClick={handleReadAloud}
                className="h-9 w-9 p-0"
                title={isReading ? "Stop reading" : "Read aloud"}
              >
                {isReading ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </Button>
            </div>
          )}
        </div>
        <div className="text-muted-foreground leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
};

export default ResultCard;
