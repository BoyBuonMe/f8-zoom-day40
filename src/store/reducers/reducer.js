const initState = {
  tasks: [],
  loading: false,
  error: "",
};

export default function reducer(state = initState, action) {
  switch (action.type) {
    case "SET_TASKS":
      return {
        ...state,
        tasks: action.payload,
      };
    case "ADD_TASK":
      return {
        ...state,
        tasks: [...state.tasks, action.payload],
      };
    case "UPDATE_TASK": {
            const newTask = state.tasks.map((task) => {
                if (task.id === action.payload.id) {
                    return { ...task, title: action.payload.title };
                }
                return task;
            });

            return { ...state, tasks: newTask };
        }
    case "DELETE_TASK":
      return {
        ...state,
      };
    case "TRUE_LOADING":
      return {
        ...state,
        loading: true
      };
    case "FALSE_LOADING":
      return {
        ...state,
        loading: false,
      }
    case "NOT_VALUE_INPUT":
      return {
        ...state,
        error: "Vui lòng nhập thông tin",
      }
    default:
      return state;
  }
}
