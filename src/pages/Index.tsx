import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, FileText, Shield, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import FileUpload from "@/components/FileUpload";
import LoadingSpinner from "@/components/LoadingSpinner";
import { analyzeDocument, AnalysisResult } from "@/services/api";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>("");
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setError("");
  };

  const handleClearFile = () => {
    setSelectedFile(null);
    setError("");
  };

  const handleAnalyze = async () => {
    if (!selectedFile) {
      setError("Please select a file to analyze");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const result: AnalysisResult = await analyzeDocument(selectedFile);
      navigate("/results", { state: { result, fileName: selectedFile.name } });
    } catch (err) {
      const message = err instanceof Error ? err.message : "An error occurred while analyzing the document";
      setError(message);
      toast({
        title: "Analysis Failed",
        description: message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const features = [
    {
      icon: FileText,
      title: "Smart Summary",
      description: "Get key points extracted automatically"
    },
    {
      icon: Zap,
      title: "Simple Explanation",
      description: "Complex legal terms made easy to understand"
    },
    {
      icon: Shield,
      title: "Actionable Steps",
      description: "Know exactly what to do next"
    }
  ];

  return (
    <div className="min-h-screen hero-gradient">
      <Header />
      
      <main className="max-w-5xl mx-auto px-4 md:px-6 py-8 md:py-16">
        {/* Hero Section */}
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-4">
            Understand legal documents
            <br />
            <span className="text-gradient">in simple language</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Upload any legal document and get a clear summary, simplified explanation, 
            and actionable next steps in seconds.
          </p>
        </div>

        {/* Upload Section */}
        <div className="max-w-2xl mx-auto mb-12">
          {isLoading ? (
            <div className="bg-card rounded-xl shadow-card p-12 flex items-center justify-center">
              <LoadingSpinner message="Analyzing your document..." size="lg" />
            </div>
          ) : (
            <div className="animate-slide-up" style={{ animationDelay: "100ms" }}>
              <FileUpload
                onFileSelect={handleFileSelect}
                selectedFile={selectedFile}
                onClear={handleClearFile}
                error={error}
              />
              
              <div className="mt-6 flex justify-center">
                <Button
                  onClick={handleAnalyze}
                  disabled={!selectedFile}
                  size="lg"
                  className="px-8 shadow-button transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:scale-100"
                >
                  Analyze Document
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-6 animate-slide-up" style={{ animationDelay: "200ms" }}>
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="card-gradient rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300"
              style={{ animationDelay: `${300 + index * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Footer Note */}
        <p className="text-center text-sm text-muted-foreground mt-12 animate-fade-in" style={{ animationDelay: "500ms" }}>
          Your documents are processed securely and never stored.
        </p>
      </main>
    </div>
  );
};

export default Index;
