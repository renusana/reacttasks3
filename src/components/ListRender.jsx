// Task 1: Rendered react using map():

// Lists are rendered using the map() function, which allows you to loop through an array and return JSX for each item.
// Since JSX cannot directly render arrays of objects, the map() method transforms each item into a React element.
// For Example:

function NamesList() {
  const names = ["Ravi", "Kavya", "Arun", "Meena", "Vishnu"];

  return (
    <div>
      <h2>Student Names</h2>

      <ul>
        {names.map((name, index) => (
          <li key={index}>{name}</li>
        ))}
      </ul>
    </div>
  );
}

export default NamesList;

