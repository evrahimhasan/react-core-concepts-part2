import { useState } from "react"

export default
    function Counter() {
    const [count, setCount] = useState(0);

    const HandleAdd = () => {
        const newCount = count + 1;
        setCount(newCount)
    }
    return (
        <div className="counter-style">
            <h2>Count: {count}</h2>
            <button onClick={HandleAdd}>Add</button>
        </div>
    )
}