import { useReducer, useRef, useEffect, useCallback } from "react";

const initialState = { count: 0, history: [], customIncrement: 1 };

function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return { 
        count: state.count + action.payload, 
        history: [...state.history, `+${action.payload} (Nuevo valor: ${state.count + action.payload})`],
        customIncrement: state.customIncrement
      };
    case "decrement":
      return { 
        count: state.count - 1, 
        history: [...state.history, `-1 (Nuevo valor: ${state.count - 1})`],
        customIncrement: state.customIncrement
      };
    case "reset":
      return initialState;
    case "undo":
      if (state.history.length === 0) return state;
      const newHistory = state.history.slice(0, -1);
      const lastAction = state.history[state.history.length - 1];
      let newCount = state.count;
      
      if (lastAction.includes("+")) {
        const lastIncrement = parseInt(lastAction.match(/\+(\d+)/)[1]);
        newCount = state.count - lastIncrement;
      } else if (lastAction.includes("-1")) {
        newCount = state.count + 1;
      }
      
      return {
        count: newCount,
        history: newHistory,
        customIncrement: state.customIncrement
      };
    case "setCustomIncrement":
      return {
        ...state,
        customIncrement: action.payload
      };
    default:
      return state;
  }
}

function CounterGame() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const incrementBtnRef = useRef(null);

  // Fijar el foco en el botón de incremento al renderizar
  useEffect(() => {
    incrementBtnRef.current.focus();
  }, []);

  // Optimizar funciones con useCallback
  const handleIncrement = useCallback(() => {
    dispatch({ type: "increment", payload: state.customIncrement });
  }, [state.customIncrement]);

  const handleDecrement = useCallback(() => {
    dispatch({ type: "decrement" });
  }, []);

  const handleReset = useCallback(() => {
    dispatch({ type: "reset" });
  }, []);

  const handleUndo = useCallback(() => {
    dispatch({ type: "undo" });
  }, []);

  const handleCustomIncrementChange = useCallback((e) => {
    const value = parseInt(e.target.value) || 1;
    dispatch({ type: "setCustomIncrement", payload: value });
  }, []);

  return (
    <div>
      <h2>Contador: {state.count}</h2>
      
      <div style={{ marginBottom: '10px' }}>
        <label htmlFor="customIncrement">Incrementar por: </label>
        <input
          id="customIncrement"
          type="number"
          min="1"
          value={state.customIncrement}
          onChange={handleCustomIncrementChange}
          style={{ width: '60px', marginLeft: '5px' }}
        />
      </div>
      
      <button ref={incrementBtnRef} onClick={handleIncrement}>+{state.customIncrement}</button>
      <button onClick={handleDecrement}>-</button>
      <button onClick={handleReset}>Reset</button>
      <button onClick={handleUndo} disabled={state.history.length === 0}>Deshacer</button>

      <h3>Historial de cambios:</h3>
      <ul>
        {state.history.map((entry, index) => (
          <li key={index}>{entry}</li>
        ))}
      </ul>
    </div>
  );
}

export default CounterGame;