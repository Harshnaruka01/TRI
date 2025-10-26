'use client';

/**
 * Mock API client for testing the AI functionality without a backend
 */

// Mock AI tutor response
export const generateTutorResponse = async (
  prompt: string,
  conversationHistory: Array<{ role: string, content: string }>,
  learningStyle: string,
  subject: string,
  difficulty: string
) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  console.log(`Mock API received: 
    - Prompt: ${prompt}
    - Learning Style: ${learningStyle}
    - Subject: ${subject}
    - Difficulty: ${difficulty}
    - Conversation History Length: ${conversationHistory.length} messages`);
  
  // Generate mock response based on input
  let response = '';
  
  if (prompt.toLowerCase().includes('photosynthesis')) {
    response = `Photosynthesis is the process by which plants convert light energy into chemical energy. 
    
    Since you prefer ${learningStyle} learning, let me explain it ${learningStyle === 'visual' ? 'with a mental image' : 
    learningStyle === 'auditory' ? 'in a way you can verbalize to yourself' : 
    learningStyle === 'kinesthetic' ? 'with an activity you can try' : 'step by step'}.
    
    The basic equation is: 6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂
    
    This is a ${difficulty} level explanation tailored for your needs.`;
  } else if (prompt.toLowerCase().includes('math') || prompt.toLowerCase().includes('equation')) {
    response = `In ${subject}, equations help us model relationships between variables. 
    
    For a ${difficulty} level student who prefers ${learningStyle} learning, I'd recommend ${
      learningStyle === 'visual' ? 'drawing graphs to visualize the relationships' : 
      learningStyle === 'auditory' ? 'reading equations aloud to hear the patterns' : 
      learningStyle === 'kinesthetic' ? 'using manipulatives to represent variables' : 'practicing with many examples'
    }.
    
    Would you like to see a specific example?`;
  } else {
    response = `Thank you for your question about "${prompt}". 
    
    As a tutor specializing in ${subject}, I can help you understand this concept at a ${difficulty} level.
    
    Since you prefer ${learningStyle} learning, let's approach this through ${
      learningStyle === 'visual' ? 'diagrams and images' : 
      learningStyle === 'auditory' ? 'verbal explanations and discussions' : 
      learningStyle === 'kinesthetic' ? 'hands-on activities and examples' : 'multiple methods'
    }.
    
    What specific aspect would you like me to explain further?`;
  }

  return {
    content: response,
    usage: {
      prompt_tokens: 150,
      completion_tokens: 200,
      total_tokens: 350
    }
  };
};

// Mock learning plan generation
export const generateLearningPlan = async (
  studentProfile: any,
  learningGoals: string[],
  timeframe: string
) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  console.log(`Mock Learning Plan Generator received:
    - Knowledge Level: ${studentProfile.knowledgeLevel}
    - Learning Style: ${studentProfile.learningStyle}
    - Subjects: ${studentProfile.subjects.join(', ')}
    - Goals: ${learningGoals.join(', ')}
    - Timeframe: ${timeframe}`);

  const subjects = studentProfile.subjects.join(' and ');
  const mainGoal = learningGoals[0] || 'improving knowledge';

  const mockLearningPlan = `
# Personalized Learning Plan

## Student Profile
- **Knowledge Level**: ${studentProfile.knowledgeLevel}
- **Learning Style**: ${studentProfile.learningStyle}
- **Subjects**: ${subjects}

## Learning Goals
${learningGoals.map(goal => `- ${goal}`).join('\n')}

## ${timeframe} Learning Plan

### Week 1: Foundation Building
- **Topics**: Introduction to ${subjects}
- **Activities**: 
  - ${studentProfile.learningStyle === 'visual' ? 'Watch introductory videos' : 
     studentProfile.learningStyle === 'auditory' ? 'Listen to podcasts on the subject' : 
     studentProfile.learningStyle === 'kinesthetic' ? 'Complete hands-on exercises' : 'Read introductory materials'}
  - Take baseline assessment
- **Time Commitment**: 3-5 hours

### Week 2-3: Core Concepts
- **Topics**: Fundamental principles of ${subjects}
- **Activities**:
  - Study key theories and concepts
  - Complete practice problems
  - ${studentProfile.learningStyle === 'visual' ? 'Create mind maps' : 
     studentProfile.learningStyle === 'auditory' ? 'Participate in discussion groups' : 
     studentProfile.learningStyle === 'kinesthetic' ? 'Build models or demonstrations' : 'Write summary notes'}
- **Time Commitment**: 4-6 hours per week

### Week 4: Progress Assessment
- Review all materials covered
- Complete mid-point assessment
- Adjust learning path based on progress

### Week 5-7: Advanced Application
- **Topics**: Advanced concepts and practical applications
- **Activities**:
  - Work on a project related to ${mainGoal}
  - Apply concepts to real-world scenarios
- **Time Commitment**: 5-7 hours per week

### Week 8: Final Assessment and Future Planning
- Complete comprehensive assessment
- Reflect on learning journey
- Set goals for continued learning

## Recommended Resources
1. Online courses on ${subjects}
2. Practice exercises tailored to ${studentProfile.knowledgeLevel} level
3. ${studentProfile.learningStyle === 'visual' ? 'Visual guides and diagrams' : 
    studentProfile.learningStyle === 'auditory' ? 'Audio lectures and discussions' : 
    studentProfile.learningStyle === 'kinesthetic' ? 'Interactive simulations and exercises' : 'Comprehensive textbooks and articles'}

This plan is designed to help you achieve your goal of ${mainGoal} within the ${timeframe} timeframe while accommodating your ${studentProfile.learningStyle} learning style.
`;

  return {
    content: mockLearningPlan,
    usage: {
      prompt_tokens: 300,
      completion_tokens: 700,
      total_tokens: 1000
    }
  };
};