import { Mode } from '@/types/project';
import { Lightbulb, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ModeToggleProps {
  mode: Mode;
  onModeChange: (mode: Mode) => void;
}

export function ModeToggle({ mode, onModeChange }: ModeToggleProps) {
  return (
    <div className="flex rounded-full glass p-1 gap-1">
      <button
        onClick={() => onModeChange('generate')}
        className={cn(
          "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
          mode === 'generate'
            ? "gradient-hero text-primary-foreground shadow-soft"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        <Lightbulb className="w-4 h-4" />
        <span className="hidden sm:inline">Generate</span>
      </button>
      <button
        onClick={() => onModeChange('validate')}
        className={cn(
          "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
          mode === 'validate'
            ? "gradient-hero text-primary-foreground shadow-soft"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        <CheckCircle2 className="w-4 h-4" />
        <span className="hidden sm:inline">Validate</span>
      </button>
    </div>
  );
}