import { supabase } from '@/integrations/supabase/client';
import { ProjectOutput, GenerateFormData, ValidateFormData } from '@/types/project';
import type { Json } from '@/integrations/supabase/types';

export async function saveToHistory(
  mode: 'generate' | 'validate',
  inputData: GenerateFormData | ValidateFormData,
  outputData: ProjectOutput
): Promise<void> {
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    console.warn('No authenticated user, skipping history save');
    return;
  }

  const { error } = await supabase
    .from('project_history')
    .insert([{
      user_id: user.id,
      mode,
      input_data: JSON.parse(JSON.stringify(inputData)) as Json,
      output_data: JSON.parse(JSON.stringify(outputData)) as Json,
    }]);

  if (error) {
    console.error('Error saving to history:', error);
    throw new Error('Failed to save to history');
  }
}
