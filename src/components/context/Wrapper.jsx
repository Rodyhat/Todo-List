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
  else if (type === 'EDITLIST') {
    return state.map(task =>
      (task.id === payload.id) ? { ...task, myTask: payload.newTask } : task
    )
  }
  else {
    return state;
  }
}
const Wrapper = ({ children }) => {
  let [addAllTask, setAddAllTask] = useReducer(reducer, list);
  let [inputValue, setInputValue] = useState('')
  let [editId, setEditId] = useState(null)
  const changeList = (e) => {
    changeInputValue(e.target.value);
  }

  const changeAllTask = () => {
    if (editId) {
      setAddAllTask({ type: 'EDITLIST', payload: { id: editId, newTask: inputValue } })
      setEditId(null)
    } else {
      setAddAllTask({ type: 'ADDLIST', payload: inputValue })
    }
    setInputValue('')
  }
  const deleteTask = (id) => {
    setAddAllTask({ type: "DELETELIST", payload: id })
  }

  const handleSubmit = (e) => {
    e.preventDefault();
  }

  const changeInputValue = (newInputValue) => {
    setInputValue(newInputValue);
  }

  const editTask = (id, taskText) => {
    setInputValue(taskText)
    setEditId(id)
  }
  return (
    <MyContext.Provider value={{ addAllTask, changeList, changeAllTask, handleSubmit, deleteTask, changeInputValue, inputValue, editId, editTask }}>
      <div>
        {...children}
      </div>
    </MyContext.Provider>
  );
};

export default Wrapper;
