import { useState } from "react";
import "./vt.css";

export default function ViewTransition() {
  return (
    <div
      style={{
        width: "100%",
        height: "fit-content",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "start",
        paddingBlock: "40px",
        gap: "40px",
      }}
    >
      {/* <Demo1 /> */}
      <LayoutAnim />
    </div>
  );
}
const clrArr = [
  "#e02424ff",
  "#4254faff",
  "#1fff39ff",
  "#ebe534ff",
  "#f709e3ff",
];

export function Demo1() {
  const [currImage, setCurrImage] = useState("");
  const imgArr = new Array(5)
    .fill(1, 0, 5)
    .map((_, idx) => `/image${idx + 1}.jpg`);
  return (
    <div
      style={{
        width: "900px",
        height: "600px",
        border: "2px solid orange",
        borderRadius: "10px",
        padding: "20px",
        display: "flex",
        gap: "20px",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          width: "200px",
          border: "2px solid gray",
          padding: "20px",
          justifyContent: "center",
        }}
      >
        {imgArr.map((item, idx) => (
          <div
            key={idx}
            onClick={() => {
              document.startViewTransition(() => setCurrImage(item));
            }}
            style={{
              aspectRatio: "1 / 1",
              width: "100%",
              overflow: "hidden",
              cursor: "pointer",
            }}
          >
            <img
              src={item}
              style={{
                objectFit: "cover",
                width: "100%",
                height: "100%",
                borderRadius: "10px",
              }}
            />
          </div>
        ))}
      </div>
      <div
        id="viewer"
        style={{
          viewTransitionName: "vt-elem",
          width: "100%",
          height: "100%",
          backgroundColor: "lightgoldenrodyellow",
          overflow: "hidden",
          borderRadius: "20px",
          border: `4px solid ${clrArr[Math.floor(Math.random() * 5)]}`,
        }}
      >
        <img
          src={currImage}
          style={{
            objectFit: "cover",
            width: "100%",
            height: "100%",
          }}
        />
      </div>
    </div>
  );
}

export function LayoutAnim() {
  const [items, setItems] = useState([
    "Item1",
    "Item2",
    "Item3",
    "Item4",
    "Item5",
  ]);
  function shuffleItems() {
    document.startViewTransition(() =>
      setItems([...items.slice(1, items.length), items[0]])
    );
  }
  return (
    <div
      style={{
        width: "900px",
        height: "fit-content",
        border: "2px solid green",
        borderRadius: "10px",
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        padding: "15px",
      }}
    >
      {items.map((item, idx) => (
        <div
          key={idx}
          style={{
            // @ts-expect-error ttt
            viewTransitionClass: "vt-la",
            viewTransitionName: item,
            paddingBlock: "12px",
            borderRadius: "20px",
            backgroundColor: clrArr[idx],
          }}
        >
          <h3 style={{ color: "black", textAlign: "center", margin: 0 }}>
            {item}
          </h3>
        </div>
      ))}
      <button
        onClick={() => shuffleItems()}
        style={{
          marginBlock: "8px",
          width: "fit-content",
          alignSelf: "center",
          paddingInline: "40px",
        }}
      >
        Shuffle
      </button>
    </div>
  );
}
