
import './App.css'
import Counter from './Counter';
import Batsman from './Batsman';
import Bolwer from './Bowler';

function App() {

  function HandleClick() {
    alert('I am clicked.')
  }

  const HandleClick2 = () => {
    alert('Click 2')
  }

  const HandleAdd = (num) => {
    const newNumber = num + 5;
    alert(newNumber);
  }
  return (
    <>
      <h3>Vite + React</h3>

      <Bolwer></Bolwer>
      <Batsman></Batsman>
      <Counter></Counter>




      {/* <button onclick="handleCkick()">Click Me</button> */}
      <button onClick={HandleClick}>Click Me</button>
      <button onClick={HandleClick2}>Click Me 2</button>
      <button onClick={()=>HandleAdd(10)}>Click Me 3</button>
    </>
  )
}

export default App
