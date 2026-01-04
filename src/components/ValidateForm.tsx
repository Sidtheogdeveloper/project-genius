import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, X } from 'lucide-react';
import { Domain, ValidateFormData } from '@/types/project';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const DOMAINS: Domain[] = ['ML', 'AI', 'DBMS', 'CN', 'OS', 'Cybersecurity', 'Web', 'IoT', 'AR/VR', 'Blockchain', 'Cloud Computing'];

interface ValidateFormProps {
  onSubmit: (data: ValidateFormData) => void;
  isLoading: boolean;
}

export function ValidateForm({ onSubmit, isLoading }: ValidateFormProps) {
  const [ideaDescription, setIdeaDescription] = useState('');
  const [intendedDomain, setIntendedDomain] = useState<Domain>('Web');
  const [techStack, setTechStack] = useState<string[]>([]);
  const [techInput, setTechInput] = useState('');
  const [teamSize, setTeamSize] = useState<string>('');
  const [timeConstraint, setTimeConstraint] = useState('');

  const addTech = (tech: string) => {
    if (tech && !techStack.includes(tech)) {
      setTechStack([...techStack, tech]);
    }
    setTechInput('');
  };

  const removeTech = (tech: string) => {
    setTechStack(techStack.filter(t => t !== tech));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ideaDescription.trim()) return;
    
    onSubmit({
      ideaDescription,
      intendedDomain,
      techStack,
      teamSize: teamSize ? parseInt(teamSize) : undefined,
      timeConstraint: timeConstraint || undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="idea">Project / Hackathon Idea Description *</Label>
        <Textarea
          id="idea"
          value={ideaDescription}
          onChange={(e) => setIdeaDescription(e.target.value)}
          placeholder="Describe your project idea in detail. Include the problem you're solving, your approach, and any unique features..."
          className="min-h-[140px] resize-none"
          required
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="domain">Intended Domain</Label>
          <Select value={intendedDomain} onValueChange={(v) => setIntendedDomain(v as Domain)}>
            <SelectTrigger>
              <SelectValue placeholder="Select domain" />
            </SelectTrigger>
            <SelectContent>
              {DOMAINS.map((d) => (
                <SelectItem key={d} value={d}>{d}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Tech Stack</Label>
          <div className="flex gap-2">
            <Input
              value={techInput}
              onChange={(e) => setTechInput(e.target.value)}
              placeholder="Add technology..."
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addTech(techInput);
                }
              }}
            />
            <Button
              type="button"
              variant="secondary"
              onClick={() => addTech(techInput)}
            >
              Add
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="teamSize">Team Size (Optional)</Label>
          <Input
            id="teamSize"
            type="number"
            min="1"
            max="10"
            value={teamSize}
            onChange={(e) => setTeamSize(e.target.value)}
            placeholder="e.g., 3"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="time">Time Constraint (Optional)</Label>
          <Input
            id="time"
            value={timeConstraint}
            onChange={(e) => setTimeConstraint(e.target.value)}
            placeholder="e.g., 24-hour hackathon, 2-month project"
          />
        </div>
      </div>

      {techStack.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {techStack.map((tech) => (
            <Badge key={tech} variant="secondary" className="pl-3 pr-1.5 py-1.5 gap-1">
              {tech}
              <button
                type="button"
                onClick={() => removeTech(tech)}
                className="ml-1 hover:bg-muted rounded p-0.5"
              >
                <X className="w-3 h-3" />
              </button>
            </Badge>
          ))}
        </div>
      )}

      <Button 
        type="submit" 
        variant="hero" 
        size="lg" 
        className="w-full" 
        disabled={isLoading || !ideaDescription.trim()}
      >
        <CheckCircle className="w-5 h-5" />
        {isLoading ? 'Analyzing...' : 'Validate & Improve Idea'}
      </Button>
    </form>
  );
}
