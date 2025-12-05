import { useAppStore } from "../store/appStore.js"

const Theme = () => {
    const theme = useAppStore((state)=>state.theme)
  return (
    <span>{theme}</span>
  )
}

export default Theme