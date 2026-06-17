import React from "react";

function ActionButton({ handleClick }) {
  console.log("ActionButton Rendered");

  return (
    <button className="btn" onClick={handleClick}>
      Check Optimization
    </button>
  );
}

export default React.memo(ActionButton);