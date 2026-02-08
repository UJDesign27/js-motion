import * as motion from "motion/react-client";
import type { ReactNode } from "react";

export default function TextScroller() {
  return (
    <div style={{ color: "white" }}>
      <TextScrollerItem>Framer Motion</TextScrollerItem>
    </div>
  );
}

function TextScrollerItem({ children }: { children: ReactNode }) {
  return <motion.div>{children}</motion.div>;
}
