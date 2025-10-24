import {useReducer} from 'react'
import reducer,{Type}from './Usered'
const intialstate={
    value:0,
    color:"red"
}

function Useredu() {
    const [state,dispatch]=useReducer(reducer,intialstate)
    // const [color,setColor]=useState("white")

  return (
    <>
    <div style={{backgroundColor:state.color}}>
        <button onClick={()=>dispatch({type:Type.CHANGE_VALUE,payload:1})}>increment</button>
        <h1 style={{color:"black"}}> {state.value}</h1>
        <button onClick={()=>dispatch({type:Type.CHANGE_VALUE,payload:-1})}>decrement</button>
    </div>
    <button onClick={()=>dispatch({type:Type.CHANGE_COLOR,payload:"green"})}>green</button>
    <button onClick={()=>dispatch({type:Type.CHANGE_COLOR,payload:"Blue"})}>blue</button>
    </>
  )
}

export default Useredu