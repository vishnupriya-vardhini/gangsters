function Robot({ mouseX, mouseY }) {
  // Calculate positions directly in render for immediate responsiveness
  // Using window dimensions to normalize the mouse position (-1 to 1)
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;
  
  // If mouseX/Y are 0 (initial load), default to looking forward (center)
  const isInitial = mouseX === 0 && mouseY === 0;
  const currentX = isInitial ? centerX : mouseX;
  const currentY = isInitial ? centerY : mouseY;
  
  const xPercent = (currentX - centerX) / centerX;
  const yPercent = (currentY - centerY) / centerY;
  
  // Enhanced movement ranges
  const eyeX = xPercent * 12; 
  const eyeY = yPercent * 8;
  const bodyX = xPercent * 20;
  const bodyY = yPercent * 20;

  return (
    <div 
      className="relative w-64 h-64 md:w-80 md:h-80 transition-transform duration-75 ease-out will-change-transform"
      style={{
        transform: `translate(${bodyX}px, ${bodyY}px)`
      }}
      data-name="robot-component"
      data-file="components/Robot.js"
    >
      <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-2xl">
        {/* Antenna */}
        <line x1="100" y1="20" x2="100" y2="50" stroke="#4f46e5" strokeWidth="4" />
        <circle cx="100" cy="20" r="6" fill="#ec4899" className="animate-pulse" />
        
        {/* Head */}
        <rect x="50" y="50" width="100" height="80" rx="20" fill="white" stroke="#4f46e5" strokeWidth="4" />
        
        {/* Face Screen */}
        <rect x="60" y="65" width="80" height="50" rx="10" fill="#1e293b" />
        
        {/* Eyes Container */}
        <g transform={`translate(${eyeX}, ${eyeY})`}>
            {/* Left Eye */}
            <circle cx="80" cy="85" r="8" fill="#38bdf8" />
            <circle cx="82" cy="83" r="3" fill="white" opacity="0.8" />
            
            {/* Right Eye */}
            <circle cx="120" cy="85" r="8" fill="#38bdf8" />
            <circle cx="122" cy="83" r="3" fill="white" opacity="0.8" />
        </g>
        
        {/* Mouth - Slight curve changes with vertical movement for expression */}
        <path 
            d={`M 85 ${105 + yPercent * 2} Q 100 ${110 + yPercent * 2} 115 ${105 + yPercent * 2}`} 
            stroke="#38bdf8" 
            strokeWidth="3" 
            strokeLinecap="round" 
        />
        
        {/* Neck */}
        <rect x="85" y="130" width="30" height="15" fill="#94a3b8" />
        
        {/* Body */}
        <path d="M 40 145 C 40 145 40 145 40 145 L 160 145 C 170 145 175 155 170 165 L 150 195 C 145 200 135 200 130 200 L 70 200 C 65 200 55 200 50 195 L 30 165 C 25 155 30 145 40 145 Z" fill="white" stroke="#4f46e5" strokeWidth="4" />
        
        {/* Chest Detail */}
        <circle cx="100" cy="170" r="15" fill="#e2e8f0" />
        <path d="M 95 170 L 105 170 M 100 165 L 100 175" stroke="#4f46e5" strokeWidth="3" strokeLinecap="round" />
      </svg>
      
      {/* Floating Elements around robot */}
      <div className="absolute top-0 right-0 animate-bounce animation-delay-2000">
         <div className="icon-sparkles text-yellow-400 text-3xl"></div>
      </div>
      <div className="absolute bottom-10 left-0 animate-pulse">
         <div className="icon-brain text-pink-400 text-3xl"></div>
      </div>
    </div>
  );
}