import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FileText, MessageSquare, ListChecks, ArrowLeft, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import ResultCard from "@/components/ResultCard";
import LanguageSelector from "@/components/LanguageSelector";
import LoadingSpinner from "@/components/LoadingSpinner";
import { AnalysisResult, TranslatedResult, translateResults } from "@/services/api";
import { useToast } from "@/hooks/use-toast";

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { result, fileName } = (location.state as { result: AnalysisResult; fileName: string }) || {};
  
  const [language, setLanguage] = useState("English");
  const [translatedResult, setTranslatedResult] = useState<TranslatedResult | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);

  useEffect(() => {
    if (!result) {
      navigate("/");
      return;
    }
    
    setTranslatedResult({
      ...result,
      language: "English"
    });
  }, [result, navigate]);

  const handleLanguageChange = async (newLang: string) => {
    if (!result) return;
    
    setLanguage(newLang);
    setIsTranslating(true);

    try {
      const translated = await translateResults(result, newLang);
      setTranslatedResult(translated);
      toast({
        title: "Translation Complete",
        description: `Content translated to ${newLang}`,
      });
    } catch (error) {
      console.error("Translation failed:", error);
      const errorMessage = error instanceof Error ? error.message : "Translation failed. Please try again.";
      toast({
        title: "Translation Failed",
        description: errorMessage,
        variant: "destructive",
      });
      // Revert to previous language on error
      setLanguage(translatedResult?.language || "English");
    } finally {
      setIsTranslating(false);
    }
  };

  const handleAnalyzeAnother = () => {
    navigate("/");
  };

  if (!result || !translatedResult) {
    return (
      <div className="min-h-screen hero-gradient flex items-center justify-center">
        <LoadingSpinner message="Loading results..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen hero-gradient">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 md:px-6 py-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8 animate-fade-in">
          <div>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-2">
              Analysis Results
            </h2>
            <p className="text-muted-foreground">
              <span className="font-medium">{fileName}</span>
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <LanguageSelector
              value={language}
              onChange={handleLanguageChange}
              disabled={isTranslating}
            />
          </div>
        </div>

        {/* Translation Loading Overlay */}
        {isTranslating && (
          <div className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-card rounded-xl p-8 shadow-card">
              <LoadingSpinner message={`Translating to ${language}...`} />
            </div>
          </div>
        )}

        {/* Results Cards */}
        <div className="space-y-6 mb-8">
          <ResultCard 
            title="Summary" 
            icon={FileText} 
            delay={0}
            contentText={translatedResult.summary}
          >
            <p className="whitespace-pre-wrap">{translatedResult.summary}</p>
          </ResultCard>

          <ResultCard 
            title="Simplified Explanation" 
            icon={MessageSquare} 
            delay={100}
            contentText={translatedResult.explanation}
          >
            <div className="whitespace-pre-wrap">{translatedResult.explanation}</div>
          </ResultCard>

          <ResultCard 
            title="Next Steps" 
            icon={ListChecks} 
            delay={200}
            contentText={translatedResult.actions.join('. ')}
          >
            <ul className="space-y-3">
              {translatedResult.actions.map((action, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>{action}</span>
                </li>
              ))}
            </ul>
          </ResultCard>
        </div>

        {/* Action Button */}
        <div className="flex justify-center animate-slide-up" style={{ animationDelay: "300ms" }}>
          <Button
            onClick={handleAnalyzeAnother}
            variant="outline"
            size="lg"
            className="px-8"
          >
            <ArrowLeft className="mr-2 w-5 h-5" />
            Analyze another document
          </Button>
        </div>
      </main>
    </div>
  );
};

export default Results;
