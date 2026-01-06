import React from "react";
import { SmokeyFluidCursor } from "react-smokey-fluid-cursor";

const SmokeyCursor = () => {
  return (
    <div style={{ 
      position: "fixed", 
      top: 0, 
      left: 0, 
      width: "100%", 
      height: "100%", 
      zIndex: 9999, 
      pointerEvents: "none" 
    }}>
      <SmokeyFluidCursor 
        densityDissipation={3.5} 
        velocityDissipation={2.0} 
        curl={30} 
        splatRadius={0.25}
      />
    </div>
  );
};

export default SmokeyCursor;