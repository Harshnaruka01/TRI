'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function LearningPlanPage() {
  const [formData, setFormData] = useState({
    knowledgeLevel: 'intermediate',
    learningStyle: 'visual',
    subjects: ['Mathematics'],
    goals: '',
    timeframe: '4 weeks'
  });
  const [learningPlan, setLearningPlan] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    if (name === 'subjects') {
      setFormData(prev => ({
        ...prev,
        subjects: [value]
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      // Parse goals into array
      const goalsArray = formData.goals.split('\n').filter(goal => goal.trim() !== '');
      
      // Call local API route
      const response = await fetch('/api/learning-plan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          studentProfile: {
            knowledgeLevel: formData.knowledgeLevel,
            learningStyle: formData.learningStyle,
            subjects: formData.subjects
          },
          learningGoals: goalsArray,
          timeframe: formData.timeframe
        }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to generate learning plan');
      }
      
      const data = await response.json();
      setLearningPlan(data.content);
    } catch (error) {
      console.error('Error generating learning plan:', error);
      // Mock response for testing
      setLearningPlan(`
# Personalized Learning Plan

## Student Profile
- **Knowledge Level**: ${formData.knowledgeLevel}
- **Learning Style**: ${formData.learningStyle}
- **Subjects**: ${formData.subjects.join(', ')}

## Learning Goals
${formData.goals.split('\n').map(goal => `- ${goal}`).join('\n')}

## ${formData.timeframe} Learning Plan

### Week 1: Foundation Building
- **Topics**: Introduction to ${formData.subjects.join(' and ')}
- **Activities**: 
  - ${formData.learningStyle === 'visual' ? 'Watch introductory videos' : 
     formData.learningStyle === 'auditory' ? 'Listen to podcasts on the subject' : 
     formData.learningStyle === 'kinesthetic' ? 'Complete hands-on exercises' : 'Read introductory materials'}
  - Take baseline assessment
- **Time Commitment**: 3-5 hours

### Week 2-3: Core Concepts
- **Topics**: Fundamental principles of ${formData.subjects.join(' and ')}
- **Activities**:
  - Study key theories and concepts
  - Complete practice problems
  - ${formData.learningStyle === 'visual' ? 'Create mind maps' : 
     formData.learningStyle === 'auditory' ? 'Participate in discussion groups' : 
     formData.learningStyle === 'kinesthetic' ? 'Build models or demonstrations' : 'Write summary notes'}
- **Time Commitment**: 4-6 hours per week

### Week 4: Final Assessment
- Review all materials covered
- Complete comprehensive assessment
- Set goals for continued learning

## Recommended Resources
1. Online courses on ${formData.subjects.join(' and ')}
2. Practice exercises tailored to ${formData.knowledgeLevel} level
3. ${formData.learningStyle === 'visual' ? 'Visual guides and diagrams' : 
    formData.learningStyle === 'auditory' ? 'Audio lectures and discussions' : 
    formData.learningStyle === 'kinesthetic' ? 'Interactive simulations and exercises' : 'Comprehensive textbooks and articles'}

This is a mock learning plan. Connect to the backend API to get AI-generated personalized learning plans.
      `);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-blue-600 text-white p-4 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <Link href="/" className="text-xl font-bold">AI Tutor</Link>
          <nav>
            <ul className="flex space-x-4">
              <li><Link href="/" className="hover:underline">Home</Link></li>
              <li><Link href="/chat" className="hover:underline">Chat</Link></li>
              <li><Link href="/learning-plan" className="hover:underline font-bold">Learning Plan</Link></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 p-4 container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Form */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold mb-4">Generate Learning Plan</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Knowledge Level</label>
                <select
                  name="knowledgeLevel"
                  value={formData.knowledgeLevel}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Learning Style</label>
                <select
                  name="learningStyle"
                  value={formData.learningStyle}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                >
                  <option value="visual">Visual</option>
                  <option value="auditory">Auditory</option>
                  <option value="kinesthetic">Kinesthetic</option>
                  <option value="reading/writing">Reading/Writing</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                <select
                  name="subjects"
                  value={formData.subjects[0]}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                >
                  <option value="Mathematics">Mathematics</option>
                  <option value="Physics">Physics</option>
                  <option value="Chemistry">Chemistry</option>
                  <option value="Biology">Biology</option>
                  <option value="Computer Science">Computer Science</option>
                  <option value="History">History</option>
                  <option value="Literature">Literature</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Learning Goals (one per line)</label>
                <textarea
                  name="goals"
                  value={formData.goals}
                  onChange={handleChange}
                  placeholder="Enter your learning goals, one per line"
                  rows={4}
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Timeframe</label>
                <select
                  name="timeframe"
                  value={formData.timeframe}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                >
                  <option value="1 week">1 week</option>
                  <option value="2 weeks">2 weeks</option>
                  <option value="4 weeks">4 weeks</option>
                  <option value="8 weeks">8 weeks</option>
                  <option value="3 months">3 months</option>
                  <option value="6 months">6 months</option>
                </select>
              </div>
              
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-blue-300"
              >
                {isLoading ? 'Generating...' : 'Generate Learning Plan'}
              </button>
            </form>
          </div>
          
          {/* Learning Plan Display */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold mb-4">Your Learning Plan</h2>
            {isLoading ? (
              <div className="animate-pulse text-center py-10">
                <p className="text-gray-500">Generating your personalized learning plan...</p>
              </div>
            ) : learningPlan ? (
              <div className="prose max-w-none">
                <pre className="whitespace-pre-wrap text-sm">{learningPlan}</pre>
              </div>
            ) : (
              <div className="text-center py-10">
                <p className="text-gray-500">Fill out the form and click "Generate Learning Plan" to create your personalized learning plan.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}