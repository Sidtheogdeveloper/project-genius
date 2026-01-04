import { supabase } from "@/integrations/supabase/client";
import { GenerateFormData, ValidateFormData, ProjectOutput } from "@/types/project";

export async function generateProjectWithAI(data: GenerateFormData): Promise<ProjectOutput> {
  const { data: result, error } = await supabase.functions.invoke('generate-project', {
    body: data
  });

  if (error) {
    console.error("Error calling generate-project:", error);
    throw new Error(error.message || "Failed to generate project");
  }

  if (result.error) {
    throw new Error(result.error);
  }

  return result as ProjectOutput;
}

export async function validateProjectWithAI(data: ValidateFormData): Promise<ProjectOutput> {
  const { data: result, error } = await supabase.functions.invoke('validate-project', {
    body: data
  });

  if (error) {
    console.error("Error calling validate-project:", error);
    throw new Error(error.message || "Failed to validate project");
  }

  if (result.error) {
    throw new Error(result.error);
  }

  return result as ProjectOutput;
}
