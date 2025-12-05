import ChangeTheme from "./ChangeTheme.jsx";
import CounterButton from "./CounterButton.jsx";
import CounterValue from "./CounterValue.jsx";
import Posts from "./Posts.jsx";

const Counter = () => {

   

  return (
    <div>
        <CounterValue/>
        <CounterButton/>&nbsp;
        <br />
        <ChangeTheme/>
        <p>Here are some posts</p>
        <Posts/>
        
       
    </div>
  )
}

export default Counter