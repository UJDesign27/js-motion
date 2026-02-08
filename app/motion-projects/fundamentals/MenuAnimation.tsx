import { stagger } from "motion";
import * as motion from "motion/react-client";
import { useState } from "react";

export default function MenuAnimation() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <motion.div
      initial={false}
      animate={isOpen ? "open" : "hidden"}
      style={{
        width: "600px",
        height: "450px",
        backgroundColor: "aquamarine",
        borderRadius: "30px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <h6 style={{ position: "fixed", bottom: 5, left: 5, color: "white" }}>
        Variant Propagation and Orchestration?? (see orchestration for nav,ul,li
        elements)
      </h6>
      <motion.button
        id="menu-button"
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: "60px",
          height: "60px",
          position: "absolute",
          top: "15px",
          left: "15px",
          backgroundColor: "white",
          padding: 0,
          borderRadius: "35px",
          zIndex: 2,
        }}
      >
        <motion.svg width={"100%"} height={"100%"} viewBox={"0 0 150 150"}>
          <motion.g
            style={{ stroke: "black", strokeWidth: "8px" }}
            strokeLinecap={"round"}
          >
            <motion.path
              initial={false}
              variants={{
                hidden: { d: "M 45,50 105,50" },
                open: { d: "M 45,40 105,100" },
              }}
            ></motion.path>
            <motion.path
              initial={false}
              variants={{
                hidden: { d: "M 45,70 105,70", opacity: 1 },
                open: { d: "M 45,70 105,70", opacity: 0 },
              }}
            ></motion.path>
            <motion.path
              initial={false}
              variants={{
                hidden: { d: "M 45,90 105,90" },
                open: { d: "M 45,100 105,40" },
              }}
            ></motion.path>
          </motion.g>
        </motion.svg>
      </motion.button>
      <motion.div
        id="menu-content"
        variants={{
          hidden: {
            clipPath: "circle(0px at 45px 45px)",
            transition: {
              duration: 0.7,
              ease: "easeOut",
              when: "afterChildren",
              delayChildren: 0.2,
            },
          },
          open: {
            clipPath: "circle(150% at 45px 45px)",
            transition: {
              duration: 0.3,
              when: "beforeChildren",
              delayChildren: 0.1,
            },
          },
        }}
        style={{
          backgroundColor: "white",
          width: "60%",
          height: "100%",
          position: "absolute",
          top: 0,
          left: 0,
        }}
      >
        <motion.nav
          variants={{
            open: {
              transition: { staggerChildren: 0.07, delayChildren: 0.2 },
            },
            hidden: {
              transition: { staggerChildren: 0.05, staggerDirection: -1 },
            },
          }}
          style={{
            paddingInline: "40px",
            marginTop: "140px",
          }}
        >
          <motion.ul
            variants={{
              open: {
                transition: { staggerChildren: 0.07, delayChildren: 0.2 },
              },
              hidden: {
                transition: { staggerChildren: 0.05, staggerDirection: -1 },
              },
            }}
            style={{
              gap: "30px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {[1, 2, 3, 4].map((_, idx) => (
              <NavItem key={idx} />
            ))}
          </motion.ul>
        </motion.nav>
      </motion.div>
    </motion.div>
  );
}

function NavItem() {
  return (
    <motion.li
      variants={{
        hidden: {
          opacity: 0,
          y: 60,
          transition: {
            delayChildren: stagger(0.2),
            when: "afterChildren",
            y: { stiffness: 1000, velocity: -100 },
          },
        },
        open: {
          opacity: 1,
          y: 0,
          transition: {
            delayChildren: stagger(0.2),
            when: "beforeChildren",
            y: { stiffness: 1000 },
          },
        },
      }}
      style={{ display: "flex", gap: "20px" }}
      whileHover={{
        scale: 1.05,
        transition: {
          duration: 0.2,
          type: "spring",
          bounce: 0.2,
          stiffness: 500,
          damping: 20,
        },
      }}
    >
      <motion.div
        style={{
          width: "40px",
          height: "40px",
          aspectRatio: "1 / 1",
          border: "2px solid blue",
          borderRadius: "25px",
        }}
      ></motion.div>
      <motion.div
        style={{
          width: "100%",
          height: "40px",
          borderRadius: "10px",
          border: "2px solid blue",
        }}
      ></motion.div>
    </motion.li>
  );
}
