const initialState = {
  list: []
};

export const todoReducer = (state = initialState, action) => {
  switch (action.type) {

    case "ADD_TODO":
      const { id, data } = action.payload;
      return {
        ...state,
        list: [...state.list, { id, data }]
      };

    case "DELETE_TODO":
      return {
        ...state,
        list: state.list.filter((elem) => elem.id !== action.payload)
      };

    case "REMOVE_ALL":
      return {
        ...state,
        list: []
      };

    default:
      return state; // 🔥 VERY IMPORTANT
  }
};