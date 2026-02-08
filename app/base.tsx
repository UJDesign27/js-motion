import { Outlet } from "react-router";

export default function Base() {
  return (
    <div className="w-full w-fit">
      <div
        style={{
          width: "100%",
          height: "fit-content",
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          gap: "16px",
        }}
      >
        <Outlet />
      </div>
    </div>
  );
}
