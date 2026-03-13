function Hero() {
  // Initialize to center of screen (approx) to avoid top-left jump
  const [mousePos, setMousePos] = React.useState({ 
    x: typeof window !== 'undefined' ? window.innerWidth / 2 : 0, 
    y: typeof window !== 'undefined' ? window.innerHeight / 2 : 0 
  });

  React.useEffect(() => {
    const handleMouseMove = (e) => {
      // Use requestAnimationFrame for smoother performance if needed, 
      // but direct state update is usually fine for simple cursor tracking
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden" data-name="hero" data-file="components/Hero.js">
      {/* Background Blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/3 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-600 font-medium text-sm mb-6 border border-indigo-100">
              <div className="icon-sparkles text-sm"></div>
              <span>AI-Powered Learning Assistant</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 tracking-tight mb-8 leading-tight">
              Study Smarter,<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-pink-600">
                Not Harder.
              </span>
            </h1>
            
            <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Upload your messy notes and let our AI organize, summarize, and quiz you instantly. 
              Prepare for exams 10x faster with your personal AI tutor.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold text-lg hover:bg-indigo-700 hover:shadow-xl hover:shadow-indigo-200 transition-all transform hover:-translate-y-1">
                Start Studying Free
              </button>
              <button className="px-8 py-4 bg-white text-slate-700 border-2 border-slate-100 rounded-xl font-bold text-lg hover:border-indigo-100 hover:text-indigo-600 transition-all flex items-center justify-center gap-2">
                <div className="icon-circle-play text-xl"></div>
                Watch Demo
              </button>
            </div>
            
            <div className="mt-10 flex items-center justify-center lg:justify-start gap-6 text-sm text-slate-500">
              <div className="flex items-center gap-2">
                <div className="icon-check text-green-500"></div>
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="icon-check text-green-500"></div>
                <span>Free plan available</span>
              </div>
            </div>
          </div>

          {/* Robot Interactive Area */}
          <div className="relative flex justify-center items-center h-[400px] lg:h-[600px]">
            <div className="absolute inset-0 bg-gradient-to-b from-indigo-50/50 to-transparent rounded-full filter blur-3xl opacity-60 transform scale-75"></div>
            <Robot mouseX={mousePos.x} mouseY={mousePos.y} />
          </div>
        </div>
      </div>
    </section>
  );
}