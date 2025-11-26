// Task 3: List with Keys

function UniqueKeys() {
  const names = [
    { id: 1, name: "Meera" },
    { id: 2, name: "Sneha" },
    { id: 3, name: "Ruby" },
    { id: 4, name: "Rakesh" }
  ];

  return (
    <div>
      <h2>Name List</h2>

      <ul>
        {names.map((person) => (
          <li key={person.id}>{person.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default UniqueKeys;
