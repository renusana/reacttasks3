// Task 7: Ternary Operator in React

function Message(props) {
  return (
    <div>
      {props.isLoggedIn ? <h2>Welcome</h2> : <h2>Please Log In</h2>}
    </div>
  );
}

export default Message;
