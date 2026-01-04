import { cn } from '@/lib/utils';

interface ScoreCircleProps {
  score: number;
  maxScore?: number;
  label: string;
  size?: 'sm' | 'md' | 'lg';
}

export function ScoreCircle({ score, maxScore = 10, label, size = 'md' }: ScoreCircleProps) {
  const percentage = (score / maxScore) * 100;
  const radius = size === 'sm' ? 28 : size === 'md' ? 36 : 44;
  const strokeWidth = size === 'sm' ? 4 : size === 'md' ? 5 : 6;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const getColor = () => {
    if (percentage >= 80) return 'text-score-excellent';
    if (percentage >= 60) return 'text-score-good';
    if (percentage >= 40) return 'text-score-average';
    return 'text-score-poor';
  };

  const dimensions = size === 'sm' ? 72 : size === 'md' ? 88 : 104;
  const fontSize = size === 'sm' ? 'text-lg' : size === 'md' ? 'text-xl' : 'text-2xl';

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: dimensions, height: dimensions }}>
        <svg
          className="transform -rotate-90"
          width={dimensions}
          height={dimensions}
        >
          <circle
            cx={dimensions / 2}
            cy={dimensions / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-muted"
          />
          <circle
            cx={dimensions / 2}
            cy={dimensions / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className={cn("transition-all duration-1000 ease-out", getColor())}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={cn("font-bold", fontSize, getColor())}>
            {score}
          </span>
        </div>
      </div>
      <span className="text-xs text-muted-foreground text-center max-w-[80px] leading-tight">
        {label}
      </span>
    </div>
  );
}
