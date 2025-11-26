// Task 5: List with inline style

import React from "react";
function FruitList() {
  const fruits = [
    { id: 1, name: "Apple", color: "red" },
    { id: 2, name: "Banana", color: "gold" },
    { id: 3, name: "Grapes", color: "purple" },
    { id: 4, name: "Orange", color: "orange" },
    { id: 5, name: "Avacado", color: "green" }
  ];

  return (
    <div>
      <h1>Fruit List</h1>

      <ul>
        {fruits.map((item) => (
          <li 
            key={item.id}
            style={{ color: item.color, fontWeight: "bold", fontSize: "1.2rem" }}
          >
            {item.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FruitList;
