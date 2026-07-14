import React from "react";

function Toolbar({ currentMode, setCurrentMode }) {
const buttons = [
    "Gray",
    "Blur",
    "Threshold"
];

  return (
    <div className="toolbar">

      {buttons.map((button) => (
        <button
          key={button}
          className={
            currentMode === button
              ? "toolbar-btn active"
              : "toolbar-btn"
          }
          onClick={() => setCurrentMode(button)}
        >
          {button}
        </button>
      ))}

    </div>
  );
}

export default Toolbar;