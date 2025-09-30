import { createStore } from "../libs/redux";
import reducer from "./reducers/reducer";

export const store = createStore(reducer);
