import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Sparkles, X } from 'lucide-react';
import { Domain, Difficulty, AcademicLevel, GenerateFormData } from '@/types/project';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const DOMAINS: Domain[] = ['ML', 'AI', 'DBMS', 'CN', 'OS', 'Cybersecurity', 'Web', 'IoT', 'AR/VR', 'Blockchain', 'Cloud Computing'];
const DIFFICULTIES: Difficulty[] = ['Easy', 'Medium', 'Hard'];
const ACADEMIC_LEVELS: AcademicLevel[] = ['Diploma', 'Undergraduate', 'Final Year', 'Post Graduate', 'Industry Grade'];

const POPULAR_TECH = ['Python', 'JavaScript', 'React', 'Node.js', 'TensorFlow', 'PyTorch', 'SQL', 'MongoDB', 'Neo4j', 'Docker', 'AWS', 'Firebase'];

interface GenerateFormProps {
  onSubmit: (data: GenerateFormData) => void;
  isLoading: boolean;
}

export function GenerateForm({ onSubmit, isLoading }: GenerateFormProps) {
  const [domain, setDomain] = useState<Domain>('Web');
  const [difficulty, setDifficulty] = useState<Difficulty>('Medium');
  const [academicLevel, setAcademicLevel] = useState<AcademicLevel>('Undergraduate');
  const [technologies, setTechnologies] = useState<string[]>([]);
  const [techInput, setTechInput] = useState('');
  const [useCasePreference, setUseCasePreference] = useState('');

  const addTechnology = (tech: string) => {
    if (tech && !technologies.includes(tech)) {
      setTechnologies([...technologies, tech]);
    }
    setTechInput('');
  };

  const removeTechnology = (tech: string) => {
    setTechnologies(technologies.filter(t => t !== tech));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      domain,
      difficulty,
      technologies,
      academicLevel,
      useCasePreference: useCasePreference || undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="domain">Domain</Label>
          <Select value={domain} onValueChange={(v) => setDomain(v as Domain)}>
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
          <Label htmlFor="difficulty">Difficulty Level</Label>
          <Select value={difficulty} onValueChange={(v) => setDifficulty(v as Difficulty)}>
            <SelectTrigger>
              <SelectValue placeholder="Select difficulty" />
            </SelectTrigger>
            <SelectContent>
              {DIFFICULTIES.map((d) => (
                <SelectItem key={d} value={d}>{d}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="academicLevel">Academic Level</Label>
          <Select value={academicLevel} onValueChange={(v) => setAcademicLevel(v as AcademicLevel)}>
            <SelectTrigger>
              <SelectValue placeholder="Select level" />
            </SelectTrigger>
            <SelectContent>
              {ACADEMIC_LEVELS.map((level) => (
                <SelectItem key={level} value={level}>{level}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Technologies / Tools</Label>
          <div className="flex gap-2">
            <Input
              value={techInput}
              onChange={(e) => setTechInput(e.target.value)}
              placeholder="Add technology..."
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addTechnology(techInput);
                }
              }}
            />
            <Button
              type="button"
              variant="secondary"
              onClick={() => addTechnology(techInput)}
            >
              Add
            </Button>
          </div>
        </div>
      </div>

      {technologies.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <Badge key={tech} variant="secondary" className="pl-3 pr-1.5 py-1.5 gap-1">
              {tech}
              <button
                type="button"
                onClick={() => removeTechnology(tech)}
                className="ml-1 hover:bg-muted rounded p-0.5"
              >
                <X className="w-3 h-3" />
              </button>
            </Badge>
          ))}
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        <span className="text-sm text-muted-foreground">Popular:</span>
        {POPULAR_TECH.filter(t => !technologies.includes(t)).slice(0, 6).map((tech) => (
          <button
            key={tech}
            type="button"
            onClick={() => addTechnology(tech)}
            className="text-xs px-2.5 py-1 rounded-md bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground transition-colors"
          >
            + {tech}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        <Label htmlFor="useCase">Use Case Preference (Optional)</Label>
        <Textarea
          id="useCase"
          value={useCasePreference}
          onChange={(e) => setUseCasePreference(e.target.value)}
          placeholder="E.g., Healthcare, Education, E-commerce, Social Impact..."
          className="min-h-[80px] resize-none"
        />
      </div>

      <Button type="submit" variant="hero" size="lg" className="w-full" disabled={isLoading}>
        <Sparkles className="w-5 h-5" />
        {isLoading ? 'Generating...' : 'Generate Project Idea'}
      </Button>
    </form>
  );
}
