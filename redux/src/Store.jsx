import { createStore } from "redux";
import { Add, Delete } from "./Action";

const Add="Add"
const Delete="Delete"   
let initialstate={
    todo:[]
}
export const TaskReducer=(state=initialstate,action)=>{
switch(action.type){
    case Add:
    return {
        ...state,todo:[...state.task,action.payload]
    }
    
    case Delete :
        let updateTask=state.task.filter((currElm,index)=>{
            return index !==action.payload
        })
        return{
           
             ...state,todo:updateTask
        }
        default : return state
}


}
 
 export const store=createStore(TaskReducer)
console.log(store.getState());
