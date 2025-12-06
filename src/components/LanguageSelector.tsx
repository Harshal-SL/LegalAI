import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Globe } from "lucide-react";

interface LanguageSelectorProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

const languages = [
  { code: "English", label: "English", native: "English" },
  { code: "Hindi", label: "Hindi", native: "हिंदी" },
  { code: "Telugu", label: "Telugu", native: "తెలుగు" },
  { code: "Tamil", label: "Tamil", native: "தமிழ்" },
  { code: "Kannada", label: "Kannada", native: "ಕನ್ನಡ" },
];

const LanguageSelector = ({ value, onChange, disabled }: LanguageSelectorProps) => {
  return (
    <div className="flex items-center gap-2">
      <Globe className="w-4 h-4 text-muted-foreground" />
      <Select value={value} onValueChange={onChange} disabled={disabled}>
        <SelectTrigger className="w-[180px] bg-card border-border">
          <SelectValue placeholder="Select language" />
        </SelectTrigger>
        <SelectContent>
          {languages.map((lang) => (
            <SelectItem key={lang.code} value={lang.code}>
              <span className="flex items-center gap-2">
                <span>{lang.label}</span>
                <span className="text-muted-foreground text-xs">({lang.native})</span>
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};

export default LanguageSelector;
