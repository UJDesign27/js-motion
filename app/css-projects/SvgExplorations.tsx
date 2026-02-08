import "./se.css";
/* TODO:
    - SVG Filter Animations
*/
export default function SvgExplorations() {
  return (
    <div className="container">
      <div className="basic-anim">
        <svg width={"100%"} height={"100%"} viewBox="0 0 100 100">
          <circle
            cx={"50%"}
            cy={"50%"}
            fill="red"
            r={"26px"}
            stroke="white"
            strokeWidth={"2px"}
            pathLength={"100"}
            strokeDasharray={"10, 90"}
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div className="path-anim">
        <svg width={"100%"} height={"100%"} viewBox="0 0 200 200">
          <defs>
            <path
              id="swing-path"
              d="M 100 20 Q 100 100 100 180"
              stroke="white"
              strokeWidth={"3px"}
              fill="none"
              strokeLinecap="round"
            ></path>
          </defs>
          <use href="#swing-path" />
        </svg>
      </div>
      <div className="group-anim">
        <svg width={"100%"} height={"100%"} viewBox="0 0 200 200">
          <use href="#swing-path" x="-90px" y="0px" />
          <use href="#swing-path" x="-60px" y="0px" />
          <use href="#swing-path" x="-30px" y="0px" />
          <use href="#swing-path" x="0px" y="0px" />
          <use href="#swing-path" x="30px" y="0px" />
          <use href="#swing-path" x="60px" y="0px" />
          <use href="#swing-path" x="90px" y="0px" />
        </svg>
      </div>
      <div className="grad-anim">
        <svg width={"100%"} height={"100%"} viewBox="0 0 200 200">
          <defs>
            <linearGradient id="my-lg" x1="0" x2="1" y1="0" y2="1">
              <stop offset={"0%"} style={{ stopColor: "red" }} />
              <stop id="stop2" offset={"90%"} />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width={"100%"} height={"100%"} fill="url(#my-lg)" />
        </svg>
      </div>
    </div>
  );
}
