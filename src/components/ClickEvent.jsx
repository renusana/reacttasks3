// Task 11: List with click event:

function ClickEvent({ items }) {
  const handleClick = (item) => {
    alert("You clicked: " + item);
  };

  return (
    <ul>
      {items.map((item, index) => (
        <li 
          key={index}
          onClick={() => handleClick(item)}
          style={{ cursor: "pointer", padding: "5px" }}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export default ClickEvent;
