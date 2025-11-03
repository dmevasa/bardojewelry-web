import React from "react";
import img1 from "../../assets/images/carrydream/img1.jpeg";
import img2 from "../../assets/images/carrydream/img2.jpeg";

function Carrydream() {
  return (
    <div className="w-full">
      <img src={img1} alt="" className="w-full h-auto mb-4" />
      <img src={img2} alt="" className="w-full h-auto" />
    </div>
  );
}

export default Carrydream;
