import {
  type RouteConfig,
  index,
  layout,
  prefix,
  route,
} from "@react-router/dev/routes";
import { readdirSync } from "fs";

/* TODO:
  - Setup Easier Route Creation
*/

const fundamentalFiles = readdirSync(
  "./app/motion-projects/fundamentals"
).filter((item) => !item.includes("index"));

const tickerFiles = readdirSync("./app/motion-projects/ticker").filter(
  (item) => !item.includes("index")
);

export default [
  index("./index.tsx"),
  layout("./base.tsx", [
    ...prefix("motion", [
      index("./motion-projects/index.tsx"),
      ...prefix(
        "fundamentals",
        fundamentalFiles.map((item) =>
          route(
            `${item.split(".")[0]}`,
            `./motion-projects/fundamentals/${item}`
          )
        )
      ),
      ...prefix(
        "ticker",
        tickerFiles.map((item) =>
          route(`${item.split(".")[0]}`, `./motion-projects/ticker/${item}`)
        )
      ),
    ]),
    ...prefix("js-projects", [
      index("./js-projects/index.tsx"),
      route("requestAnimationFrame", "./js-projects/RequestAnimationFrame.tsx"),
      route("intersectionObserver", "./js-projects/IntersectionObserver.tsx"),
      route("webAnimation", "./js-projects/WebAnimation.tsx"),
      route("viewTransition", "./js-projects/ViewTransition.tsx"),
    ]),
    ...prefix("css-projects", [
      index("./css-projects/index.tsx"),
      route("animatedProperties", "./css-projects/AnimatedProperties.tsx"),
      route("animatedIcons", "./css-projects/AnimatedIcons.tsx"),
      route("svgExplorations", "./css-projects/SvgExplorations.tsx"),
      route("enterExit", "./css-projects/EnterExit.tsx"),
      route("toast", "./css-projects/Toast.tsx"),
      route("carousel", "./css-projects/Carousel.tsx"),
    ]),
  ]),
] satisfies RouteConfig;
