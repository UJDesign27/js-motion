import { Outlet, Scripts } from "react-router";
import "./index.css";


export default function App() {
  return (
    <html>
      <head>
        <link rel="icon" href="data:image/x-icon;base64,AA" />
      </head>
      <body>
        <Outlet />
        <Scripts />
      </body>
    </html>
  );
}
