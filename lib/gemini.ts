import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function generateResearchSummary(researchText: string, researchQuestion?: string) {
  const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

  const prompt = `You are an AI Research Writer. Your task is to analyze research papers and generate structured summaries.

Research Content:
${researchText}

${researchQuestion ? `Research Question: ${researchQuestion}` : ''}

Please provide a comprehensive analysis in Markdown format with the following structure:

## Summary
(300-500 word overview of the research)

## Key Points
- Main findings (bullet points)
- Methodology highlights
- Sample sizes and demographics
- Statistical significance where relevant

## Insights
- Critical analysis of findings
- Strengths and limitations
- Implications for the field
- Areas needing further research

## References
- Properly formatted citations from the source material
- Include all authors, titles, journals, and publication years mentioned

Guidelines:
- Use clear, academic yet accessible language
- Highlight conflicting findings if multiple studies are present
- Include disclaimers for uncertain claims
- Maintain objectivity and critical analysis
- Output everything in clean Markdown format`;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Error generating summary:', error);
    throw new Error('Failed to generate research summary');
  }
}

export async function generateBlogPost(
  title: string, 
  researchNotes: string, 
  citationStyle: string = 'APA'
) {
  const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

  const prompt = `You are an AI Research Writer tasked with creating a comprehensive blog post based on research summaries.

Title: ${title}
Research Notes: ${researchNotes}
Citation Style: ${citationStyle}

Create a well-structured blog post (800-1500 words) in Markdown format with:

# ${title}

## Introduction
(Engaging opening that sets context and importance)

## Background
(Relevant background information and current state of research)

## Key Findings
(Detailed discussion of main research findings with proper citations)

## Methodology & Approach
(Overview of research methodologies used)

## Implications
(What these findings mean for the field, practitioners, or society)

## Limitations & Future Research
(Honest discussion of study limitations and research gaps)

## Conclusion
(Summary of key takeaways and significance)

## References
(Properly formatted citations in ${citationStyle} style)

Guidelines:
- Write for an educated but non-specialist audience
- Include inline citations throughout: (Author, Year)
- Maintain academic rigor while being engaging
- Use clear subheadings for easy navigation
- Ensure all claims are properly supported by citations
- Output in clean Markdown format`;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Error generating blog post:', error);
    throw new Error('Failed to generate blog post');
  }
}