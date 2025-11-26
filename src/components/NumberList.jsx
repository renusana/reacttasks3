// Task 2: List rendering in react using map()

function NumberList() {
    const numbers = [10, 20, 30, 40, 50]; // array of numbers

    return (
        <div>
            <h2>Number List</h2>

            {/* Rendering array using map() */}
            <ul>
                {numbers.map((num, index) => (
                    <li key={index}>{num}</li>
                ))}
            </ul>
        </div>
    );
}

export default NumberList;