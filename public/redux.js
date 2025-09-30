const Redux = {
  __DO_NOT_USE__ActionTypes: {
    type: "@@redux/INITi.6.w.0.w.7",
  },
  createStore(reducer, initState) {
    let state = reducer(initState, this.__DO_NOT_USE__ActionTypes);

    const listeners = [];

    return {
      getState() {
        return state;
      },
      dispatch(action) {
        state = reducer(state, action);
        console.log(state);
        listeners.forEach((listener) => listener());
      },
      subscribe(listener) {
        
        listeners.push(listener);
        console.log(listener);

        return () => {
            const index = listeners.indexOf(listener);
            listeners.splice(index, 1);
        }
      },
    };
  },
};

const initState = 0;

function reducer(state, action) {
  switch (action.type) {
    case "increase":
      return state + 1;
    case "decrease":
      return state - 1;
    case "reset":
      return initState;
    default:
      return state;
  }
}

const store = Redux.createStore(reducer, initState);

const counter = document.querySelector(".counter");
counter.textContent = store.getState();

document.querySelector(".increase").addEventListener("click", (e) => {
    e.preventDefault();
    store.dispatch({
        type: "increase",
    });
});
// console.log(unsubscribe);

document.querySelector(".decrease").addEventListener("click", (e) => {
  e.preventDefault();
  store.dispatch({
    type: "decrease",
  });
});

document.querySelector(".reset").addEventListener("click", (e) => {
  e.preventDefault();
  store.dispatch({
    type: "reset",
  });
});

document.querySelector(".remove-listener").addEventListener("click", (e) => {
  e.preventDefault();
  console.log(123);
  unsubscribe();
});

const unsubscribe = store.subscribe(() => {
  counter.textContent = store.getState();
});
console.log(unsubscribe);
