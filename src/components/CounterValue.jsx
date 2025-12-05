import { useCounterStore } from "../store/counterStore.js"

const CounterValue = () => {
    const count = useCounterStore((state) => state.count)
  return (
    <div>count: {count}</div>
  )
}

export default CounterValue