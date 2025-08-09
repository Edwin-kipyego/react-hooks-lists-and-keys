import React, { useState } from "react";

function ColorList() {
  const colors = [
    "firebrick",
    "rebeccapurple",
    "salmon",
    "darkslategray",
    "hotpink",
    "mediumseagreen",
    "goldenrod",
    "steelblue",
    "orchid",
    "darkorange",
    "mediumslateblue",
    "crimson",
  ];

  const [toast, setToast] = useState(null);

  const handleCopy = (color) => {
    navigator.clipboard.writeText(color);
    setToast(`Copied "${color}" to clipboard!`);
    setTimeout(() => setToast(null), 1500);
  };

  return (
    <>
      <div style={styles.container}>
        <h1 style={styles.heading}> My Favorite CSS Colors</h1>
        <ol style={styles.list}>
          {colors.map((color) => (
            <li
              key={color}
              style={{
                ...styles.listItem,
                backgroundColor: color,
              }}
              onClick={() => handleCopy(color)}
              onMouseEnter={(e) => {
                e.target.style.transform = "scale(1.1)";
                e.target.style.boxShadow = "0 4px 10px rgba(0,0,0,0.3)";
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = "scale(1)";
                e.target.style.boxShadow = styles.listItem.boxShadow;
              }}
            >
              {color}
            </li>
          ))}
        </ol>
      </div>

      {toast && <div style={styles.toast}>{toast}</div>}
    </>
  );
}

const styles = {
  container: {
    maxWidth: "600px",
    margin: "40px auto",
    padding: "20px",
    background: "#f9f9f9",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  heading: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#333",
  },
  list: {
    listStyleType: "none",
    padding: 0,
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))",
    gap: "10px",
  },
  listItem: {
    padding: "10px",
    borderRadius: "8px",
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  toast: {
    position: "fixed",
    bottom: "20px",
    left: "50%",
    transform: "translateX(-50%)",
    backgroundColor: "#333",
    color: "#fff",
    padding: "10px 20px",
    borderRadius: "6px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
    animation: "fadein 0.3s, fadeout 0.3s 1.2s",
  },
};

export default ColorList;
