const WaveDivider = ({ flip = false }) => (
  <div className={`w-full overflow-hidden leading-none ${flip ? "rotate-180" : ""}`}>
    <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-16 md:h-24">
      <path
        d="M0,60 C360,120 720,0 1080,60 C1260,90 1380,30 1440,60 L1440,120 L0,120 Z"
        fill="hsl(200 55% 15%)"
        opacity="0.4"
      />
      <path
        d="M0,80 C240,40 480,100 720,60 C960,20 1200,90 1440,50 L1440,120 L0,120 Z"
        fill="hsl(345 65% 65%)"
        opacity="0.08"
      />
    </svg>
  </div>
);

export default WaveDivider;
