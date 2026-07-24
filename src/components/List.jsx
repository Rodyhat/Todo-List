import { useContext } from "react";
import { MyContext } from "./context/context";
import { FaEdit, FaTrash, FaSave } from "react-icons/fa";
import "./Todo.css";

const List = () => {

    const {
        addAllTask,
        deleteTask,
        editId,
        editTask,
        changeAllTask
    } = useContext(MyContext);

    return (

        <div className="task-list">

            {addAllTask.map(task => (

                <div className="task-card" key={task.id}>
                    <span className="task-text">{task.myTask}</span>

                    <div className="task-buttons">
                        {editId === task.id ? (
                            <button
                                className="save"
                                onClick={changeAllTask}
                            >
                                <FaSave />
                            </button>
                        ) : (
                            <button
                                className="edit"
                                onClick={() => editTask(task.id, task.myTask)}
                            >
                                <FaEdit />
                            </button>
                        )}

                        <button
                            className="delete"
                            onClick={() => deleteTask(task.id)}
                        >
                            <FaTrash />
                        </button>
                    </div>
                </div>

            ))}

        </div>

    );
};

export default List;