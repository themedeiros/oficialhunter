"use client";
import { motion } from "framer-motion";

export default function MenuBar() {
  const items = ["O Problema", "Espécies", "Estátisticas", "A proposta", "Comunidade"];

  return (
    <motion.ul
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="menu-bar flex items-center rounded-full bg-black/40 backdrop-blur-md px-4 py-2 mt-12 shadow-lg"
    >
      {items.map((item, i) => (
        <motion.li
          key={item}
          className="relative list-none text-white font-semibold font-sans mx-2 cursor-pointer whitespace-nowrap select-none"
          whileHover="hover"
          initial="rest"
          animate="rest"
        >
          <motion.div
            className="relative flex items-center justify-center px-4 py-2 rounded-full overflow-hidden"
            variants={{
              rest: { color: "#ffffff", y: 0, scale: 1 },
              hover: {
                color: "#000000",
                y: -2,
                scale: 1.1,
                transition: { type: "spring", stiffness: 300, damping: 15 },
              },
            }}
          >
            {/* Fundo animado controlado pelo mesmo estado */}
            <motion.span
              className="absolute inset-0 rounded-full -z-10"
              variants={{
                rest: {
                  background: "rgba(0,0,0,0)",
                  boxShadow: "0px 0px 0px rgba(0,0,0,0)",
                  scale: 1,
                },
                hover: {
                  background:
                    "linear-gradient(to bottom, #e8edec, #d2d1d3)",
                  boxShadow: "0px 3px 20px rgba(0, 0, 0, 1)",
                  scale: 1.15,
                  transition: { duration: 0.25 },
                },
              }}
            />
            <span className="relative z-10">{item}</span>
          </motion.div>
        </motion.li>
      ))}
    </motion.ul>
  );
}
