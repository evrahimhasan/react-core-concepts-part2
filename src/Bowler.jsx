import { use, useState } from "react"

export default
    function Bolwer() {
    const [ball, setBall] = useState(0)
    const [wides, setWide] = useState(0)
    const [no, setNo] = useState(0)

    const HandleBall = () => {
        const updatedBall = ball + 1;
        setBall(updatedBall)
    }

    const HandleWide = () => {
        const updatedWide = wides + 1
        setWide(updatedWide)
    }

    const HandleNo = () => {
        const updatedNo = no + 1
        setNo(updatedNo)
    }


    return (
        <div>
            <h3>Bangladesh Bolwer</h3>

            <p><small>Wide Ball: {wides}</small></p>
            
            {
                no > 2 && <p>You delevered 3 No Balls. You should get Out 
                    from feild</p>
            }

            <p><small>No Ball: {no}</small></p>

            {
                ball > 5 && <p>Over Complete</p>
            }



            <h1>Ball: {ball}</h1>
            <button onClick={HandleBall}>Legal Delevery</button>
            <button onClick={HandleWide}>Wide Ball</button>
            <button onClick={HandleNo}>No Ball</button>
        </div>
    )
}