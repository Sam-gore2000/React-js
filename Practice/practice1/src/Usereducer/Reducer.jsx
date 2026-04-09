import React, { useReducer } from 'react';

const formData = {
  name: "",
  email: "",
  phone: "",
};

const handleForm = (state, action) => {
  return {
    ...state,
    [action.type]: action.payload,
  };
};

function UseReducer() {
  const [state, dispatch] = useReducer(handleForm, formData);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", state);
  };

  
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          onChange={(e) =>
            dispatch({ type: "name", payload: e.target.value })
          }
        /><br/>

        <input
          type="text"
          placeholder="Email"
          onChange={(e) =>
            dispatch({ type: "email", payload: e.target.value })
          }
        /><br/>

        <input
          type="text"
          placeholder="Phone"
          onChange={(e) =>
            dispatch({ type: "phone", payload: e.target.value })
          }
        /><br/>

        <button>Submit</button>
      </form>

      <p>Name: {state.name.toUpperCase()}</p>
      <p>Email: {state.email}</p>
      <p>Phone: {state.phone}</p>
    </div>
  );
}

export default UseReducer;
