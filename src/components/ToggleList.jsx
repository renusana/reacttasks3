// Task 12: Toggle List Items

import { useState } from "react";

function ToggleList() {
  const [showList, setShowList] = useState(true);

  const items = ["Grapes", "Avacado", "Orange", "Mango"];

  const btnStyle = {
    padding: "10px 20px",
    border: "none",
    cursor: "pointer",
    fontSize: "18px",
    borderRadius: "5px",
    color: "white",
    marginBottom: "10px",
    backgroundColor: showList ? "red" : "green" // changes on click
  };

  return (
    <div>
      <button style={btnStyle} onClick={() => setShowList(!showList)}>
        {showList ? "Hide List" : "Show List"}
      </button>

      {showList && (
        <ul>
          {items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ToggleList;
