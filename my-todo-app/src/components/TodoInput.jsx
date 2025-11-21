import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todos/todoSlice";


export default function TodoInput() {
    const [text, setText] = useState("");
    const dispatch = useDispatch();


    function handleAdd() {
        if (text.trim() === "") return alert("Add a Task");
        dispatch(addTodo(text));
        setText("");
    }


    return (
        <div className="flex gap-2 mt-4 w-full max-w-md mx-auto">
            <input
                type="text"
                className="w-full p-2 border rounded-md"
                placeholder="Enter your task"
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <button
                onClick={handleAdd}
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
            >
                Add
            </button>
        </div>
    );
}