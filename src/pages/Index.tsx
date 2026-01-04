import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mode, ProjectOutput as ProjectOutputType, GenerateFormData, ValidateFormData } from '@/types/project';
import { ModeToggle } from '@/components/ModeToggle';
import { ThemeToggle } from '@/components/ThemeToggle';
import { GenerateForm } from '@/components/GenerateForm';
import { ValidateForm } from '@/components/ValidateForm';
import { ProjectOutput } from '@/components/ProjectOutput';
import { HistorySidebar } from '@/components/HistorySidebar';
import { ProjectChat } from '@/components/ProjectChat';
import { generateProjectWithAI, validateProjectWithAI } from '@/lib/aiGenerator';
import { saveToHistory } from '@/lib/historyService';
import { useAuth } from '@/hooks/useAuth';
import { GraduationCap, Sparkles, Code2, Rocket, History, LogOut, User, Loader2, MessageSquare, Zap } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

const Index = () => {
  const [mode, setMode] = useState<Mode>('generate');
  const [isLoading, setIsLoading] = useState(false);
  const [output, setOutput] = useState<ProjectOutputType | null>(null);
  const [historyKey, setHistoryKey] = useState(0);
  const [showChat, setShowChat] = useState(false);
  const [isChatFullscreen, setIsChatFullscreen] = useState(false);
  const { toast } = useToast();
  const { user, isLoading: authLoading, signOut } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth', { replace: true });
    }
  }, [user, authLoading, navigate]);

  const handleGenerate = async (data: GenerateFormData) => {
    setIsLoading(true);
    setOutput(null);
    try {
      const result = await generateProjectWithAI(data);
      setOutput(result);
      
      try {
        await saveToHistory('generate', data, result);
        setHistoryKey(prev => prev + 1);
      } catch (historyError) {
        console.error('Failed to save to history:', historyError);
      }
      
      toast({
        title: "Project Generated!",
        description: `"${result.title}" is ready for review.`,
      });
    } catch (error) {
      console.error("Generation error:", error);
      toast({
        title: "Generation Failed",
        description: error instanceof Error ? error.message : "Failed to generate project. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleValidate = async (data: ValidateFormData) => {
    setIsLoading(true);
    setOutput(null);
    try {
      const result = await validateProjectWithAI(data);
      setOutput(result);
      
      try {
        await saveToHistory('validate', data, result);
        setHistoryKey(prev => prev + 1);
      } catch (historyError) {
        console.error('Failed to save to history:', historyError);
      }
      
      toast({
        title: "Validation Complete!",
        description: "Your project idea has been analyzed.",
      });
    } catch (error) {
      console.error("Validation error:", error);
      toast({
        title: "Validation Failed",
        description: error instanceof Error ? error.message : "Failed to validate project. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    await signOut();
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out.",
    });
  };

  const handleSelectHistory = (selectedOutput: ProjectOutputType) => {
    setOutput(selectedOutput);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="relative">
          <div className="w-16 h-16 rounded-2xl gradient-hero animate-pulse-glow" />
          <Sparkles className="absolute inset-0 m-auto w-6 h-6 text-primary-foreground" />
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 gradient-mesh pointer-events-none" />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] gradient-glow pointer-events-none opacity-50" />
      
      {/* Header */}
      <header className="relative border-b border-border/50 glass-strong sticky top-0 z-50">
        <div className="container max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-hero flex items-center justify-center shadow-glow">
              <Zap className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-display font-bold text-foreground tracking-tight">ProjectGenius</h1>
              <p className="text-xs text-muted-foreground">AI Project Advisor</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden">
                  <History className="w-4 h-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80 glass-strong">
                <SheetHeader>
                  <SheetTitle className="flex items-center gap-2 font-display">
                    <History className="w-4 h-4" />
                    History
                  </SheetTitle>
                </SheetHeader>
                <div className="mt-4">
                  <HistorySidebar key={historyKey} onSelectHistory={handleSelectHistory} />
                </div>
              </SheetContent>
            </Sheet>

            <ModeToggle mode={mode} onModeChange={setMode} />
            
            <ThemeToggle />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <User className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 glass-strong">
                <div className="px-3 py-2">
                  <p className="text-sm font-medium text-foreground truncate">{user.email}</p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-destructive focus:text-destructive">
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-16 md:py-20">
        <div className="container max-w-5xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 text-primary text-sm font-medium mb-8 shadow-soft">
            <Sparkles className="w-4 h-4" />
            AI-Powered Project Guidance
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-[1.1] tracking-tight">
            {mode === 'generate' ? (
              <>Build <span className="text-gradient">Impressive</span> Projects</>
            ) : (
              <>Validate & <span className="text-gradient">Improve</span> Your Ideas</>
            )}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
            {mode === 'generate' 
              ? 'Get AI-generated project ideas tailored to your domain, skills, and academic level. Stand out in hackathons and placements.'
              : 'Receive expert feedback on your project idea with feasibility analysis, improvement suggestions, and viva preparation.'}
          </p>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-10 mt-12">
            <StatCard icon={<Code2 className="w-5 h-5" />} value="11" label="Analysis Sections" />
            <StatCard icon={<GraduationCap className="w-5 h-5" />} value="10+" label="Domains Covered" />
            <StatCard icon={<Rocket className="w-5 h-5" />} value="15+" label="Viva Questions" />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="relative container max-w-7xl mx-auto px-4 pb-16">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* History Sidebar (Desktop) */}
          <div className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24">
              <div className="glass rounded-2xl overflow-hidden shadow-card border border-border/50">
                <div className="p-4 border-b border-border/50 gradient-hero">
                  <h3 className="font-display font-semibold text-base flex items-center gap-2 text-primary-foreground">
                    <History className="w-5 h-5" />
                    Project History
                  </h3>
                  <p className="text-xs text-primary-foreground/70 mt-1">Your recent analyses</p>
                </div>
                <HistorySidebar key={historyKey} onSelectHistory={handleSelectHistory} />
              </div>
            </div>
          </div>

          {/* Form Section */}
          <div className="lg:col-span-4">
            <div className="sticky top-24">
              <div className="glass rounded-2xl p-6 shadow-card">
                <h3 className="font-display font-semibold text-lg mb-6 text-foreground">
                  {mode === 'generate' ? 'Configure Your Project' : 'Describe Your Idea'}
                </h3>
                {mode === 'generate' ? (
                  <GenerateForm onSubmit={handleGenerate} isLoading={isLoading} />
                ) : (
                  <ValidateForm onSubmit={handleValidate} isLoading={isLoading} />
                )}
              </div>
            </div>
          </div>

          {/* Output Section */}
          <div className="lg:col-span-5">
            {isLoading ? (
              <LoadingState />
            ) : output ? (
              <div className="space-y-6">
                {/* Only the generated project content scrolls */}
                <div className="max-h-[calc(100vh-10rem)] overflow-y-auto pr-1">
                  <ProjectOutput output={output} />
                </div>

                {!showChat && (
                  <Button
                    onClick={() => setShowChat(true)}
                    className="w-full gap-2"
                    size="lg"
                    variant="hero"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Chat with AI about this project
                  </Button>
                )}

                {showChat && !isChatFullscreen && (
                  <div className="h-[600px]">
                    <ProjectChat
                      projectOutput={output}
                      onClose={() => {
                        setShowChat(false);
                        setIsChatFullscreen(false);
                      }}
                      isFullscreen={false}
                      onToggleFullscreen={() => setIsChatFullscreen(true)}
                    />
                  </div>
                )}
              </div>
            ) : (
              <EmptyState mode={mode} />
            )}
          </div>
        </div>
      </main>

      {/* Fullscreen Chat */}
      {output && showChat && isChatFullscreen && (
        <div className="fixed inset-0 z-[60] p-4 md:p-6">
          <div
            className="absolute inset-0 bg-background/60 backdrop-blur-sm"
            onClick={() => setIsChatFullscreen(false)}
          />
          <div className="relative mx-auto max-w-6xl h-[calc(100vh-3rem)] md:h-[calc(100vh-4rem)]">
            <ProjectChat
              projectOutput={output}
              onClose={() => {
                setShowChat(false);
                setIsChatFullscreen(false);
              }}
              isFullscreen
              onToggleFullscreen={() => setIsChatFullscreen(false)}
            />
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="relative border-t border-border/50 py-8">
        <div className="container max-w-5xl mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© Siddharth Madhu — Built for Engineers, Dreamers & Innovators.</p>
        </div>
      </footer>
    </div>
  );
};

function StatCard({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3 rounded-xl glass">
      <div className="w-10 h-10 rounded-lg gradient-hero flex items-center justify-center text-primary-foreground shadow-soft">
        {icon}
      </div>
      <div className="text-left">
        <p className="font-display font-bold text-foreground text-lg">{value}</p>
        <p className="text-xs text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center py-24">
      <div className="relative">
        <div className="w-20 h-20 rounded-2xl gradient-hero animate-pulse-glow" />
        <div className="absolute inset-0 flex items-center justify-center">
          <Sparkles className="w-8 h-8 text-primary-foreground animate-pulse" />
        </div>
      </div>
      <p className="mt-8 text-foreground font-display font-semibold text-lg">AI is analyzing your request...</p>
      <p className="text-sm text-muted-foreground mt-2">Generating unique insights with Gemini AI</p>
    </div>
  );
}

function EmptyState({ mode }: { mode: Mode }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="w-24 h-24 rounded-2xl glass flex items-center justify-center mb-8 animate-float">
        {mode === 'generate' ? (
          <Sparkles className="w-10 h-10 text-primary" />
        ) : (
          <GraduationCap className="w-10 h-10 text-primary" />
        )}
      </div>
      <h3 className="font-display text-xl font-semibold text-foreground mb-3">
        {mode === 'generate' ? 'Ready to Generate' : 'Ready to Validate'}
      </h3>
      <p className="text-muted-foreground max-w-sm leading-relaxed">
        {mode === 'generate' 
          ? 'Fill in the form to generate a comprehensive project idea with all 11 sections.'
          : 'Describe your project idea in the form to receive detailed feedback and improvements.'}
      </p>
    </div>
  );
}

export default Index;
