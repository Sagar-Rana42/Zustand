import { useAppStore } from "../store/appStore.js"
import Theme from "./Theme.jsx"

const ChangeTheme = () => {

    const toggleTheme = useAppStore((state)=>state.toggleTheme)
    // Access state or function from the store
   
    return (
     <button onClick={toggleTheme}>Toggle theme : <Theme/> </button>
    )
}

export default ChangeTheme
