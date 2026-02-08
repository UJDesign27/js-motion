/* eslint-disable react-hooks/exhaustive-deps */
import {
  MotionValue,
  type AnimationPlaybackControlsWithThen
} from "motion";
import {
  motion,
  useAnimate,
  useInView,
  useMotionValue,
  useSpring
} from "motion/react";
import React, { Children, useEffect, useRef, useState } from "react";

/* TODO:
 - Duration Per Item (0 is static)
 - Draggable
 - Scrollable
 - Interaction on click
*/
export function Ticker({
  axis = "x",
  durationPerItem = 2,
  gap = 20,
  isDraggable = false,
  isStopOnHover = false,
  pauseNotInView = false,
  direction = -1,
  time,
  children,
}: {
  children: React.ReactNode;
  durationPerItem?: number;
  direction?: -1 | 1;
  gap?: number;
  axis?: "x" | "y";
  pauseNotInView?: boolean;
  isDraggable?: boolean;
  time?: MotionValue;
  isStopOnHover?: boolean;
}) {
  const ulX = useMotionValue(0);
  const ulXWithSpring = useSpring(ulX, {
    bounce: 0.8,
    stiffness: 154,
    damping: 21,
  });
  const [cloneNum, setCloneNum] = useState(0);
  const [scopeRef, animate] = useAnimate<HTMLUListElement>();
  const [isReady, setIsReady] = useState(false);
  // Can use state instead of ref to trigger rerender and remove isReady
  const liLengthRef = useRef(0);
  let dragOriginalOffset = 0;
  let currDragAnimation: AnimationPlaybackControlsWithThen | null = null;
  ulX.on("change", (v) => {
    console.log("VELO", ulX.getVelocity(), ulX.get());
    if (v <= -1260) {
      if (currDragAnimation) {
        console.log(
          currDragAnimation?.duration,
          currDragAnimation?.time,
          currDragAnimation?.startTime
        );
        const v = ulX.getVelocity();
        const x = ulX.get();
        currDragAnimation.stop();
        ulX.set(0);
        const anim = animate(ulX, x + Math.abs(x) * (v / 200), {
          duration: Math.abs(v / 100),
          ease: "linear",
          onUpdate(latest) {
            dragOriginalOffset = latest;
          },
        });
      }
    }
  });

  // Setup Clone Ticker Items
  useEffect(() => {
    const liElems = scopeRef.current.querySelectorAll("li");
    const tickerElems = scopeRef.current.querySelectorAll("#ticker-item");
    if (!liElems.length || !tickerElems.length) return;
    const liElemsLength = getDistanceOfElems(liElems, axis);
    liLengthRef.current = liElemsLength;
    const tickerItemsLen = getDistanceOfElems(tickerElems, axis);

    const ulLength =
      axis == "x"
        ? scopeRef.current.clientWidth
        : scopeRef.current.clientHeight;
    let largestElemLength = 0;
    liElems.forEach((elem) =>
      elem.clientWidth > largestElemLength
        ? (largestElemLength = elem.clientWidth)
        : null
    );
    if (liElemsLength < ulLength + largestElemLength) {
      const multiplier = Math.ceil(
        (ulLength + largestElemLength) / tickerItemsLen
      );
      setCloneNum(multiplier);
    } else {
      setIsReady(true);
    }
  }, [cloneNum]);

  const elems: React.ReactNode[] = [];
  Children.forEach(children, (child, idx) =>
    elems.push(
      <TickerItem
        key={`${idx}${Math.floor(liLengthRef.current)}`}
        wrapDistance={liLengthRef.current}
      >
        {child}
      </TickerItem>
    )
  );

  for (let i = 0; i < cloneNum; i++) {
    Children.forEach(children, (child, idx) =>
      elems.push(
        <TickerItem key={idx} isClone={true}>
          {child}
        </TickerItem>
      )
    );
  }

  return (
    <motion.div
      drag={isDraggable ? axis : false}
      onDrag={(_, info) => ulX.set(info.offset.x + dragOriginalOffset)}
      onDragStart={() => (currDragAnimation ? currDragAnimation.stop() : null)}
      onDragEnd={(_, info) => {
        const v = info.velocity.x;
        const x = ulX.get();
        const anim = animate(ulX, x + Math.abs(x) * (v / 200), {
          duration: Math.abs(v / 100),
          ease: "linear",
          onUpdate(latest) {
            dragOriginalOffset = latest;
          },
        });
        currDragAnimation = anim;
      }}
      transformTemplate={() => "none"}
      id="ticker-container"
      style={{ width: "100%", overflow: "hidden" }}
    >
      <motion.ul
        dragListener={false}
        id="ticker-list"
        ref={scopeRef}
        style={{
          x: ulX,
          display: "flex",
          flexDirection: axis == "x" ? "row" : "column",
          gap,
        }}
      >
        {elems}
      </motion.ul>
    </motion.div>
  );
}

// Wrap Based On Direction
// Reset

export function TickerItem({
  children,
  isClone = false,
  wrapDistance,
}: {
  children: React.ReactNode;
  isClone?: boolean;
  wrapDistance?: number;
}) {
  const targetRef = useRef<HTMLLIElement>(null);
  const isInView = useInView(targetRef, { initial: true });
  useEffect(() => {
    const elemCoords = targetRef.current?.getBoundingClientRect();
    if (!elemCoords) return;
    // When to wrap
    if (!isInView && elemCoords.x < 0) {
      console.log("WRAPING ELEM");
    }
    // Reset Back
  }, [isInView]);
  return (
    <motion.li
      ref={targetRef}
      id={isClone ? "clone-item" : "ticker-item"}
      style={{ listStyle: "none" }}
    >
      {children}
    </motion.li>
  );
}

function getDistanceOfElems(elems: NodeListOf<Element>, axis: "x" | "y") {
  const firstItem = elems[0].getBoundingClientRect();
  const lastItme = elems[elems.length - 1].getBoundingClientRect();
  return axis == "x"
    ? Math.abs(lastItme.right - firstItem.left)
    : Math.abs(lastItme.bottom - firstItem.top);
}
