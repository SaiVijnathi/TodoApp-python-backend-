import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, reset } from './Redux/CounterSlice/CounterSlice';

function App() {

  const dispatch = useDispatch();
  const count = useSelector((state)=>state.counter.count);

  return (
    <>
      <div>{count}</div>
      <button onClick={()=>dispatch(increment())}>Increment</button>
      <button onClick={()=>dispatch(decrement())}>Decrement</button>
      <button onClick={()=>dispatch(reset())}>Reset</button>
    </>
  )
}

export default App
