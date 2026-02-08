import { Link } from "react-router";

export default function Root() {
  return (
    <div
      id="root-route"
      style={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <h2>Web Animation Explorations</h2>
      <nav style={{ display: "flex", gap: "12px" }}>
        <Link to={"/motion"}>Motion Library</Link>
        <Link to={"/js-projects"}>{"JS Native"}</Link>
        <Link to={"/css-projects"}>CSS</Link>
      </nav>
      <p>Use react router with motion for route transitions</p>
    </div>
  );
}
