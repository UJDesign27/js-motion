import { Link } from "react-router";

export default function JSProjectsIndex() {
  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h2>CSS Projects</h2>
      <nav
        style={{
          display: "flex",
          flexWrap: "wrap",
          width: "50%",
          gap: "12px",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Link to={"/css-projects/animatedProperties"}>
          Animated CSS Properties
        </Link>
        <Link to={"/css-projects/enterExit"}>Enter Exit</Link>
        <Link to={"/css-projects/svgExplorations"}>SVG Explorations</Link>
        <Link to={"/css-projects/animatedIcons"}>Animated Icons</Link>
        <Link to={"/css-projects/toast"}>Toast</Link>
        <Link to={"/css-projects/carousel"}>Carousel</Link>
      </nav>
    </div>
  );
}
