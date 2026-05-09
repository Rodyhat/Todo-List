import { useReducer, useState } from "react";
import { MyContext } from "./context";
let list = [];
const reducer = (state = list, action) => {
  let { payload, type } = action;
  if (type === "ADDLIST") {
    return [...state, { id: `${state.length + Math.floor(Math.random() * 10000)}`, myTask: payload }]
  }
  else if (type === 'DELETELIST') {
    return state.filter(mylist => mylist.id !== payload);
  }
  else {
    return state;
  }
}
const Wrapper = ({ children }) => {
  let [addAllTask, setAddAllTask] = useReducer(reducer, list);
  let [todoList, setTodoList] = useState(''); //handles the input
  let [edit, setEdit] = useState('')
  const changeList = (e) => {
    setTodoList(e.target.value)
  }

  const changeAllTask = () => {
    setAddAllTask({ type: 'ADDLIST', payload: todoList })
    setTodoList('')
  }
  const deleteTask = (id) => {
    setAddAllTask({ type: "DELETELIST", payload: id })
  }

  const handleSubmit = (e) => {
    e.preventDefault();
  }

  return (
    <MyContext.Provider value={{ addAllTask, todoList, changeList, changeAllTask, handleSubmit, deleteTask }}>
      <div>
        {...children}
      </div>
    </MyContext.Provider>
  );
};

export default Wrapper;
