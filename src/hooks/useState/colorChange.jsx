import React, { useState } from "react";

export default function ColorSelector() {
  const colors = ["red", "orange", "yellow", "green", "blue", "indigo", "violet"];
  const [selectedColor, setSelectedColor] = useState("");

  const onChangeFun = (e) => {
    setSelectedColor(e.target.value); 
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <select value={selectedColor} onChange={onChangeFun}>
        {colors.map((color)=>(
            <option value={color}>{color}</option>
        ))}
      </select>

      <div
        style={{
          backgroundColor: selectedColor,
          width: "200px",
          height: "200px",
          margin: "auto",
          borderRadius: "50%",
          border: "2px solid #333",
          
        }}
      ></div>

      
    </div>
  );
}
