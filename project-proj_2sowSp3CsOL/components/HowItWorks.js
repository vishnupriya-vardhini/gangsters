function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-slate-50" data-name="how-it-works" data-file="components/HowItWorks.js">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div className="order-2 lg:order-1 relative">
            {/* Mockup visual */}
            <div className="relative bg-white rounded-2xl shadow-2xl p-6 border border-slate-100 transform -rotate-2 hover:rotate-0 transition-transform duration-500">
                <div className="flex items-center gap-4 mb-6 border-b border-slate-100 pb-4">
                    <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                        <div className="icon-file-text text-red-500"></div>
                    </div>
                    <div>
                        <div className="font-bold text-slate-900">Lecture_Notes_Ch4.pdf</div>
                        <div className="text-xs text-slate-500">Uploaded just now</div>
                    </div>
                </div>
                <div className="space-y-4">
                    <div className="h-4 bg-slate-100 rounded w-3/4 animate-pulse"></div>
                    <div className="h-4 bg-slate-100 rounded w-full animate-pulse"></div>
                    <div className="h-4 bg-slate-100 rounded w-5/6 animate-pulse"></div>
                    <div className="h-20 bg-indigo-50 rounded-lg p-4 border border-indigo-100">
                        <div className="flex items-center gap-2 mb-2">
                             <div className="icon-sparkles text-indigo-500 text-sm"></div>
                             <span className="text-xs font-bold text-indigo-700">AI Summary</span>
                        </div>
                        <div className="h-2 bg-indigo-200 rounded w-full mb-2"></div>
                        <div className="h-2 bg-indigo-200 rounded w-2/3"></div>
                    </div>
                </div>
                
                {/* Floating Quiz Badge */}
                <div className="absolute -right-8 top-1/2 bg-white p-4 rounded-xl shadow-xl border border-slate-100 animate-bounce animation-delay-2000">
                     <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                            <div className="icon-check text-green-600"></div>
                        </div>
                        <div>
                            <div className="text-xs text-slate-500">Quiz Ready</div>
                            <div className="font-bold text-slate-900">10 Questions</div>
                        </div>
                     </div>
                </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="text-3xl font-bold text-slate-900 mb-8">From Messy Notes to Mastery in 3 Steps</h2>
            
            <div className="space-y-8">
                <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-lg">1</div>
                    <div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">Upload Your Material</h3>
                        <p className="text-slate-600">Drag and drop your lecture notes, PDFs, or even photos of your whiteboard. We accept almost any format.</p>
                    </div>
                </div>
                
                <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-lg">2</div>
                    <div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">AI Analyzes Everything</h3>
                        <p className="text-slate-600">Our advanced AI reads through your content, identifying key concepts, dates, and definitions in seconds.</p>
                    </div>
                </div>

                <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-lg">3</div>
                    <div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">Get Summaries & Quizzes</h3>
                        <p className="text-slate-600">Instantly receive a structured summary and take generated quizzes to lock in the knowledge.</p>
                    </div>
                </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}