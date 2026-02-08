import { useEffect, useRef } from "react";

const colors = ["red", "lightgreen", "aquamarine", "limegreen", "orange"];

export default function IntersectionObserverDemo() {
  const scrollOffset = useRef<number | null>(0);
  const isAnim = useRef(false);
  function handleScroll() {
    if (scrollOffset.current && !isAnim.current) {
      isAnim.current = true;
      smoothAnimateScroll(
        scrollOffset.current,
        400,
        () => (isAnim.current = false)
      );
    }
  }
  useEffect(() => {
    window.addEventListener("scrollend", handleScroll);
    const elems = document.querySelectorAll("[id^=item]");
    const options = {
      rootMargin: "0px 0px 0px 0px",
      scrollMargin: "0px",
      threshold: 0.25,
    };
    const observer = new IntersectionObserver((e) => {
      const scrollTop = document.documentElement.scrollTop;
      const top = e[0].boundingClientRect.top;
      if (e[0].isIntersecting) {
        scrollOffset.current = scrollTop + top;
      }
    }, options);

    for (const elem of elems) {
      observer.observe(elem);
    }
    return () => window.removeEventListener("scrollend", handleScroll);
  });
  return (
    <div
      style={{
        width: "100%",
        backgroundColor: "grey",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {colors.map((item, idx) => (
        <div
          key={idx}
          id={"item" + "-" + item}
          style={{
            width: "100%",
            height: "100vh",
            backgroundColor: item,
          }}
        ></div>
      ))}
    </div>
  );
}

function smoothAnimateScroll(
  target: number,
  duration: number,
  callback: () => void
) {
  let currAnimVal = document.documentElement.scrollTop;
  let prevDt = -1;
  const dist = (target - currAnimVal) / duration;
  const scrollDir = target - currAnimVal > 0;
  function animate(dt: number) {
    if (scrollDir ? currAnimVal < target : currAnimVal > target) {
      const t = prevDt == -1 ? 0 : dt - prevDt;
      const offset = t * dist;
      currAnimVal += offset;
      window.scrollTo(0, currAnimVal);
      prevDt = dt;
      requestAnimationFrame(animate);
    } else {
      callback();
    }
  }
  requestAnimationFrame(animate);
}
