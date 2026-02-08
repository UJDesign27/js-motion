import { X } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";

// Toast Component
/* TODO:
    - Time Bar as border
    - Stack order: ^ < < ...
    - On Layout Change, Pop out of layout, animate to new layout and pass back to layout
    - toast(<text>) || toast(components)
    - Update state like from pending to success
    - Queue simultaneously toasts
    - Unmount after timeout
*/

export default function RAFDemo() {
  const [toastNum, setToastNum] = useState<number[]>([]);
  function handleToastAdd() {
    setToastNum([...toastNum, Math.round(Math.random() * 200)]);
    // setTimeout(() => setToastNum((v) => v - 1), 4500);
  }
  function handleToastRemove(id: number) {
    setToastNum(toastNum.filter((item) => item != id));
  }
  return (
    <div style={container}>
      <button
        style={{
          position: "absolute",
          bottom: 40,
        }}
        onClick={() => handleToastAdd()}
      >
        Toast
      </button>
      <div style={toastContainer}>
        {toastNum.map((item) => (
          <Toast key={item} handleToastRemove={handleToastRemove} id={item} />
        ))}
      </div>
    </div>
  );
}

function Toast({
  handleToastRemove,
  id,
}: {
  handleToastRemove: (id: number) => void;
  id: number;
}) {
  const targetRef = useRef<HTMLDivElement>(null);
  const animId = useRef<number | null>(null);
  const prevTop = useRef(-1);
  useEffect(() => {
    const toastElem = targetRef.current;
    if (!toastElem || animId.current) return;
    const toastRect = toastElem.getBoundingClientRect();

    const leftTarget = toastRect.left;
    const topTarget = toastRect.top;
    // console.log(
    //   "TARGET:",
    //   topTarget,
    //   "TOP:",
    //   toastRect.top,
    //   "For:",
    //   toastElem.id
    // );

    const topVal = prevTop.current == -1 ? 1000 : prevTop.current;

    toastElem.style.left = `${leftTarget}px`;
    toastElem.style.position = "fixed";
    toastElem.style.width = `${toastRect.width}px`;

    animId.current = animateElement(
      toastElem,
      "top",
      topVal,
      topTarget,
      200,
      () => {
        toastElem.style.top = `${topTarget}px`;
        toastElem.style.position = "static";
        animId.current = null;
        prevTop.current = topTarget;
      }
    );

    return () => {
      console.log("UNMOUNTING", id);
      if (animId.current) {
        return;
      }
    };
  });

  function exitAnimation(callback: () => void) {
    const toastElem = targetRef.current;
    if (!toastElem || animId.current) return;
    const toastRect = toastElem.getBoundingClientRect();
    const leftTarget = toastRect.left;
    const topTarget = toastRect.top;
    toastElem.style.left = `${leftTarget}px`;
    toastElem.style.position = "fixed";
    toastElem.style.width = `${toastRect.width}px`;
    animateElement(toastElem, "top", topTarget, 1000, 200, callback);
  }
  return (
    <div
      id={`toast-${id}`}
      ref={targetRef}
      style={{
        backgroundColor: "#2f2f2fff",
        minHeight: "84px",
        borderRadius: "15px",
        height: "84px",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          paddingInline: "20px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <button
          onClick={() => {
            exitAnimation(() => handleToastRemove(id));
          }}
          style={{
            position: "absolute",
            right: 10,
            backgroundColor: "transparent",
            border: "none",
            padding: 0,
            top: 10,
          }}
        >
          <X />
        </button>
        <h5 style={{ marginBlock: 0 }}>
          {`Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore,
          iusto!: ` + id}
        </h5>
      </div>
    </div>
  );
}

const container: CSSProperties = {
  display: "flex",
  position: "relative",
  justifyContent: "center",
  alignItems: "center",
  width: "100%",
  height: "100vh",
};

const toastContainer: CSSProperties = {
  position: "absolute",
  bottom: 100,
  border: "2px solid #ffffff11",
  justifyContent: "start",
  display: "flex",
  width: "350px",
  maxHeight: "100vh",
  overflowY: "auto",
  overflowX: "hidden",
  padding: "5px",
  flexDirection: "column",
  gap: "20px",
};

function animateElement(
  elem: HTMLElement,
  styleProp: keyof CSSStyleDeclaration,
  currVal: number,
  targetVal: number,
  duration: number,
  finishCallback?: () => void
) {
  let prevDt = -1;
  const isTargetUp = targetVal - currVal > 0;
  let currAnimVal = currVal;
  const animationOffset = (currVal - targetVal) / duration;
  function animateFrame(dt: number) {
    const t = prevDt == -1 ? 0 : dt - prevDt;
    currAnimVal -= animationOffset * t;
    if (isTargetUp ? currAnimVal < targetVal : currAnimVal > targetVal) {
      // console.log("RAF", currAnimVal, targetVal, currVal, isTargetUp);
      //@ts-expect-error style type
      elem.style[styleProp] = `${currAnimVal}px`;
      prevDt = dt;
      requestAnimationFrame(animateFrame);
    } else {
      if (finishCallback) finishCallback();
    }
  }
  return requestAnimationFrame(animateFrame);
}
