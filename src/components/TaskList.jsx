// Task 8: List of Tasks

function TaskList({ tasks }) {
  return (
    <ul>
      {tasks.map((task) => (
        <li
          key={task.id}
          style={{
            color: task.completed ? "green" : "black",
            fontWeight: task.completed ? "bold" : "normal"
          }}
        >
          {task.name}
        </li>
      ))}
    </ul>
  );
}

export default TaskList;
