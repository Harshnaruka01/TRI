import { NextResponse } from 'next/server';
import { generateLearningPlan } from '../mock-api';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { studentProfile, learningGoals, timeframe } = body;
    
    // Validate required fields
    if (!studentProfile) {
      return NextResponse.json(
        { error: 'Student profile is required' },
        { status: 400 }
      );
    }

    // Use mock API service to generate learning plan
    const response = await generateLearningPlan(
      studentProfile,
      learningGoals || [],
      timeframe || '8 weeks'
    );

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error in learning plan API route:', error);
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    );
  }
}