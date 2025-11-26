// Task 10: multiple returns based on conditions:

function Greeting({ time }) {
  if (time < 12) {
    return <h2>Morning</h2>;
  } else if (time < 18) {
    return <h2>Afternoon</h2>;
  } else {
    return <h2>Evening</h2>;
  }
}

export default Greeting;
