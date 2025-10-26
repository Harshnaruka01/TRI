import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-blue-600 text-white p-4 shadow-md hover:shadow-lg transition-shadow duration-300">
        <div className="container mx-auto flex justify-between items-center">
          <Link href="/" className="text-xl font-bold hover:text-blue-200 hover:scale-105 transition-all duration-300">AI Tutor</Link>
          <nav>
            <ul className="flex space-x-4">
              <li><Link href="/" className="hover:underline font-bold hover:text-blue-200 transition-colors duration-300">Home</Link></li>
              <li><Link href="/chat" className="hover:underline hover:text-blue-200 transition-colors duration-300">Chat</Link></li>
              <li><Link href="/learning-plan" className="hover:underline hover:text-blue-200 transition-colors duration-300">Learning Plan</Link></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-blue-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Learn Smarter with AI</h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Personalized tutoring and learning plans powered by artificial intelligence
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/chat" 
              className="bg-white text-blue-700 px-6 py-3 rounded-md font-bold btn-hover text-center"
            >
              Start Chatting
            </Link>
            <Link 
              href="/learning-plan" 
              className="bg-transparent border-2 border-white text-white px-6 py-3 rounded-md font-bold hover:bg-blue-800 hover:border-blue-800 hover:scale-105 hover:shadow-lg transition-all duration-300 text-center"
            >
              Create Learning Plan
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-gray-50 p-6 rounded-lg shadow-md card-hover cursor-pointer border border-gray-200 hover:border-blue-300">
              <div className="bg-blue-100 text-blue-700 w-12 h-12 rounded-full flex items-center justify-center mb-4 text-2xl font-bold hover:bg-blue-200 hover:rotate-12 transition-all duration-300">
                🧠
              </div>
              <h3 className="text-xl font-bold mb-2 hover:text-blue-700 transition-colors duration-300">AI Chat Tutor</h3>
              <p className="text-gray-600 hover:text-gray-700 transition-colors duration-300">
                Get instant answers to your questions with our AI tutor that adapts to your learning style.
              </p>
            </div>
            
            {/* Feature 2 */}
            <div className="bg-gray-50 p-6 rounded-lg shadow-md card-hover cursor-pointer border border-gray-200 hover:border-emerald-300">
              <div className="bg-blue-100 text-blue-700 w-12 h-12 rounded-full flex items-center justify-center mb-4 text-2xl font-bold hover:bg-emerald-200 hover:rotate-12 transition-all duration-300">
                ⚡
              </div>
              <h3 className="text-xl font-bold mb-2 hover:text-emerald-700 transition-colors duration-300">Personalized Learning Plans</h3>
              <p className="text-gray-600 hover:text-gray-700 transition-colors duration-300">
                Receive customized study plans based on your goals, learning style, and current knowledge level.
              </p>
            </div>
            
            {/* Feature 3 */}
            <div className="bg-gray-50 p-6 rounded-lg shadow-md card-hover cursor-pointer border border-gray-200 hover:border-amber-300">
              <div className="bg-blue-100 text-blue-700 w-12 h-12 rounded-full flex items-center justify-center mb-4 text-2xl font-bold hover:bg-amber-200 hover:rotate-12 transition-all duration-300">
                📚
              </div>
              <h3 className="text-xl font-bold mb-2 hover:text-amber-700 transition-colors duration-300">Multiple Subjects</h3>
              <p className="text-gray-600 hover:text-gray-700 transition-colors duration-300">
                Get help with Mathematics, Physics, Chemistry, Biology, Computer Science, and more.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Learning?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-600">
            Try our AI tutor today and experience the future of personalized education.
          </p>
          <Link 
            href="/chat" 
            className="bg-blue-600 text-white px-6 py-3 rounded-md font-bold btn-hover inline-block"
          >
            Get Started Now
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p>© 2023 AI Tutor Application. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
