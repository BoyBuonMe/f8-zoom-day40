import { createContext, useEffect, useState } from "react";
import { store } from "../store";

const ReduxContext = createContext();

const Provider = ({ store, children }) => {
  return (
    <ReduxContext.Provider value={store}>{children}</ReduxContext.Provider>
  );
};

export function useDispatch() {
  return store.dispatch;
}

export function useStore() {
  return store;
}

export function useSelector(selector) {
  const [state, setState] = useState(() => {
    return selector(store.getState());
  });

  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      setState(selector(store.getState()));
    });

    return unsubscribe;
  }, [selector]);

  return state;
}

export { Provider };
