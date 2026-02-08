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
      <h2>JS Projects</h2>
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
        <Link to={"/js-projects/requestAnimationFrame"}>
          Request Animation Frame
        </Link>
        <Link to={"/js-projects/intersectionObserver"}>
          Intersection Observer
        </Link>
        <Link to={"/js-projects/webAnimation"}>
         Web Animation 
        </Link>
        <Link to={"/js-projects/viewTransition"}>View Transition</Link>
      </nav>
    </div>
  );
}
