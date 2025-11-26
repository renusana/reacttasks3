// Task 1:

// import React from "react";
// import NamesList from "./components/ListRender.jsx";

// function App() {
//   return (
//     <div>
//       <NamesList />
//     </div>
//   );
// }

// export default App;

// Task 2:
// import React from "react";
// import NumberList from "./components/NumberList.jsx";

// function App() {
//   return (
//     <div>
//       <NumberList />
//     </div>
//   );
// }

// export default App;

// Task 3:

// import React from "react";
// import UniqueKeys from "./components/UniqueKeys.jsx";

// function App() {
//   return (
//     <div>
//       <UniqueKeys />
//     </div>
//   );
// }

// export default App;

// Task 4:

// import React from "react";
// import UserList from "./components/UserList.jsx";

// function App() {
//   return (
//     <div>
//       <UserList />
//     </div>
//   );
// }

// export default App;

// Task 5:

// import React from "react";
// import FruitList from "./components/FruitList.jsx";

// function App() {
//   return (
//     <div>
//       <FruitList />
//     </div>
//   );
// }

// export default App;

// Task 6:

// import React from "react";
// import Welcome from "./components/Welcome.jsx";

// function App() {
//   const isLoggedIn = true; // change to false and message will hide

//   return (
//     <div>
//       <Welcome isLoggedIn={isLoggedIn} />
//     </div>
//   );
// }

// export default App;

// Task 7:

// import React from "react";
// import Message from "./components/Ternary.jsx";

// function App() {
//   const isLoggedIn = true; // change to false to test

//   return (
//     <div>
//       <Message isLoggedIn={isLoggedIn} />
//     </div>
//   );
// }

// export default App;

// Task 8:

// import React from "react";
// import TaskList from "./components/TaskList.jsx";

// function App() {
//   const tasks = [
//     { id: 1, name: "Wake Up Early Morning", completed: true },
//     { id: 2, name: "Clean the room", completed: false },
//     { id: 3, name: "Pay school fees", completed: true },
//     { id: 4, name: "Study React", completed: false }
//   ];

//   return (
//     <div>
//       <TaskList tasks={tasks} />
//     </div>
//   );
// }

// export default App;

// Task 9:

// import React from "react";
// import ItemList from "./components/ItemList.jsx";

// function App() {
//   const items = []; // try adding values like ["Pizza", "Pasta"]

//   return (
//     <div>
//       <ItemList items={items} />
//     </div>
//   );
// }

// export default App;

// Task 10:

// import React from "react";
// import Greeting from "./components/Greeting.jsx";

// function App() {
//   const currentHour = 10; // Change this value to test

//   return (
//     <div>
//       <Greeting time={currentHour} />
//     </div>
//   );
// }

// export default App;

// Task 11:

// import React from "react";
// import ClickEvent from "./components/ClickEvent.jsx";

// function App() {
//   const items = ["Grapes", "Avacado", "Orange", "Mango"];

//   return (
//     <div>
//       <h2>Click Event</h2>
//       <ClickEvent items={items} />
//     </div>
//   );
// }

// export default App;

// Task 12:

// import React from "react";
// import ToggleList from "./components/ToggleList.jsx";

// function App() {
//   return (
//     <div>
//       <ToggleList />
//     </div>
//   );
// }

// export default App;

// Task 13:

import React from "react";
import EvenNumbers from "./components/EvenNumbers.jsx";

function App() {
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  return (
    <div>
      <EvenNumbers numbers={numbers} />
    </div>
  );
}

export default App;


