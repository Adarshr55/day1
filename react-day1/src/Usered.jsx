import {useState,useReducer} from 'react'
function reducer(state,action){
    if(action=="increment"){
          return state +1
    } else(action="decrement")

        return state-1

    }


function Usered() {
    // const [count,setCount]=useState(0)
    const [value,dispatch]=useReducer(reducer,0)
    const [color,setColor]=useState("white")
   
    

  return (
    <>
    <div style={{backgroundColor:color}}>
        
        <button onClick={()=>dispatch("increment")}>increment</button>
            <h1 style={{color:"black"}}>{value}</h1>
        <button onClick={()=>dispatch("decrement")}>decrement</button>
    </div>
        <button onClick={()=>setColor("green")}>green</button>
        <button onClick={()=>setColor("blue")}>blue</button>
    </>
  )
}

export default Usered