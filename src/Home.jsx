import React, { useReducer } from "react";

const Home = () => {
  const initialState = {
    historyStack: [[]],
    futureStack: [],
  };

  const reducer = (state, action) => {
    switch (action.type) {
      case "ADD_POINT": {
        const currentPoints = state.historyStack[state.historyStack.length - 1];

        const newPoint = {
          id: Date.now(),
          x: action.payload.x,
          y: action.payload.y,
          color: action.payload.randomColor,
        };
        const updatePoints = [...currentPoints, newPoint];
        return {
          historyStack: [...state.historyStack, updatePoints],
          futureStack: [], //state.futureStack
        };
      }
      case "UNDO": {
        if (state.historyStack.length <= 1) return state;
        const newHistoryStack = state.historyStack.slice(0, -1);
        const undoneState = state.historyStack[state.historyStack.length - 1];
        return {
          historyStack: newHistoryStack,
          futureStack: [...state.futureStack, undoneState],
        };
      }
      case "REDO": {
        if (state.futureStack.length === 0) return state;
        const newFutureStack = state.futureStack.slice(0, -1);
        const redoState = state.futureStack[state.futureStack.length - 1];

        return {
          historyStack: [...state.historyStack, redoState],
          futureStack: newFutureStack,
        };
      }
    }
  };

  const [state, dispatch] = useReducer(reducer, initialState);

  const handleCanvasClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const colors = ["red", "green", "purple", "blue", "yellow"];

    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    dispatch({ type: "ADD_POINT", payload: { x, y, randomColor } });
  };

  const handleRedo = () => {
    if (state.futureStack.length > 0) {
      dispatch({ type: "REDO" });
    }
  };
  const handleUndo = () => {
    if (state.historyStack.length > 1) {
      dispatch({ type: "UNDO" });
    }
  };

  const currentPoints = state.historyStack[state.historyStack.length - 1];

  return (
    <React.Fragment>
      <div className="justify-center items-center mx-auto border-1 border-gray-200 rounded-xl max-w-250 bg-white  my-10 shadow-lg p-6">
        <h1 className="text-3xl font-bold my-2">Drawing App with Undo/Redo</h1>
        <p className="text-lg text-[oklch(55.6%_0_0)] font-sans my-2">
          Click anywhere on the canvas below to add points. Use the undo/redo
          buttons to navigate through your drawing history.
        </p>
        <div className="flex justify-start items-center gap-4 mt-8">
          <button
            onClick={handleUndo}
            className="border-1 border-gray-200 text-[oklch(55.6%_0_0)] rounded-lg py-2 px-4"
          >
            Undo ({state.historyStack.length - 1})
          </button>
          <button
            onClick={handleRedo}
            className="border-1 border-gray-200 text-[oklch(55.6%_0_0)] rounded-lg py-2 px-4"
          >
            Redo ({state.futureStack.length})
          </button>
        </div>

        <div
          onClick={handleCanvasClick}
          className="relative w-full h-100 my-4 border-2 border-dashed border-gray-300 rounded-lg bg-gradient-to-br from-gray-50 to-gray-100 cursor-crosshair overflow-hidden"
        >
          <div className="flex items-start justify-start pointer-events-none m-4">
            {currentPoints.length === 0 && (
              <p className="text-gray-400 text-lg font-medium ">
                Click anywhere to add a point
              </p>
            )}
          </div>

          {currentPoints.map((point) => (
            <div
              key={point.id}
              className="absolute w-4 h-4 rounded-full shadow-md transform transition-all"
              style={{
                left: `${point.x}px`,
                top: `${point.y}px`,
                backgroundColor: point.color,
              }}
              title={`Point at (${Math.round(point.x)}, ${Math.round(
                point.y
              )})`}
            >
              {console.log(point)}
            </div>
          ))}
        </div>

        <div>
          <p className="text-[oklch(55.6%_0_0)]">
            Points on canvas: {currentPoints.length}
          </p>
          <p className="text-[oklch(55.6%_0_0)]">
            History states: {state.historyStack.length}
          </p>
          <p className="text-[oklch(55.6%_0_0)]">
            Future states: {state.futureStack.length}
          </p>
        </div>
      </div>
    </React.Fragment>
  );
};

export default Home;
