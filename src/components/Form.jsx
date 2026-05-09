import { useContext } from "react";
import { MyContext } from "./context/context";

const Form = () => {
    let { changeList, changeAllTask, handleSubmit, todoList} = useContext(MyContext)
    return (
        <div>
            <h1>Today's Clarity</h1>
            <p>4 tasks remaining to master your day.</p>
            <form action="" onSubmit={handleSubmit}>
                <input type="text" value={todoList} placeholder="What's your next focus?" onInput={changeList} />
                <button onClick={changeAllTask}>Add Task</button>
            </form>
        </div>
    )
}
export default Form;