// Task 4: List of Objects

function UserList() {
    const users = [
        { id: 1, name: "Meera", age: 22 },
        { id: 2, name: "Sneha", age: 25 },
        { id: 3, name: "Ruby", age: 20 },
        { id: 4, name: "Deepa", age: 24 }
    ];

    return (
        <div>
            <h2>User Details</h2>

            <ul>
                {users.map((user) => (
                    <li key={user.id}>
                        {user.name} — Age: {user.age}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default UserList;
