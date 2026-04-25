import { useRef, useState } from "react";
import { MdDelete, MdEdit } from "react-icons/md";

export default function TodoItem(props) {
  const dialog = useRef();

  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(props.todo.title);

  function openmodal(isEditing) {
    isEditing ? setEditing(true) : setEditing(false);

    dialog.current.showModal();
  }

  function closeModal() {
    dialog.current.close();
  }

  const clickOutsideModal = (e) => {
    if (e.target === dialog.current) {
      closeModal();
    }
  };

  const submitForm = (e) => {
    e.preventDefault();

    if (editing) {
      const task = {
        title: title,
        date: props.todo.date,
      };
      props.updateTask(task, props.id);
    } else {
      props.deleteTask(props.id);
    }

    closeModal();
  };

  return (
    <>
      <li className="flex bg-white rounded shadow-sm p-4 mt-4 frist:md-0">
        <div className="flex gap-x-4 mr-auto items-center ">
          <div className="h-6 w-6 rounded-full shadow-sm text-white text-sm bg-teal-400 text-center contect-center">
            {props.id + 1}
          </div>
          <div className="">
            <p className="font-semibold">{props.todo.title}</p>
            <p className="text-sm text-gray-400">{props.todo.date}</p>
          </div>
        </div>
        <div className="flex items-center gap-x-2 ">
          <button
            onClick={() => openmodal(false)}
            type="button"
            className="p-1 bg-gray-100 rounded-sm text-gray-500 hover:bg-gray-200 hover:cursor-pointer"
          >
            <MdDelete />
          </button>
          <button
            onClick={() => openmodal(true)}
            type="button"
            className="p-1 bg-gray-100 rounded-sm text-gray-500 hover:bg-gray-200 hover:cursor-pointer"
          >
            <MdEdit />
          </button>
        </div>
      </li>
      <dialog
        onClick={clickOutsideModal}
        ref={dialog}
        className="rounded-md w-120 outline-none"
        style={{ margin: "auto" }}
      >
        <form onSubmit={submitForm} className="p-6">
          <h3 className="font-semibold text-xl ">
            {editing ? "Edit Task" : "Do you want to delete?"}
          </h3>
          <div className="mt-2">
            {editing ? (
              <input
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                }}
                type="text"
                className="focus:outline-none w-full rounded py-2 border px-3"
                maxLength="30"
                placeholder="Type somting here.."
                autoFocus
                required
              />
            ) : (
              "This will  permanetly delete this task."
            )}
          </div>
          <div className="mt-12 text-end space-x-2">
            <button
              onClick={closeModal}
              type="button"
              className="rounded-md border border-gray-200 px-3 py-2 hover:cursor-pointer hover:bg-gray-50"
            >
              Close
            </button>
            <button
              type="submit"
              className={
                editing
                  ? "rounded bg-teal-500 px-3 py-2 text-white hover:bg-teal-600"
                  : "rounded bg-red-500 px-3 py-2 text-white hover:bg-red-600"
              }
            >
              {editing ? "Confirm" : "Delete"}
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
