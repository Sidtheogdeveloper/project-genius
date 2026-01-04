import { useState } from 'react';
import { ProjectOutput as ProjectOutputType } from '@/types/project';
import { OutputSection } from './OutputSection';
import { ScoreCircle } from './ScoreCircle';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { exportProjectToPDF } from '@/lib/pdfExport';
import { toast } from 'sonner';
import {
  Target,
  Lightbulb,
  Code2,
  List,
  Sparkles,
  BarChart3,
  Award,
  TrendingUp,
  MessageCircleQuestion,
  Rocket,
  Download,
  Loader2,
  Briefcase,
  Copy,
  Check,
} from 'lucide-react';

interface ProjectOutputProps {
  output: ProjectOutputType;
}

export function ProjectOutput({ output }: ProjectOutputProps) {
  const [isExporting, setIsExporting] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyResumeDescription = async () => {
    if (output.portfolioValue?.resumeDescription) {
      try {
        await navigator.clipboard.writeText(output.portfolioValue.resumeDescription);
        setCopied(true);
        toast.success('Copied!', {
          description: 'Resume description copied to clipboard',
        });
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        toast.error('Failed to copy', {
          description: 'Please try again',
        });
      }
    }
  };

  const handleExportPDF = async () => {
    setIsExporting(true);
    try {
      await exportProjectToPDF(output);
      toast.success('PDF exported successfully!', {
        description: 'Your project analysis has been downloaded.',
      });
    } catch (error) {
      toast.error('Export failed', {
        description: 'There was an error generating the PDF. Please try again.',
      });
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Title & Export Button */}
      <div className="text-center py-8 animate-fade-in-up">
        <Badge variant="secondary" className="mb-4 gradient-hero text-primary-foreground border-0">
          Generated Project
        </Badge>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-gradient mb-6 leading-tight">
          {output.title}
        </h2>
        <Button
          onClick={handleExportPDF}
          variant="glass"
          size="default"
          disabled={isExporting}
          className="gap-2"
        >
          {isExporting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Generating PDF...
            </>
          ) : (
            <>
              <Download className="w-4 h-4" />
              Export as PDF
            </>
          )}
        </Button>
      </div>

      {/* Problem Statement */}
      <OutputSection number="1️⃣" title="Problem Statement" icon={<Target className="w-5 h-5" />} delay={50}>
        <p className="text-muted-foreground leading-relaxed">{output.problemStatement}</p>
      </OutputSection>

      {/* Proposed Solution */}
      <OutputSection number="2️⃣" title="Proposed Solution" icon={<Lightbulb className="w-5 h-5" />} delay={100}>
        <p className="text-muted-foreground leading-relaxed">{output.proposedSolution}</p>
      </OutputSection>

      {/* Tech Stack */}
      <OutputSection number="3️⃣" title="Tech Stack" icon={<Code2 className="w-5 h-5" />} delay={150}>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <TechCategory label="Frontend" items={output.techStack.frontend} />
          <TechCategory label="Backend" items={output.techStack.backend} />
          <TechCategory label="Database" items={output.techStack.database} />
          <TechCategory label="AI / ML Models" items={output.techStack.aiModels} />
          <TechCategory label="APIs / Tools" items={output.techStack.apis} />
        </div>
      </OutputSection>

      {/* Core Features */}
      <OutputSection number="4️⃣" title="Core Features" icon={<List className="w-5 h-5" />} delay={200}>
        <ul className="space-y-2">
          {output.coreFeatures.map((feature, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-lg gradient-hero text-primary-foreground flex items-center justify-center text-xs font-medium flex-shrink-0 mt-0.5 shadow-soft">
                {index + 1}
              </span>
              <span className="text-muted-foreground">{feature}</span>
            </li>
          ))}
        </ul>
      </OutputSection>

      {/* Innovation */}
      <OutputSection number="5️⃣" title="Innovation / Uniqueness" icon={<Sparkles className="w-5 h-5" />} delay={250}>
        <p className="text-muted-foreground leading-relaxed">{output.innovation}</p>
      </OutputSection>

      {/* Feasibility */}
      <OutputSection number="6️⃣" title="Feasibility Analysis" icon={<BarChart3 className="w-5 h-5" />} delay={300}>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-3">
            <FeasibilityItem label="Time Feasibility" value={output.feasibility.time} />
            <FeasibilityItem label="Skill Feasibility" value={output.feasibility.skill} />
            <FeasibilityItem label="Resource Feasibility" value={output.feasibility.resource} />
          </div>
          <div className="flex items-center justify-center">
            <div className="text-center p-4 rounded-xl glass">
              <p className="text-sm text-muted-foreground mb-2">Overall Risk Level</p>
              <Badge 
                variant="secondary"
                className={
                  output.feasibility.riskLevel === 'Low' 
                    ? 'bg-score-excellent/10 text-score-excellent border-score-excellent/20' 
                    : output.feasibility.riskLevel === 'Medium'
                    ? 'bg-score-average/10 text-score-average border-score-average/20'
                    : 'bg-score-poor/10 text-score-poor border-score-poor/20'
                }
              >
                {output.feasibility.riskLevel} Risk
              </Badge>
            </div>
          </div>
        </div>
      </OutputSection>

      {/* Evaluation Scores */}
      <OutputSection number="7️⃣" title="Hackathon / Evaluation Perspective" icon={<Award className="w-5 h-5" />} delay={350}>
        <div className="flex flex-wrap justify-center gap-6 mb-4">
          <ScoreCircle score={output.evaluation.problemRelevance} label="Problem Relevance" />
          <ScoreCircle score={output.evaluation.technicalDepth} label="Technical Depth" />
          <ScoreCircle score={output.evaluation.innovation} label="Innovation" />
          <ScoreCircle score={output.evaluation.presentationPotential} label="Presentation" />
        </div>
        <div className="text-center p-4 rounded-xl glass">
          <p className="text-sm text-muted-foreground mb-1">Overall Impression</p>
          <p className="font-display font-medium">{output.evaluation.overallImpression}</p>
        </div>
      </OutputSection>

      {/* Improvements */}
      <OutputSection number="8️⃣" title="Improvement Suggestions" icon={<TrendingUp className="w-5 h-5" />} delay={400}>
        <ul className="space-y-3">
          {output.improvements.map((improvement, index) => (
            <li key={index} className="flex items-start gap-3 p-3 rounded-xl glass border border-border/50">
              <span className="text-primary font-medium">💡</span>
              <span className="text-muted-foreground">{improvement}</span>
            </li>
          ))}
        </ul>
      </OutputSection>

      {/* Viva Questions */}
      <OutputSection number="9️⃣" title="Viva / Interview Questions" icon={<MessageCircleQuestion className="w-5 h-5" />} delay={450} defaultOpen={false}>
        <div className="space-y-6">
          <QuestionCategory title="Basic Questions" questions={output.vivaQuestions.basic} />
          <QuestionCategory title="Intermediate Questions" questions={output.vivaQuestions.intermediate} />
          <QuestionCategory title="Advanced Questions" questions={output.vivaQuestions.advanced} />
        </div>
      </OutputSection>

      {/* Portfolio Value */}
      {output.portfolioValue && (
        <OutputSection number="11" title="Portfolio Value" icon={<Briefcase className="w-5 h-5" />} delay={550}>
          <div className="space-y-4">
            <div>
              <p className="text-sm font-display font-medium text-foreground mb-2">Skills Demonstrated</p>
              <div className="flex flex-wrap gap-1.5">
                {output.portfolioValue.skillsDemonstrated.map((skill) => (
                  <Badge key={skill} variant="outline" className="text-xs border-primary/20 text-primary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-display font-medium text-foreground mb-2">Industry Relevance</p>
              <p className="text-muted-foreground text-sm leading-relaxed">{output.portfolioValue.industryRelevance}</p>
            </div>
            <div>
              <p className="text-sm font-display font-medium text-foreground mb-2">Interview Talking Points</p>
              <ul className="space-y-1.5">
                {output.portfolioValue.interviewTalkingPoints.map((point, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="text-primary font-medium">•</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-3 rounded-xl glass border border-border/50">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-display font-medium text-foreground">Resume Description</p>
                <Button
                  onClick={copyResumeDescription}
                  variant="ghost"
                  size="sm"
                  className="h-7 gap-1.5 text-xs"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </Button>
              </div>
              <p className="text-sm text-muted-foreground italic">{output.portfolioValue.resumeDescription}</p>
            </div>
          </div>
        </OutputSection>
      )}

      {/* Extensions */}
      <OutputSection number="12" title="Extensions & Future Scope" icon={<Rocket className="w-5 h-5" />} delay={600}>
        <div className="grid gap-4 md:grid-cols-3">
          <ExtensionCard title="Final Year Project" content={output.extensions.finalYear} emoji="🎓" />
          <ExtensionCard title="Startup Idea" content={output.extensions.startup} emoji="🚀" />
          <ExtensionCard title="Research Paper" content={output.extensions.research} emoji="📄" />
        </div>
      </OutputSection>
    </div>
  );
}

function TechCategory({ label, items }: { label: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div className="space-y-2">
      <p className="text-sm font-display font-medium text-foreground">{label}</p>
      <div className="flex flex-wrap gap-1.5">
        {items.map((item) => (
          <Badge key={item} variant="outline" className="text-xs border-primary/20 text-primary">
            {item}
          </Badge>
        ))}
      </div>
    </div>
  );
}

function FeasibilityItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-start gap-4 p-2 rounded-lg hover:bg-muted/30 transition-colors">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-medium text-right">{value}</span>
    </div>
  );
}

function QuestionCategory({ title, questions }: { title: string; questions: { question: string; hint: string }[] }) {
  return (
    <div>
      <h4 className="font-display font-medium text-foreground mb-3">{title}</h4>
      <div className="space-y-3">
        {questions.map((q, index) => (
          <div key={index} className="p-3 rounded-xl glass border border-border/50">
            <p className="text-sm font-medium text-foreground mb-1">Q: {q.question}</p>
            <p className="text-xs text-muted-foreground">💡 Hint: {q.hint}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ExtensionCard({ title, content, emoji }: { title: string; content: string; emoji: string }) {
  return (
    <div className="p-4 rounded-xl glass border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-soft">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-lg">{emoji}</span>
        <h4 className="font-display font-medium text-foreground text-sm">{title}</h4>
      </div>
      <p className="text-xs text-muted-foreground leading-relaxed">{content}</p>
    </div>
  );
}