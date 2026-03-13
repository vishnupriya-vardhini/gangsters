function Features() {
  const features = [
    {
      icon: "file-text",
      color: "blue",
      title: "Smart Summaries",
      description: "Turn hours of reading into minutes. Upload PDFs or images and get concise, bullet-pointed summaries instantly."
    },
    {
      icon: "brain-circuit",
      color: "purple",
      title: "Concept Explainer",
      description: "Stuck on a tough topic? Ask AI to explain it like you're 5, or dive deep into advanced theories."
    },
    {
      icon: "clipboard-list",
      color: "pink",
      title: "Auto Quizzes",
      description: "Test your knowledge before the exam. Generate custom quizzes from your notes to identify weak spots."
    },
    {
      icon: "languages",
      color: "orange",
      title: "Flashcards",
      description: "Automatically generate spaced-repetition flashcards to memorize definitions and key terms effortlessly."
    }
  ];

  return (
    <section id="features" className="py-24 bg-white" data-name="features" data-file="components/Features.js">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base text-indigo-600 font-semibold tracking-wide uppercase mb-2">Features</h2>
          <p className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Everything you need to ace the exam</p>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">Stop drowning in textbooks. Let AI distill the knowledge for you.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="group p-8 bg-slate-50 rounded-2xl hover:bg-white border border-slate-100 hover:border-indigo-100 hover:shadow-xl transition-all duration-300">
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 bg-${feature.color}-100 group-hover:scale-110 transition-transform`}>
                <div className={`icon-${feature.icon} text-2xl text-${feature.color}-600`}></div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}