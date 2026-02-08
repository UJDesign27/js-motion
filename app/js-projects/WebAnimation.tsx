import { useEffect, useRef } from "react";

export default function WebAnimations() {
  const elemRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const keyframes: Keyframe[] = [
      { transform: "rotateZ(0deg)" },
      { transform: "rotateZ(360deg)" },
    ];
    const keyframes2: Keyframe[] = [
      { backgroundColor: "blue" },
      { backgroundColor: "aquamarine" },
    ];
    const opts: KeyframeEffectOptions = {
      duration: 1000,
      iterations: Infinity,
      direction: "alternate",
    };
    const k1: KeyframeEffect = new KeyframeEffect(null, keyframes, opts);
    if (elemRef.current) {
      const anim = elemRef.current.animate(
        k1.getKeyframes(),
        k1.getComputedTiming()
      );
      const x = anim.effect as KeyframeEffect;
      setInterval(() => x.setKeyframes(keyframes2), 2000);
      setInterval(() => x.setKeyframes(keyframes), 4000);
    }
  });
  return (
    <div
      ref={elemRef}
      style={{
        width: "100px",
        height: "100px",
        backgroundColor: "orange",
        borderRadius: "10px",
      }}
    ></div>
  );
}
