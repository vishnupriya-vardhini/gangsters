function Header() {
  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100" data-name="header" data-file="components/Header.js">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <div className="icon-zap text-white text-lg"></div>
            </div>
            <span className="font-bold text-xl text-slate-800">StudyAI</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-slate-600 hover:text-indigo-600 transition-colors">Features</a>
            <a href="#how-it-works" className="text-slate-600 hover:text-indigo-600 transition-colors">How it Works</a>
            <a href="#" className="text-slate-600 hover:text-indigo-600 transition-colors">Pricing</a>
          </div>

          <div className="flex items-center gap-4">
            <a href="#" className="hidden md:block text-slate-600 hover:text-slate-900 font-medium">Log in</a>
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-full font-medium transition-all transform hover:scale-105 shadow-lg shadow-indigo-200">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}