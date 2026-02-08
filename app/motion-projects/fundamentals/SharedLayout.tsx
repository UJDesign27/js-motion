import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

type Items = "orange" | "lettuce" | "apple";

const itemMap: Record<Items, string> = {
  orange: "🍊",
  lettuce: "🥬",
  apple: "🍎",
};

export default function SharedLayout() {
  const [selectedItem, setSelectedItem] = useState<Items>("orange");
  return (
    <div
      style={{
        width: "500px",
        height: "400px",
        backgroundColor: "white",
        display: "flex",
        flexDirection: "column",
        borderRadius: "30px",
        overflow: "hidden",
      }}
    >
      <nav style={{ width: "100%", paddingInline: 15 }}>
        <ul
          style={{
            display: "flex",
            justifyContent: "stretch",
            height: "40px",
            alignItems: "stretch",
            paddingInline: 0,
          }}
        >
          {Object.keys(itemMap).map((item) => (
            <motion.li
              key={item}
              initial={false}
              animate={{
                backgroundColor: item === selectedItem ? "#eee" : "#eee0",
              }}
              style={{
                color: "black",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                listStyle: "none",
                textAlign: "center",
                width: "100%",
                cursor: "pointer",
                position: "relative",
              }}
              onClick={() => setSelectedItem(item as Items)}
            >
              {`${itemMap[item as Items]} ${item}`}
              {item === selectedItem ? (
                <motion.div
                  style={underline}
                  layoutId="underline"
                  id="underline"
                />
              ) : null}
            </motion.li>
          ))}
        </ul>
      </nav>
      <main style={iconContainer}>
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedItem ? selectedItem : "empty"}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={icon}
          >
            {selectedItem ? itemMap[selectedItem] : "😋"}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

const underline: React.CSSProperties = {
  position: "absolute",
  bottom: -2,
  left: 0,
  right: 0,
  height: 2,
  background: "blue",
};

const iconContainer: React.CSSProperties = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  flex: 1,
};

const icon: React.CSSProperties = {
  fontSize: 128,
};
