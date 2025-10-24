const Type={
    CHANGE_VALUE:"change-value",
    CHANGE_COLOR:"change-color"
}



function reducer(state,action){
   switch(action.type){
    case Type.CHANGE_VALUE:
            return {
                ...state,
                    value:state.value + action.payload
                        }
    
    case Type.CHANGE_COLOR:
        return {
            ...state,
            color:action.payload
        }
   
    default:
        return state




   }

}
export default reducer