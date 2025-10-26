'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

// Particle component for magical floating elements
const Particle = ({ 
  size, 
  color, 
  top, 
  left, 
  delay 
}: { 
  size: number; 
  color: string; 
  top: number; 
  left: number; 
  delay: number;
}) => {
  return (
    <div 
      className="absolute rounded-full floating"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        backgroundColor: color,
        top: `${top}%`,
        left: `${left}%`,
        opacity: 0.7,
        boxShadow: `0 0 ${size * 2}px ${color}`,
        animationDelay: `${delay}s`,
      }}
    />
  );
};

// Book component for floating magical books
const FloatingBook = ({ 
  top, 
  left, 
  rotation, 
  delay 
}: { 
  top: number; 
  left: number; 
  rotation: number; 
  delay: number;
}) => {
  return (
    <div 
      className="absolute floating magical-glow"
      style={{
        top: `${top}%`,
        left: `${left}%`,
        transform: `rotate(${rotation}deg)`,
        animationDelay: `${delay}s`,
      }}
    >
      <div className="w-16 h-20 bg-gradient-to-r from-indigo-800 to-purple-700 rounded-md flex items-center justify-center">
        <div className="w-12 h-16 bg-gradient-to-r from-indigo-200 to-purple-200 rounded-sm flex items-center justify-center">
          <div className="w-8 h-1 bg-gold-500 mb-2"></div>
          <div className="w-8 h-1 bg-gold-500 mb-2"></div>
          <div className="w-8 h-1 bg-gold-500"></div>
        </div>
      </div>
    </div>
  );
};

// Knowledge Orb component
const KnowledgeOrb = ({ 
  size, 
  top, 
  left, 
  color, 
  delay 
}: { 
  size: number; 
  top: number; 
  left: number; 
  color: string; 
  delay: number;
}) => {
  return (
    <div 
      className="absolute rounded-full floating"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        background: `radial-gradient(circle at 30% 30%, ${color}, rgba(30, 58, 138, 0.8))`,
        top: `${top}%`,
        left: `${left}%`,
        boxShadow: `0 0 ${size}px ${color}`,
        animationDelay: `${delay}s`,
      }}
    />
  );
};

export default function SplashScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [isClient, setIsClient] = useState(false);
  const [particles, setParticles] = useState([]);
  const [books, setBooks] = useState([]);
  const [orbs, setOrbs] = useState([]);
  
  useEffect(() => {
    setIsClient(true);
    
    // Generate random particles
    setParticles(Array.from({ length: 20 }, (_, i) => ({
      id: i,
      size: Math.random() * 8 + 2,
      color: i % 3 === 0 ? 'rgba(96, 165, 250, 0.8)' : 
             i % 3 === 1 ? 'rgba(52, 211, 153, 0.8)' : 
             'rgba(252, 211, 77, 0.8)',
      top: Math.random() * 100,
      left: Math.random() * 100,
      delay: Math.random() * 5,
    })));
    
    // Generate floating books
    setBooks(Array.from({ length: 5 }, (_, i) => ({
      id: i,
      top: 20 + Math.random() * 60,
      left: 10 + Math.random() * 80,
      rotation: Math.random() * 30 - 15,
      delay: Math.random() * 3,
    })));
    
    // Generate knowledge orbs
    setOrbs(Array.from({ length: 3 }, (_, i) => ({
      id: i,
      size: 40 + Math.random() * 30,
      top: 20 + Math.random() * 60,
      left: 20 + Math.random() * 60,
      color: i === 0 ? 'rgba(96, 165, 250, 0.8)' : 
             i === 1 ? 'rgba(52, 211, 153, 0.8)' : 
             'rgba(252, 211, 77, 0.8)',
      delay: Math.random() * 3,
    })));
  }, []);

  useEffect(() => {
    // Simulate loading and redirect to onboarding after 3 seconds
    const timer = setTimeout(() => {
      setLoading(false);
      // Uncomment when onboarding page is ready
      // router.push('/onboarding');
    }, 3000);
    
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-gradient-to-b from-indigo-900 to-purple-900 flex flex-col items-center justify-center">
      {/* Particles container */}
      <div className="particles-container">
        {particles.map((particle) => (
          <Particle
            key={particle.id}
            size={particle.size}
            color={particle.color}
            top={particle.top}
            left={particle.left}
            delay={particle.delay}
          />
        ))}
        
        {books.map((book) => (
          <FloatingBook
            key={book.id}
            top={book.top}
            left={book.left}
            rotation={book.rotation}
            delay={book.delay}
          />
        ))}
        
        {orbs.map((orb) => (
          <KnowledgeOrb
            key={orb.id}
            size={orb.size}
            top={orb.top}
            left={orb.left}
            color={orb.color}
            delay={orb.delay}
          />
        ))}
      </div>
      
      {/* Main content */}
      <div className="z-10 text-center">
        <h1 className="text-5xl font-bold text-white mb-4 ethereal-text">
          AI Learning Tutor
        </h1>
        <div className="magical-glow bg-white/10 backdrop-blur-md rounded-xl p-8 max-w-md">
          <p className="text-xl text-white mb-6">
            Your magical journey to personalized learning begins here
          </p>
          <div className="relative w-16 h-16 mx-auto">
            {loading ? (
              <div className="w-16 h-16 border-4 border-t-transparent border-white rounded-full animate-spin"></div>
            ) : (
              <button 
                className="px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg hover:from-accent hover:to-primary transition-all duration-300 magical-glow"
                onClick={() => router.push('/onboarding')}
              >
                Begin
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}