"use client";

export default function TesteBackgroundFull() {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        backgroundColor: "red",
        zIndex: 0, // sem negativo
      }}
    >
      <div
        style={{
          position: "relative",
          zIndex: 1,
          color: "white",
          fontSize: "2rem",
          textAlign: "center",
          marginTop: "50vh",
        }}
      >
        Conteúdo em cima do fundo
      </div>
    </div>
  );
}
