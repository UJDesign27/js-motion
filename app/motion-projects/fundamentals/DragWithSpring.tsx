import { MotionValue, useSpring, type SpringOptions } from "motion/react";
import { motion } from "motion/react";
import { useRef, useState } from "react";

const gridLen = 10;

export default function DragWithSpring() {
  const colorRef = useRef<string[]>([]);
  const colorArr = new Array(gridLen ** 2).fill(1, 0, gridLen ** 2);
  for (let i = 0; i < colorArr.length; i++) {
    const r = Math.round(Math.random() * 255);
    const g = Math.round(Math.random() * 255);
    const b = Math.round(Math.random() * 255);
    colorArr[i] = `rgb(${r}, ${g}, ${b})`;
  }
  if (colorRef.current.length == 0) {
    colorRef.current = colorArr;
  }

  const [selectedItem, setSelectedItem] = useState(-1);

  const itemWeights = calItemEffectValue(
    selectedItem,
    gridLen,
    colorRef.current
  );
  const highestWeight = itemWeights.slice().sort((a, b) => a - b)[
    itemWeights.length - 1
  ];
  const normalizedWeights = itemWeights.map(
    (item) => (item / highestWeight) * 0.5 + 0.2
  );
  console.log(itemWeights, normalizedWeights);
  const springOpts: SpringOptions = {
    bounce: 0.4,
    damping: 25,
    stiffness: 500,
  };
  const x = useSpring(0, springOpts);
  const y = useSpring(0, springOpts);
  // Further the item: slightly more delay, less spring, more duration
  // Setup Color Hue Changer every frame
  return (
    <motion.div
      style={{
        gridTemplate: `repeat(4, 1fr) / repeat(${gridLen}, 1fr)`,
        display: "grid",
        position: "relative",
        gap: "10px",
        borderRadius: "20px",
      }}
    >
      <h6 style={{ position: "fixed", bottom: 5, left: 5, color: "white" }}>
        TODO: Finetune Spring, Color Animation,
      </h6>
      {colorRef.current.map((item, idx) => (
        <Item
          color={item}
          x={x}
          y={y}
          weight={itemWeights[idx]}
          index={idx}
          setSelectedItem={setSelectedItem}
          normalizedWeight={itemWeights[idx] / highestWeight}
        />
      ))}
    </motion.div>
  );
}

function Item({
  x,
  y,
  color,
  weight,
  index,
  setSelectedItem,
  normalizedWeight,
}: {
  x: MotionValue;
  y: MotionValue;
  color: string;
  normalizedWeight: number;
  weight: number;
  index: number;
  setSelectedItem: (num: number) => void;
}) {
  const springOpts: SpringOptions = {
    bounce: normalizedWeight,
    stiffness: 700 + weight * 10,
    damping: 30 + weight,
    mass: 1,
  };
  let modX = useSpring(x, springOpts);
  let modY = useSpring(y, springOpts);
  if (weight == 0) {
    modX = x;
    modY = y;
  }
  return (
    <motion.div
      drag
      dragSnapToOrigin
      onDragStart={() => setSelectedItem(index)}
      onDragEnd={() => setSelectedItem(-1)}
      style={{
        x: modX,
        y: modY,
        width: "70px",
        height: "70px",
        backgroundColor: color,
        borderRadius: "45px",
      }}
    ></motion.div>
  );
}

function calItemEffectValue(
  selectedIndex: number,
  gridLen: number,
  arr: string[]
) {
  const effectArr: number[][] = create2DArray(gridLen);
  console.log("TESTING", effectArr);
  if (selectedIndex == -1) return effectArr.flat();
  const augmentedArr: string[][] = [];
  for (let i = 0; i < arr.length; i++) {
    if (i % gridLen == 0) {
      augmentedArr.push([arr[i]]);
    } else {
      augmentedArr[augmentedArr.length - 1].push(arr[i]);
    }
  }
  const augIndex = [
    Math.floor(selectedIndex / gridLen),
    selectedIndex % gridLen,
  ];
  for (let i = 0; i < effectArr.length; i++) {
    for (let j = 0; j < effectArr[i].length; j++) {
      effectArr[i][j] =
        Math.abs(augIndex[0] - i) ** 2 + Math.abs(augIndex[1] - j) ** 2;
    }
  }
  return effectArr.flat();
}

function create2DArray(len: number) {
  const arr: number[][] = [];
  for (let i = 0; i < len; i++) {
    arr.push([]);
    for (let j = 0; j < len; j++) {
      arr[i].push(1);
    }
  }
  return arr;
}
