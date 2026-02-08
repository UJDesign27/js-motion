import { Link } from "react-router";

export default function MotionIndex() {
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
      <h2>Fundamentals</h2>
      <nav
        style={{ display: "flex", flexWrap: "wrap", width: "50%", gap: "12px" }}
      >
        <Link to={"/motion/fundamentals/CssSpring"}>Box Spring</Link>
        <Link to={"/motion/fundamentals/Drag"}>Drag</Link>
        <Link to={"/motion/fundamentals/ExitAnimation"}>Exit Animation</Link>
        <Link to={"/motion/fundamentals/HTMLContent"}>HTML Content</Link>
        <Link to={"/motion/fundamentals/Keyframes"}>Keyframes</Link>
        <Link to={"/motion/fundamentals/TransitionExplorations"}>
          Transition Explorations
        </Link>
        <Link to={"/motion/fundamentals/UseAnimationFrame"}>
          Use Animation Frame
        </Link>
        <Link to={"/motion/fundamentals/LowLevelApis"}>Low Level Apis</Link>
        <Link to={"/motion/fundamentals/MotionValues"}>Motion Values</Link>
        <Link to={"/motion/fundamentals/FollowPointer"}>Follow Pointer</Link>
        <Link to={"/motion/fundamentals/LayoutToggle"}>
          Layout Toggle With Spring
        </Link>
        <Link to={"/motion/fundamentals/MotionPath"}>Motion Along A Path</Link>
        <Link to={"/motion/fundamentals/LayoutReorder"}>Layout Reorder</Link>
        <Link to={"/motion/fundamentals/SingleCarousel"}>Single Carousel</Link>
        <Link to={"/motion/fundamentals/UseTime"}>useTime</Link>
        <Link to={"/motion/fundamentals/DragSlider"}>Drag Slider</Link>
        <Link to={"/motion/fundamentals/VariantPropagation"}>
          Variant Propagation
        </Link>
        <Link to={"/motion/fundamentals/MenuAnimation"}>Menu Animation</Link>
        <Link to={"/motion/fundamentals/DragWithSpring"}>Drag With Spring</Link>
        <Link to={"/motion/fundamentals/SharedLayout"}>Shared Layout</Link>

        <Link to={"/motion/fundamentals/ScrollApi"}>Scroll Api</Link>
        <Link to={"/motion/fundamentals/ParallaxScroll"}>Scroll: Parallax</Link>
        <Link to={"/motion/fundamentals/ElementLinkScroll"}>
          Scroll: Element Linked
        </Link>
      </nav>
      <h2>Ticker</h2>
      <nav
        style={{ display: "flex", flexWrap: "wrap", width: "50%", gap: "12px" }}
      >
        <Link to={"/motion/ticker/TickerBasic"}>Ticker Basic</Link>
        <Link to={"/motion/ticker/TickerOverflow"}>Ticker Overflow</Link>
        <Link to={"/motion/ticker/TickerVerticalScrolling"}>
          Ticker Vertical Scrolling
        </Link>
        <Link to={"/motion/ticker/Ticker Draggable"}>Ticker Draggable</Link>
        <Link to={"/motion/ticker/TickerScroll"}>Ticker Scroll</Link>
        <Link to={"/motion/ticker/TickerHoverEffect"}>Ticker Hover Effect</Link>
        <Link to={"/motion/ticker/TickerCursor"}>Ticker Cursor</Link>
      </nav>
    </div>
  );
}
