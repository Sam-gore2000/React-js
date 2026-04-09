import { combineReducers } from "redux";
import { todoReducer } from "./Todoreducer";


const rootReducer = combineReducers({
  todoReducer,
})

export default rootReducer;