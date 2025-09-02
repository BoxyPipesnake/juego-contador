import { useReducer, useRef, useEffect, useCallback } from "react";

const initialState = { count: 0, history: [], customIncrement: 1 };

// Función para cargar el estado desde localStorage
const loadStateFromStorage = () => {
  try {
    const savedState = localStorage.getItem('counterGameState');
    if (savedState) {
      return JSON.parse(savedState);
    }
  } catch (error) {
    console.error('Error loading state from localStorage:', error);
  }
  return initialState;
};

// Función para guardar el estado en localStorage
const saveStateToStorage = (state) => {
  try {
    localStorage.setItem('counterGameState', JSON.stringify(state));
  } catch (error) {
    console.error('Error saving state to localStorage:', error);
  }
};

function reducer(state, action) {
  let newState;
  
  switch (action.type) {
    case "increment":
      newState = { 
        count: state.count + action.payload, 
        history: [...state.history, `+${action.payload} (Nuevo valor: ${state.count + action.payload})`],
        customIncrement: state.customIncrement
      };
      break;
    case "decrement":
      newState = { 
        count: state.count - 1, 
        history: [...state.history, `-1 (Nuevo valor: ${state.count - 1})`],
        customIncrement: state.customIncrement
      };
      break;
    case "reset":
      newState = initialState;
      break;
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
      
      newState = {
        count: newCount,
        history: newHistory,
        customIncrement: state.customIncrement
      };
      break;
    case "setCustomIncrement":
      newState = {
        ...state,
        customIncrement: action.payload
      };
      break;
    default:
      return state;
  }
  
  // Guardar en localStorage después de cada cambio
  saveStateToStorage(newState);
  return newState;
}

function CounterGame() {
  const [state, dispatch] = useReducer(reducer, loadStateFromStorage());
  const incrementBtnRef = useRef(null);

  // Fijar el foco en el botón de incremento al renderizar
  useEffect(() => {
    incrementBtnRef.current.focus();
  }, []);

  // Guardar en localStorage cada vez que cambie el estado
  useEffect(() => {
    saveStateToStorage(state);
  }, [state]);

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
    <div style={{
      maxWidth: '500px',
      margin: '0 auto',
      padding: '20px',
      fontFamily: 'Arial, sans-serif',
      backgroundColor: '#f8f9fa',
      borderRadius: '8px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{
        textAlign: 'center',
        color: '#333',
        marginBottom: '20px',
        fontSize: '24px'
      }}>Contador: {state.count}</h2>
      
      <div style={{ 
        marginBottom: '20px',
        textAlign: 'center'
      }}>
        <label htmlFor="customIncrement" style={{
          fontSize: '14px',
          color: '#666',
          marginRight: '8px'
        }}>Incrementar por: </label>
        <input
          id="customIncrement"
          type="number"
          min="1"
          value={state.customIncrement}
          onChange={handleCustomIncrementChange}
          style={{
            width: '60px',
            padding: '4px 8px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            fontSize: '14px'
          }}
        />
      </div>
      
      <div style={{
        display: 'flex',
        gap: '10px',
        justifyContent: 'center',
        marginBottom: '20px',
        flexWrap: 'wrap'
      }}>
        <button 
          ref={incrementBtnRef} 
          onClick={handleIncrement}
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            minWidth: '60px'
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = '#218838'}
          onMouseOut={(e) => e.target.style.backgroundColor = '#28a745'}
        >
          +{state.customIncrement}
        </button>
        <button 
          onClick={handleDecrement}
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            minWidth: '60px'
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = '#c82333'}
          onMouseOut={(e) => e.target.style.backgroundColor = '#dc3545'}
        >
          -
        </button>
        <button 
          onClick={handleReset}
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            backgroundColor: '#6c757d',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer'
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = '#5a6268'}
          onMouseOut={(e) => e.target.style.backgroundColor = '#6c757d'}
        >
          Reset
        </button>
        <button 
          onClick={handleUndo} 
          disabled={state.history.length === 0}
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            backgroundColor: state.history.length === 0 ? '#ccc' : '#ffc107',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: state.history.length === 0 ? 'not-allowed' : 'pointer',
            opacity: state.history.length === 0 ? 0.6 : 1
          }}
          onMouseOver={(e) => {
            if (state.history.length > 0) {
              e.target.style.backgroundColor = '#e0a800';
            }
          }}
          onMouseOut={(e) => {
            if (state.history.length > 0) {
              e.target.style.backgroundColor = '#ffc107';
            }
          }}
        >
          Deshacer
        </button>
      </div>

      <div style={{
        backgroundColor: 'white',
        padding: '15px',
        borderRadius: '6px',
        border: '1px solid #e9ecef'
      }}>
        <h3 style={{
          margin: '0 0 15px 0',
          color: '#495057',
          fontSize: '18px'
        }}>Historial de cambios:</h3>
        <ul style={{
          margin: 0,
          padding: 0,
          listStyle: 'none'
        }}>
          {state.history.map((entry, index) => (
            <li key={index} style={{
              padding: '8px 0',
              borderBottom: index < state.history.length - 1 ? '1px solid #f1f3f4' : 'none',
              color: '#666',
              fontSize: '14px'
            }}>
              {entry}
            </li>
          ))}
        </ul>
        {state.history.length === 0 && (
          <p style={{
            color: '#999',
            fontStyle: 'italic',
            textAlign: 'center',
            margin: '20px 0'
          }}>
            No hay historial aún. ¡Comienza a usar el contador!
          </p>
        )}
      </div>
    </div>
  );
}

export default CounterGame;