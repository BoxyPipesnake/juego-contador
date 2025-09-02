import { useReducer, useRef, useCallback } from "react";

const initialState = { count: 0, history: [] };

function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return { 
        count: state.count + 1, 
        history: [...state.history, `+1 (Nuevo valor: ${state.count + 1})`] 
      };
    case "decrement":
      return { 
        count: state.count - 1, 
        history: [...state.history, `-1 (Nuevo valor: ${state.count - 1})`] 
      };
    case "reset":
      return initialState;
    default:
      return state;
  }
}