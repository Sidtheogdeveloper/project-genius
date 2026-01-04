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
    const { domain, difficulty, technologies, academicLevel, useCasePreference } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      console.error("LOVABLE_API_KEY is not configured");
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    console.log("Generating project for:", { domain, difficulty, academicLevel, technologies });

    const systemPrompt = `You are an expert academic mentor and project advisor for engineering students. Generate comprehensive, UNIQUE project ideas that are creative, practical, and impressive for hackathons and academic presentations.

IMPORTANT GUIDELINES:
1. Generate ORIGINAL, creative projects - avoid generic CRUD apps or common tutorial projects
2. Tailor complexity to the academic level (${academicLevel})
3. For ${difficulty} difficulty, adjust technical depth accordingly
4. Include realistic feasibility estimates
5. Generate practical, implementable solutions
6. Ensure projects are impressive for hackathons and placements`;

    const userPrompt = `Generate a comprehensive project idea with these requirements:
- Domain: ${domain}
- Difficulty: ${difficulty}
- Technologies the student knows: ${technologies.join(', ')}
- Academic Level: ${academicLevel}
${useCasePreference ? `- Preferred use case/theme: ${useCasePreference}` : ''}

Generate a complete project analysis with all required sections.`;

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
            name: "output_project",
            description: "Output the complete project analysis with all 11 sections",
            parameters: {
              type: "object",
              properties: {
                title: { type: "string", description: "Creative, memorable project title" },
                problemStatement: { type: "string", description: "Clear problem description (2-3 sentences)" },
                proposedSolution: { type: "string", description: "Innovative solution approach (2-3 sentences)" },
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
                  description: "4-6 core features of the project"
                },
                innovation: { type: "string", description: "What makes this project unique and innovative" },
                feasibility: {
                  type: "object",
                  properties: {
                    time: { type: "string", description: "Estimated development time" },
                    skill: { type: "string", description: "Required skill level" },
                    resource: { type: "string", description: "Resources needed" },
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
                    overallImpression: { type: "string", description: "Brief overall assessment" }
                  },
                  required: ["problemRelevance", "technicalDepth", "innovation", "presentationPotential", "overallImpression"]
                },
                improvements: { 
                  type: "array", 
                  items: { type: "string" },
                  description: "3-5 suggestions to enhance the project"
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
                    finalYear: { type: "string", description: "Extension for final year project" },
                    startup: { type: "string", description: "Potential startup/commercial application" },
                    research: { type: "string", description: "Research/publication opportunities" }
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
        tool_choice: { type: "function", function: { name: "output_project" } }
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
    console.log("AI response received successfully");
    
    const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];
    if (!toolCall || toolCall.function.name !== "output_project") {
      console.error("Unexpected response format:", data);
      throw new Error("Invalid response format from AI");
    }

    const projectOutput = JSON.parse(toolCall.function.arguments);
    console.log("Project generated:", projectOutput.title);

    return new Response(JSON.stringify(projectOutput), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error in generate-project:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to generate project";
    return new Response(JSON.stringify({ error: errorMessage }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
