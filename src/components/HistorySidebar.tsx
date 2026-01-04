import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { ProjectOutput } from '@/types/project';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { History, Sparkles, GraduationCap, Trash2, ChevronRight, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { useToast } from '@/hooks/use-toast';

interface HistoryItem {
  id: string;
  mode: 'generate' | 'validate';
  input_data: Record<string, unknown>;
  output_data: ProjectOutput;
  created_at: string;
}

interface HistorySidebarProps {
  onSelectHistory: (output: ProjectOutput) => void;
}

export function HistorySidebar({ onSelectHistory }: HistorySidebarProps) {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useAuth();
  const { toast } = useToast();

  const fetchHistory = async () => {
    if (!user) return;
    
    setIsLoading(true);
    const { data, error } = await supabase
      .from('project_history')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50);

    if (error) {
      console.error('Error fetching history:', error);
    } else if (data) {
      setHistory(data as unknown as HistoryItem[]);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchHistory();
  }, [user]);

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    
    const { error } = await supabase
      .from('project_history')
      .delete()
      .eq('id', id);

    if (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete history item.',
        variant: 'destructive',
      });
    } else {
      setHistory(history.filter(item => item.id !== id));
      toast({
        title: 'Deleted',
        description: 'History item removed.',
      });
    }
  };

  if (isLoading) {
    return (
      <div className="p-6 text-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-sm text-muted-foreground mt-3">Loading history...</p>
      </div>
    );
  }

  if (history.length === 0) {
    return (
      <div className="p-8 text-center">
        <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center mx-auto mb-4 border border-border/50">
          <History className="w-7 h-7 text-muted-foreground" />
        </div>
        <p className="text-sm font-display font-semibold text-foreground">No history yet</p>
        <p className="text-xs text-muted-foreground mt-2 leading-relaxed max-w-[200px] mx-auto">
          Generate or validate a project to see your analyses here
        </p>
      </div>
    );
  }

  return (
    <ScrollArea className="h-[500px]">
      <div className="p-3 space-y-2">
        {history.map((item, index) => (
          <div
            key={item.id}
            onClick={() => onSelectHistory(item.output_data)}
            className="group p-4 rounded-xl bg-card/50 border border-border/50 hover:border-primary/50 hover:bg-card hover:shadow-soft transition-all cursor-pointer animate-fade-in-up"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-start gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 shadow-soft ${
                item.mode === 'generate' 
                  ? 'gradient-hero text-primary-foreground' 
                  : 'bg-secondary text-secondary-foreground'
              }`}>
                {item.mode === 'generate' ? (
                  <Sparkles className="w-5 h-5" />
                ) : (
                  <GraduationCap className="w-5 h-5" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-display font-semibold text-foreground line-clamp-2 leading-snug group-hover:text-primary transition-colors">
                  {item.output_data.title}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <span className={`text-[10px] font-medium uppercase tracking-wider px-2 py-0.5 rounded-full ${
                    item.mode === 'generate'
                      ? 'bg-primary/10 text-primary'
                      : 'bg-secondary text-secondary-foreground'
                  }`}>
                    {item.mode}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    {formatDistanceToNow(new Date(item.created_at), { addSuffix: true })}
                  </span>
                </div>
              </div>
              <div className="flex flex-col items-center gap-1 flex-shrink-0">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                  onClick={(e) => handleDelete(item.id, e)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
                <ChevronRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}

export function useHistoryRefresh() {
  const [refreshKey, setRefreshKey] = useState(0);
  const triggerRefresh = () => setRefreshKey(prev => prev + 1);
  return { refreshKey, triggerRefresh };
}
