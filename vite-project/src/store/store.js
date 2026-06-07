import { configureStore } from "@reduxjs/toolkit";
import counterReducer, { increment } from "./counterSlice";
import todosReducer, { addTodo } from "./todosSlice";
import usersReducer from "./usersSlice";
import { loggingMiddleware, delayMiddleware } from "./middlewares";

const store = configureStore({
  reducer: {
    counter: counterReducer,
    todos: todosReducer,
    users: usersReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggingMiddleware, delayMiddleware),
});

store.subscribe(() => {
  console.log("State updated:", store.getState());
});

store.dispatch(increment());
store.dispatch(addTodo("Learn Redux"));

export default store;