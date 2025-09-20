import { useState } from "react"

export default
    function Batsman() {
    const [runs, setRuns] = useState(0)
    const [sixes, setSixes] = useState(0);
    const [fours, setFours] = useState(0);

    const HandleSingle = () => {
        const updatedRun = runs + 1;
        setRuns(updatedRun)
    }

    const HandleFour = () => {
        const updatedRun = runs + 4;
        const updateFour = fours +1;
        setFours(updateFour)
        setRuns(updatedRun)
    }

    const HandleSix = () => {
        const updatedRun = runs + 6;
        const updateSixes = sixes + 1;
        setSixes(updateSixes)
        setRuns(updatedRun)
    }

    return (
        <div className="batsman">
            <h3>Bangladesh Batsman</h3>

            <p><small>Four: {fours}</small></p>
            <p><small>Six: {sixes}</small></p>

            {
                runs > 49 && <p>You Scored: 50</p>
            }

            
            <h1>Score: {runs}</h1>
            <button onClick={HandleSingle}>Single</button>
            <button onClick={HandleFour}>Four</button>
            <button onClick={HandleSix}>Six</button>
        </div>
    )
}