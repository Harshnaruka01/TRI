import { NextResponse } from 'next/server';
import { generateTutorResponse } from '../mock-api';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { prompt, conversationHistory, learningStyle, subject, difficulty } = body;
    
    // Validate required fields
    if (!prompt) {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      );
    }

    // Use mock API service to generate response
    const response = await generateTutorResponse(
      prompt,
      conversationHistory || [],
      learningStyle || 'visual',
      subject || 'General',
      difficulty || 'intermediate'
    );

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error in chat API route:', error);
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    );
  }
}