function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12 border-t border-slate-800" data-name="footer" data-file="components/Footer.js">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div>
                <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                        <div className="icon-zap text-white text-lg"></div>
                    </div>
                    <span className="font-bold text-xl text-white">StudyAI</span>
                </div>
                <p className="text-slate-400">Making learning accessible, efficient, and fun for students worldwide.</p>
            </div>
            
            <div>
                <h4 className="font-bold mb-4">Product</h4>
                <ul className="space-y-2 text-slate-400">
                    <li><a href="#" className="hover:text-white">Features</a></li>
                    <li><a href="#" className="hover:text-white">Pricing</a></li>
                    <li><a href="#" className="hover:text-white">For Schools</a></li>
                </ul>
            </div>

            <div>
                <h4 className="font-bold mb-4">Legal</h4>
                <ul className="space-y-2 text-slate-400">
                    <li><a href="#" className="hover:text-white">Privacy</a></li>
                    <li><a href="#" className="hover:text-white">Terms</a></li>
                </ul>
            </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 text-center text-slate-400">
            <p className="mb-2">© 2026 StudyAI. All rights reserved.</p>
            <p className="font-medium text-indigo-400">Beyond infinity and done by Vishnu priya, vyshnavi, jayeni</p>
        </div>
      </div>
    </footer>
  );
}