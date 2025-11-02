"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleScroll = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false);
    }
  };

  const items = [
    { label: "O Problema", id: "problema" },
    { label: "Espécies", id: "especies" },
    { label: "Estatísticas", id: "dados" },
    { label: "A proposta", id: "evidente" },
    { label: "Comunidade", id: "comunidade" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-transparent flex justify-center">
      {/* MENU DESKTOP CENTRALIZADO */}
      <div className="hidden md:flex justify-center w-full mt-8">
        <motion.ul
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="menu-bar flex items-center rounded-full bg-black/40 backdrop-blur-md px-6 py-3 shadow-lg"
        >
          {items.map((item) => (
            <motion.li
              key={item.id}
              className="relative list-none text-white font-semibold font-sans mx-2 cursor-pointer whitespace-nowrap select-none"
              whileHover="hover"
              initial="rest"
              animate="rest"
            >
              <motion.div
                onClick={() => handleScroll(item.id)}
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
                {/* Fundo animado */}
                <motion.span
                  className="absolute inset-0 rounded-full -z-10"
                  variants={{
                    rest: {
                      background: "rgba(0,0,0,0)",
                      boxShadow: "0px 0px 0px rgba(0,0,0,0)",
                      scale: 1,
                    },
                    hover: {
                      background: "linear-gradient(to bottom, #e8edec, #d2d1d3)",
                      boxShadow: "0px 3px 20px rgba(0, 0, 0, 1)",
                      scale: 1.15,
                      transition: { duration: 0.25 },
                    },
                  }}
                />
                <span className="relative z-10">{item.label}</span>
              </motion.div>
            </motion.li>
          ))}
        </motion.ul>
      </div>

      {/* BOTÃO MENU MOBILE */}
      <button
        className="md:hidden absolute right-6 top-6 flex flex-col gap-[5px] w-8 z-50"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span
          className={`h-[3px] bg-white rounded transition-all duration-300 ${
            menuOpen ? "rotate-45 translate-y-[8px]" : ""
          }`}
        />
        <span
          className={`h-[3px] bg-white rounded transition-all duration-300 ${
            menuOpen ? "opacity-0" : ""
          }`}
        />
        <span
          className={`h-[3px] bg-white rounded transition-all duration-300 ${
            menuOpen ? "-rotate-45 -translate-y-[8px]" : ""
          }`}
        />
      </button>

      {/* MENU MOBILE DROPDOWN */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="absolute top-full left-0 w-full bg-[#1c0101]/95 backdrop-blur-md text-white flex flex-col items-center gap-5 py-8 shadow-lg md:hidden"
          >
            {items.map((item) => (
              <button
                key={item.id}
                onClick={() => handleScroll(item.id)}
                className="text-lg font-medium hover:text-[#ff3333] transition"
              >
                {item.label}
              </button>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
