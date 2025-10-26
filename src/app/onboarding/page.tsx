'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

// Onboarding steps
const ONBOARDING_STEPS = [
  {
    title: "Welcome to your magical learning journey",
    description: "I am Athena, your AI learning companion. I'll guide you through a personalized educational experience unlike any other.",
    action: "Let's begin"
  },
  {
    title: "Discover your learning style",
    description: "Every mind is unique. Let me understand how you learn best so I can tailor your experience.",
    action: "Take a quick assessment"
  },
  {
    title: "Choose your learning path",
    description: "What knowledge do you seek? Select subjects that interest you, and I'll create a magical learning journey.",
    action: "Select subjects"
  },
  {
    title: "Your magical journey awaits",
    description: "Your personalized learning path is ready. Explore enchanted islands of knowledge and unlock the mysteries of your chosen subjects.",
    action: "Enter the dashboard"
  }
];

// Mentor character expressions
const MENTOR_EXPRESSIONS = {
  welcome: "/images/mentor-welcome.svg",
  thinking: "/images/mentor-thinking.svg",
  excited: "/images/mentor-excited.svg",
  proud: "/images/mentor-proud.svg",
};

// Placeholder for mentor image until we have actual assets
const MentorPlaceholder = ({ expression }: { expression: string }) => (
  <div className="w-64 h-64 bg-primary/20 rounded-full flex items-center justify-center relative overflow-hidden mentor-container">
    <div className="absolute w-full h-full mentor-aura"></div>
    <div className="z-10 text-4xl font-bold text-primary">AI</div>
    <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-primary/30 to-transparent"></div>
  </div>
);

// Floating scroll component
const FloatingScroll = ({ content, visible }: { content: string, visible: boolean }) => (
  <div className={`floating-scroll ${visible ? 'scroll-visible' : 'scroll-hidden'}`}>
    <div className="scroll-content">
      <p>{content}</p>
    </div>
  </div>
);

// Progress orb component
const ProgressOrb = ({ currentStep, totalSteps }: { currentStep: number, totalSteps: number }) => {
  const progress = (currentStep / totalSteps) * 100;
  
  return (
    <div className="progress-orb-container">
      <div className="progress-orb">
        <div 
          className="progress-orb-fill" 
          style={{ height: `${progress}%` }}
        ></div>
      </div>
      <div className="progress-text">{currentStep}/{totalSteps}</div>
    </div>
  );
};

export default function OnboardingPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [mentorExpression, setMentorExpression] = useState('welcome');
  const [scrollVisible, setScrollVisible] = useState(false);
  
  // Expressions for each step
  const expressions = ['welcome', 'thinking', 'excited', 'proud'];
  
  useEffect(() => {
    // Show scroll with animation after component mounts
    const timer = setTimeout(() => {
      setScrollVisible(true);
    }, 500);
    
    // Set mentor expression based on current step
    setMentorExpression(expressions[currentStep]);
    
    return () => clearTimeout(timer);
  }, [currentStep]);
  
  const handleNextStep = () => {
    if (currentStep < ONBOARDING_STEPS.length - 1) {
      setScrollVisible(false);
      setTimeout(() => {
        setCurrentStep(currentStep + 1);
        setTimeout(() => {
          setScrollVisible(true);
        }, 500);
      }, 300);
    } else {
      // Navigate to dashboard when onboarding is complete
      router.push('/dashboard');
    }
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-background/80 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Magical particles background */}
      <div className="particles-container">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i} 
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDuration: `${Math.random() * 10 + 5}s`,
              animationDelay: `${Math.random() * 5}s`,
              width: `${Math.random() * 10 + 5}px`,
              height: `${Math.random() * 10 + 5}px`,
            }}
          ></div>
        ))}
      </div>
      
      {/* Main content container */}
      <div className="max-w-4xl w-full bg-background/30 backdrop-blur-lg rounded-2xl p-8 flex flex-col md:flex-row gap-8 items-center relative z-10 border border-primary/20">
        {/* Left side - Mentor character */}
        <div className="flex-1 flex flex-col items-center">
          <MentorPlaceholder expression={mentorExpression} />
          <ProgressOrb currentStep={currentStep + 1} totalSteps={ONBOARDING_STEPS.length} />
        </div>
        
        {/* Right side - Content */}
        <div className="flex-1 flex flex-col items-start gap-6">
          <h1 className="text-3xl font-bold text-primary ethereal-text">
            {ONBOARDING_STEPS[currentStep].title}
          </h1>
          
          <FloatingScroll 
            content={ONBOARDING_STEPS[currentStep].description}
            visible={scrollVisible}
          />
          
          <button 
            onClick={handleNextStep}
            className="mt-4 px-8 py-3 bg-primary text-white rounded-full hover:bg-primary/80 transition-all duration-300 magical-glow"
          >
            {ONBOARDING_STEPS[currentStep].action}
          </button>
        </div>
      </div>
    </div>
  );
}