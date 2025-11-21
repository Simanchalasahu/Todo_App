import { useDispatch } from "react-redux";
import { deleteTodo, toggleTodo, editTodo } from "../features/todos/todoSlice";
import { useState } from "react";

export default function TodoItem({ todo }) {
    const dispatch = useDispatch();
    const [isEditing, setIsEditing] = useState(false);
    const [updatedText, setUpdatedText] = useState(todo.text);

    function handleSave() {
        if (updatedText.trim() === "") return;
        dispatch(editTodo({ id: todo.id, newText: updatedText }));
        setIsEditing(false);
    }

    return (
        <div className="bg-white shadow p-3 rounded-md mb-2 flex justify-between items-center">

            {isEditing ? (
                <input
                    className="border p-2 rounded w-full mr-2"
                    value={updatedText}
                    onChange={(e) => setUpdatedText(e.target.value)}
                />
            ) : (
                <span
                    className={`text-lg cursor-pointer ${todo.completed ? "line-through text-gray-400" : ""
                        }`}
                    onClick={() => dispatch(toggleTodo(todo.id))}
                >
                    {todo.text}
                </span>
            )}

            <div className="flex gap-2">

                {isEditing ? (
                    <>
                        <button
                            className="text-green-600 font-bold"
                            onClick={handleSave}
                        >
                            ✔
                        </button>
                        <button
                            className="text-gray-500 font-bold"
                            onClick={() => {
                                setUpdatedText(todo.text);
                                setIsEditing(false);
                            }}
                        >
                            ✖
                        </button>
                    </>
                ) : (
                    <>
                        <button
                            className="text-blue-600 font-bold"
                            onClick={() => setIsEditing(true)}
                        >
                            ✎
                        </button>

                        <button
                            className="text-red-500 font-bold"
                            onClick={() => dispatch(deleteTodo(todo.id))}
                        >
                            ✕
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}
