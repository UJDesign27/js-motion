import "./ap.css";

export default function AnimatedProperties() {
  return (
    <div
      className="base"
      style={{
        display: "flex",
        gap: 30,
        paddingBlock: "100px",
        flexDirection: "column",
      }}
    >
      <svg style={{ position: "absolute" }} viewBox="0px 0px 200px 200px">
        <defs>
          <mask id="circle-mask">
            <polygon points="0,200 100,50 100,150 200,0" fill="#ffffffff">
              <animate
                attributeName="points"
                values="0,200 0,0 200,100 100,0;0,200 100,50 100,150 200,0;0,200 0,0 200,100 100,0"
                dur="2s"
                repeatCount="indefinite"
              />
            </polygon>
          </mask>
          <filter id="g_blur">
            <feGaussianBlur stdDeviation="0" in="SourceGraphic" result="BLUR">
              <animate
                attributeName="stdDeviation"
                values="0;5;0"
                dur="2s"
                repeatCount="indefinite"
              />
            </feGaussianBlur>
          </filter>
        </defs>
      </svg>
      <div className="animated-gradient"></div>
      <div className="animated-border"></div>
      <div className="animated-filters"></div>
      <div className="animated-clippath"></div>
      <div className="animated-mask"></div>
    </div>
  );
}
