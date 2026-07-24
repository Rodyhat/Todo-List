import { useContext } from "react";
import { MyContext } from "./context/context";
import "./Todo.css";

const Form = () => {
    const {
        changeList,
        changeAllTask,
        handleSubmit,
        inputValue
    } = useContext(MyContext);

    return (
        <div className="todo-container">
            <div className="todo-card">

                <h1>Today's Clarity</h1>

                <p>
                    Stay focused by writing down your next important task.
                </p>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        value={inputValue}
                        placeholder="What's your next focus?"
                        onInput={changeList}
                    />

                    <button onClick={changeAllTask}>
                        Add Task
                    </button>

                </form>

            </div>
        </div>
    );
};

export default Form;