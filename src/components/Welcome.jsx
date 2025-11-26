// Task 6: Conditional Rendering with &&:

import React from "react";

function Welcome(props) {
  return (
    <div>
      {props.isLoggedIn && <h2>Hello, User!</h2>}
    </div>
  );
}

export default Welcome;
