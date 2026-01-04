import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { ideaDescription, intendedDomain, techStack, teamSize, timeConstraint } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      console.error("LOVABLE_API_KEY is not configured");
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    console.log("Validating project:", { intendedDomain, techStack, teamSize, timeConstraint });

    const systemPrompt = `You are an expert academic mentor and project evaluator. Analyze and validate student project ideas critically but constructively. Provide honest, actionable feedback to help students improve their projects.

IMPORTANT GUIDELINES:
1. Be honest with scores - don't inflate ratings
2. Provide specific, actionable improvements
3. Consider feasibility based on team size and time
4. Generate comprehensive viva questions covering all difficulty levels
5. Suggest extensions that add real value`;

    const userPrompt = `Evaluate this project idea:

Project Description: ${ideaDescription}

Context:
- Domain: ${intendedDomain}
- Tech Stack: ${techStack.join(', ')}
${teamSize ? `- Team Size: ${teamSize} members` : ''}
${timeConstraint ? `- Time Constraint: ${timeConstraint}` : ''}

Provide a comprehensive analysis with realistic scores and constructive feedback.`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        tools: [{
          type: "function",
          function: {
            name: "output_validation",
            description: "Output the complete project validation analysis",
            parameters: {
              type: "object",
              properties: {
                title: { type: "string", description: "Refined/suggested project title" },
                problemStatement: { type: "string", description: "Clarified problem statement based on the idea" },
                proposedSolution: { type: "string", description: "Refined solution approach with improvements" },
                techStack: {
                  type: "object",
                  properties: {
                    frontend: { type: "array", items: { type: "string" } },
                    backend: { type: "array", items: { type: "string" } },
                    database: { type: "array", items: { type: "string" } },
                    aiModels: { type: "array", items: { type: "string" } },
                    apis: { type: "array", items: { type: "string" } }
                  },
                  required: ["frontend", "backend", "database", "aiModels", "apis"]
                },
                coreFeatures: { 
                  type: "array", 
                  items: { type: "string" },
                  description: "Suggested core features for the project"
                },
                innovation: { type: "string", description: "Assessment of innovation and uniqueness" },
                feasibility: {
                  type: "object",
                  properties: {
                    time: { type: "string", description: "Realistic time estimate" },
                    skill: { type: "string", description: "Required skills assessment" },
                    resource: { type: "string", description: "Resource requirements" },
                    riskLevel: { type: "string", enum: ["Low", "Medium", "High"] }
                  },
                  required: ["time", "skill", "resource", "riskLevel"]
                },
                evaluation: {
                  type: "object",
                  properties: {
                    problemRelevance: { type: "number", minimum: 1, maximum: 10 },
                    technicalDepth: { type: "number", minimum: 1, maximum: 10 },
                    innovation: { type: "number", minimum: 1, maximum: 10 },
                    presentationPotential: { type: "number", minimum: 1, maximum: 10 },
                    overallImpression: { type: "string", description: "Honest overall assessment with strengths and weaknesses" }
                  },
                  required: ["problemRelevance", "technicalDepth", "innovation", "presentationPotential", "overallImpression"]
                },
                improvements: { 
                  type: "array", 
                  items: { type: "string" },
                  description: "Specific, actionable improvements for the project"
                },
                vivaQuestions: {
                  type: "object",
                  properties: {
                    basic: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          question: { type: "string" },
                          hint: { type: "string" }
                        },
                        required: ["question", "hint"]
                      }
                    },
                    intermediate: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          question: { type: "string" },
                          hint: { type: "string" }
                        },
                        required: ["question", "hint"]
                      }
                    },
                    advanced: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          question: { type: "string" },
                          hint: { type: "string" }
                        },
                        required: ["question", "hint"]
                      }
                    }
                  },
                  required: ["basic", "intermediate", "advanced"]
                },
                extensions: {
                  type: "object",
                  properties: {
                    finalYear: { type: "string", description: "How to extend for final year project" },
                    startup: { type: "string", description: "Commercial/startup potential" },
                    research: { type: "string", description: "Research opportunities" }
                  },
                  required: ["finalYear", "startup", "research"]
                },
                portfolioValue: {
                  type: "object",
                  properties: {
                    skillsDemonstrated: { type: "array", items: { type: "string" }, description: "4-6 key technical skills this project demonstrates" },
                    industryRelevance: { type: "string", description: "How this project relates to industry needs and job market (2-3 sentences)" },
                    interviewTalkingPoints: { type: "array", items: { type: "string" }, description: "4-5 specific points to discuss in job interviews" },
                    resumeDescription: { type: "string", description: "A concise, impactful one-line description for resume/LinkedIn (under 200 characters)" }
                  },
                  required: ["skillsDemonstrated", "industryRelevance", "interviewTalkingPoints", "resumeDescription"]
                }
              },
              required: ["title", "problemStatement", "proposedSolution", "techStack", "coreFeatures", "innovation", "feasibility", "evaluation", "improvements", "vivaQuestions", "extensions", "portfolioValue"]
            }
          }
        }],
        tool_choice: { type: "function", function: { name: "output_validation" } }
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "AI usage credits depleted. Please add credits to continue." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      throw new Error(`AI gateway error: ${response.status}`);
    }

    const data = await response.json();
    console.log("AI validation response received");
    
    const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];
    if (!toolCall || toolCall.function.name !== "output_validation") {
      console.error("Unexpected response format:", data);
      throw new Error("Invalid response format from AI");
    }

    const validationOutput = JSON.parse(toolCall.function.arguments);
    console.log("Validation complete:", validationOutput.title);

    return new Response(JSON.stringify(validationOutput), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error in validate-project:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to validate project";
    return new Response(JSON.stringify({ error: errorMessage }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
