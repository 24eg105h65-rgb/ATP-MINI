import  { useContext } from 'react'
import { counterContextObj } from '../contexts/ContextProvider'
import { useCounterStore } from './store/CounterStore'
import Test from './Text';
function Home() {
  //
  let {newCounter,incrementCounter}=useCounterStore();
  const {counter,changeCounter}=useContext(counterContextObj);
  return (
    <div>
      <h1 className='text-4xl'>Counter :{counter}</h1>
      <button onClick={changeCounter} className='bg-amber-100'>change</button>
    </div>
    
  )
}

export default Home;