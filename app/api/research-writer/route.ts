import { NextRequest, NextResponse } from 'next/server';
import { generateResearchSummary, generateBlogPost } from '@/lib/gemini';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, researchText, researchQuestion, title, researchNotes, citationStyle } = body;

    if (action === 'summarize') {
      if (!researchText?.trim()) {
        return NextResponse.json(
          { error: 'Research text is required' },
          { status: 400 }
        );
      }

      const summary = await generateResearchSummary(researchText, researchQuestion);
      
      return NextResponse.json({ summary });
    }

    if (action === 'blog') {
      if (!title?.trim() || !researchNotes?.trim()) {
        return NextResponse.json(
          { error: 'Title and research notes are required' },
          { status: 400 }
        );
      }

      const blogPost = await generateBlogPost(title, researchNotes, citationStyle);
      
      return NextResponse.json({ blogPost });
    }

    return NextResponse.json(
      { error: 'Invalid action' },
      { status: 400 }
    );
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}