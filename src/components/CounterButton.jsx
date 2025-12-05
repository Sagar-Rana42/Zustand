import React from 'react'
import { useCounterStore } from '../store/counterStore.js'

const CounterButton = () => {
    // const {count} = useCounterStore((state)=>(state.count))
    const increase = useCounterStore((store)=>store.increment)
    const decrease = useCounterStore((store)=>store.decrement)
    const reset = useCounterStore((store)=>store.reset)
  return (
    <div>
        <button onClick={increase}> + </button>&nbsp;
        <button onClick={decrease}> - </button>&nbsp;
        <button onClick={reset}> reset </button>
    </div>
  )
}

export default CounterButton