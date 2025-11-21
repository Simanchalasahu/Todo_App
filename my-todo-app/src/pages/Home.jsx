import { useSelector } from "react-redux";
import TodoInput from "../components/Todoinput";
import TodoItem from "../components/Todoitem";

export default function Home() {
    const todos = useSelector((state) => state.todos);


    return (
        <div className="p-4 max-w-md mx-auto">
            <h1 className="text-3xl font-bold text-center">ToDo List</h1>


            <TodoInput />


            <div className="mt-6">
                {todos.length === 0 ? (
                    <p className="text-center text-gray-500">No tasks yet</p>
                ) : (
                    todos.map((todo) => <TodoItem key={todo.id} todo={todo} />)
                )}
            </div>
        </div>
    );
}