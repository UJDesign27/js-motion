/* eslint-disable react-hooks/exhaustive-deps */
import { motion } from "motion/react";
import { Ticker } from "./Ticker";

const imgWidths = [150, 250, 400, 600];
const sampleText = [
  "New product launch is scheduled",
  "Our quarterly report has been released",
  "Market up 1.2%",
  "Company",
];

export default function TickerExampleImage() {
  return (
    <>
      <div
        id="square-items"
        style={{ height: "100%", border: "2px solid white" }}
      >
        <Ticker axis="x" durationPerItem={3} isDraggable={true}>
          {[1, 2, 3, 4].map((item) => (
            <TickerSampleImage key={item} item={item} />
          ))}
        </Ticker>
      </div>
      {/* <div
        id="vary-width"
        style={{ height: "100%", border: "2px solid white" }}
      >
        <Ticker axis="x" durationPerItem={3}>
          {[1, 2, 3, 4].map((item) => (
            <TickerSampleImage varyWidth key={item} item={item} />
          ))}
        </Ticker>
      </div>
      <div id="text" style={{ height: "100%", border: "2px solid white" }}>
        <Ticker axis="x" durationPerItem={1}>
          {[1, 2, 3, 4].map((item) => (
            <h4 key={item}>{sampleText[item]}</h4>
          ))}
        </Ticker>
      </div> */}
      {/* <div id="vary" style={{ height: "100%", border: "2px solid white" }}>
        <Ticker axis="x" durationPerItem={3}>
          {[1, 2, 3, 4].map((item) => (
            <TickerSampleImage varyHeight varyWidth key={item} item={item} />
          ))}
        </Ticker>
      </div> */}
      {/* <div
        id="vertical"
        style={{
          height: "100vh",
          width: "fit-content",
          border: "2px solid white",
          display: "flex",
          gap: 20,
        }}
      >
        <Ticker axis="y" durationPerItem={3}>
          {[1, 2, 3, 4].map((item) => (
            <TickerSampleImage key={item} item={item} />
          ))}
        </Ticker>
        <Ticker axis="y" durationPerItem={3}>
          {[1, 2, 3, 4].map((item) => (
            <TickerSampleImage varyHeight key={item} item={item} />
          ))}
        </Ticker>
        <Ticker axis="y" durationPerItem={1}>
          {[1, 2, 3, 4].map((item) => (
            <h4 style={{ marginInline: 30, textWrap: "nowrap" }} key={item}>
              {sampleText[item]}
            </h4>
          ))}
        </Ticker>
      </div> */}
    </>
  );
}

function TickerSampleImage({
  item,
  varyHeight = false,
  varyWidth = false,
  height = 300,
  width = 300,
}: {
  item: number;
  height?: number;
  width?: number;
  varyHeight?: boolean;
  varyWidth?: boolean;
}) {
  return (
    <motion.div
      style={{ height: varyHeight ? imgWidths[item] + "px" : height + "px" }}
    >
      <img
        draggable={false}
        src={`/image${item}.jpg`}
        style={{
          width: varyWidth ? imgWidths[item] + "px" : width + "px",
          height: "100%",
          objectFit: "cover",
        }}
      />
    </motion.div>
  );
}
