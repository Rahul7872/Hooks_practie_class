import React, { useState } from "react";

export default function LightBulb() {
  const [isOn, setIsOn] = useState("false"); 

  const OnOffLightFun = (e) => {
    setIsOn(!isOn); 
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
       <div
        style={{
          width: "150px",
          height: "150px",
          margin: "auto",
          borderRadius: "50%",
          backgroundColor: isOn ? "yellow" : "#333",
          boxShadow: isOn ? "0 0 30px yellow" : "none",
          
        }}
      ></div>

      
        <button
        onClick={OnOffLightFun}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer"
        }}
      >
        {isOn ? "Turn Off" : "Turn On"}
      </button>
     
    </div>
  );
}

