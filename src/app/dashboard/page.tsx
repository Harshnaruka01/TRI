'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

// Define types for our data structures
interface Position {
  x: number;
  y: number;
}

interface Subject {
  id: string;
  name: string;
  icon: string;
  progress: number;
  color: string;
  position: Position;
}

interface Achievement {
  id: number;
  name: string;
  description: string;
  unlocked: boolean;
}

// Mock data for subjects/islands
const SUBJECTS: Subject[] = [
  {
    id: 'math',
    name: 'Mathematics',
    icon: '🧮',
    progress: 65,
    color: 'from-blue-600 to-indigo-800',
    position: { x: 20, y: 30 }
  },
  {
    id: 'science',
    name: 'Science',
    icon: '🔬',
    progress: 42,
    color: 'from-green-500 to-emerald-700',
    position: { x: 60, y: 20 }
  },
  {
    id: 'history',
    name: 'History',
    icon: '📜',
    progress: 78,
    color: 'from-amber-500 to-orange-700',
    position: { x: 75, y: 60 }
  },
  {
    id: 'literature',
    name: 'Literature',
    icon: '📚',
    progress: 30,
    color: 'from-purple-500 to-violet-800',
    position: { x: 30, y: 70 }
  },
  {
    id: 'languages',
    name: 'Languages',
    icon: '🗣️',
    progress: 55,
    color: 'from-red-500 to-rose-800',
    position: { x: 50, y: 45 }
  }
];

// Mock achievements data
const ACHIEVEMENTS: Achievement[] = [
  { id: 1, name: 'First Step', description: 'Complete your first lesson', unlocked: true },
  { id: 2, name: 'Knowledge Seeker', description: 'Study for 5 consecutive days', unlocked: true },
  { id: 3, name: 'Math Wizard', description: 'Complete all math fundamentals', unlocked: false },
  { id: 4, name: 'Science Explorer', description: 'Perform 3 virtual experiments', unlocked: false },
  { id: 5, name: 'History Buff', description: 'Complete the ancient civilizations module', unlocked: true }
];

interface StudyIslandProps {
  subject: Subject;
  onClick: (subject: Subject) => void;
}

// Island component representing a subject
const StudyIsland = ({ subject, onClick }: StudyIslandProps) => {
  return (
    <div 
      className="absolute floating cursor-pointer"
      style={{ 
        left: `${subject.position.x}%`, 
        top: `${subject.position.y}%`,
        animationDelay: `${Math.random() * 2}s`
      }}
      onClick={() => onClick(subject)}
    >
      <div className={`w-32 h-32 rounded-full bg-gradient-to-br ${subject.color} flex items-center justify-center relative overflow-hidden magical-glow`}>
        <div className="absolute inset-0 opacity-20 bg-white/10 rounded-full"></div>
        <div className="z-10 flex flex-col items-center">
          <span className="text-4xl mb-1">{subject.icon}</span>
          <span className="text-white font-bold text-sm">{subject.name}</span>
        </div>
        
        {/* Progress indicator */}
        <svg className="absolute inset-0" viewBox="0 0 100 100">
          <circle 
            cx="50" cy="50" r="45" 
            fill="none" 
            stroke="rgba(255,255,255,0.2)" 
            strokeWidth="5"
          />
          <circle 
            cx="50" cy="50" r="45" 
            fill="none" 
            stroke="white" 
            strokeWidth="5"
            strokeDasharray={`${subject.progress * 2.83} 283`}
            strokeLinecap="round"
            transform="rotate(-90 50 50)"
          />
        </svg>
      </div>
    </div>
  );
};

interface AchievementStarProps {
  achievement: Achievement;
  position: Position;
}

// Achievement star in constellation
const AchievementStar = ({ achievement, position }: AchievementStarProps) => {
  return (
    <div 
      className={`absolute ${achievement.unlocked ? 'text-accent' : 'text-gray-500'}`}
      style={{ 
        left: `${position.x}%`, 
        top: `${position.y}%`,
      }}
    >
      <div className={`relative ${achievement.unlocked ? 'pulse-glow' : ''}`}>
        <span className="text-2xl">✦</span>
        <div className="absolute opacity-0 group-hover:opacity-100 bottom-full mb-2 left-1/2 transform -translate-x-1/2 bg-background/80 backdrop-blur-sm p-2 rounded text-xs w-32 text-center transition-opacity duration-300">
          <p className="font-bold">{achievement.name}</p>
          <p>{achievement.description}</p>
        </div>
      </div>
    </div>
  );
};

// AI Tutor access button
const TutorButton = () => {
  return (
    <Link href="/tutor" className="absolute right-8 bottom-8 w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center magical-glow hover:scale-105 transition-transform duration-300">
      <div className="text-white text-3xl">🧠</div>
    </Link>
  );
};

export default function Dashboard() {
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [isClient, setIsClient] = useState(false);
  const [achievementPositions, setAchievementPositions] = useState<Position[]>([]);
  const [particles, setParticles] = useState<Array<{left: string, top: string, animationDuration: string, animationDelay: string, width: string, height: string}>>([]);
  
  // Move random value generation to client-side to avoid hydration mismatch
  useEffect(() => {
    setIsClient(true);
    
    // Generate random positions for achievement stars
    setAchievementPositions(ACHIEVEMENTS.map(() => ({
      x: Math.random() * 80 + 10,
      y: Math.random() * 30 + 5
    })));
    
    // Generate random particles
    setParticles([...Array(15)].map((_, i) => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      animationDuration: `${Math.random() * 10 + 5}s`,
      animationDelay: `${Math.random() * 5}s`,
      width: `${Math.random() * 10 + 5}px`,
      height: `${Math.random() * 10 + 5}px`,
    })));
  }, []);
  
  const handleSubjectClick = (subject: Subject) => {
    setSelectedSubject(subject);
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-background/80 relative overflow-hidden">
      {/* Background particles */}
      <div className="particles-container">
        {isClient && particles.map((particle, i) => (
          <div 
            key={i} 
            className="particle"
            style={{
              left: particle.left,
              top: particle.top,
              animationDuration: particle.animationDuration,
              animationDelay: particle.animationDelay,
              width: particle.width,
              height: particle.height,
            }}
          ></div>
        ))}
      </div>
      
      {/* Header */}
      <header className="pt-8 px-8">
        <h1 className="text-3xl font-bold text-primary ethereal-text">Your Learning Universe</h1>
        <p className="text-foreground/80">Explore your magical study islands and track your progress</p>
      </header>
      
      {/* Achievement constellation */}
      <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-background/90 to-transparent">
        <div className="relative h-full w-full">
          {isClient && ACHIEVEMENTS.map((achievement, index) => (
            <AchievementStar 
              key={achievement.id} 
              achievement={achievement} 
              position={achievementPositions[index] || { x: 0, y: 0 }} 
            />
          ))}
          
          {/* Constellation lines */}
          <svg className="absolute inset-0 w-full h-full" style={{ zIndex: -1 }}>
            <line x1="15%" y1="15%" x2="35%" y2="10%" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
            <line x1="35%" y1="10%" x2="55%" y2="20%" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
            <line x1="55%" y1="20%" x2="75%" y2="15%" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
            <line x1="35%" y1="10%" x2="45%" y2="25%" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          </svg>
        </div>
      </div>
      
      {/* Main content - Study Islands */}
      <main className="relative h-[calc(100vh-12rem)] mt-8">
        {SUBJECTS.map(subject => (
          <StudyIsland 
            key={subject.id} 
            subject={subject} 
            onClick={handleSubjectClick}
          />
        ))}
      </main>
      
      {/* Subject detail modal */}
      {selectedSubject && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setSelectedSubject(null)}>
          <div className="bg-background/90 backdrop-blur-lg p-8 rounded-2xl max-w-md w-full magical-glow" onClick={e => e.stopPropagation()}>
            <div className="flex items-center gap-4 mb-6">
              <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${selectedSubject.color} flex items-center justify-center`}>
                <span className="text-3xl">{selectedSubject.icon}</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold">{selectedSubject.name}</h2>
                <p className="text-foreground/80">{selectedSubject.progress}% Complete</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <Link href={`/learning-path/${selectedSubject.id}`} className="block w-full py-3 px-4 bg-primary/20 hover:bg-primary/30 rounded-lg transition-colors">
                <span className="font-medium">Continue Learning Path</span>
              </Link>
              <Link href={`/tutor?subject=${selectedSubject.id}`} className="block w-full py-3 px-4 bg-secondary/20 hover:bg-secondary/30 rounded-lg transition-colors">
                <span className="font-medium">Ask AI Tutor</span>
              </Link>
              <Link href={`/research?topic=${selectedSubject.id}`} className="block w-full py-3 px-4 bg-accent/20 hover:bg-accent/30 rounded-lg transition-colors">
                <span className="font-medium">Research Topics</span>
              </Link>
            </div>
            
            <button 
              className="mt-6 w-full py-2 text-foreground/60 hover:text-foreground/80 transition-colors"
              onClick={() => setSelectedSubject(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
      
      {/* AI Tutor quick access */}
      <TutorButton />
    </div>
  );
}