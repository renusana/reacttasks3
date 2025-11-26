// Task 13: Filtered List Rendering

function EvenNumbers({ numbers }) {
  const evenNumbers = numbers.filter((num) => num % 2 === 0);

  return (
    <ul>
      {evenNumbers.map((num, index) => (
        <li key={index}>{num}</li>
      ))}
    </ul>
  );
}

export default EvenNumbers;
