import { useContext } from "react";
import { MyContext } from "./context/context";
import { FaEdit, FaTrash } from "react-icons/fa"

const List = () => {
    let { addAllTask, todoList, changeList, changeAllTask } = useContext(MyContext)
    return (
        
        <div>
            {addAllTask.map(task => (
                <div key={task.id}>
                    <h1>{task.myTask} <button><FaEdit /></button> <button><FaTrash /></button></h1>
                </div>
            ))}
        </div>
    )
}

export default List;