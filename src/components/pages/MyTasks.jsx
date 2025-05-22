import React, { useState } from "react";
import { NavLink, useLoaderData } from "react-router";
import Swal from "sweetalert2";
// fixed import path

const MyTasks = () => {
  const initialTasks = useLoaderData();
  // Ensure each task has bids initialized to 0 if missing
  const [tasks, setTasks] = useState(
    initialTasks.map((task) => ({
      ...task,
      bids: task.bids !== undefined ? task.bids : 0,
    }))
  );
  console.log(initialTasks);
  const handleDelete = (_id) => {
    console.log(_id);
    Swal.fire({
      title: "Are you sure?",
      text: "This task will be permanently deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        console.log(result.isConfirmed);
        fetch(`http://localhost:3000/tasks/${_id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            console.log("after delete", data);
            if (data.deletedCount) {
              Swal.fire({
                title: "Deleted!",
                text: "Your task has been deleted",
                icon: "success",
              });
            }
          });
      }
    });
  };

  const handleBid = (id) => {
    const updatedTasks = tasks.map((task) =>
      task._id === id ? { ...task, bids: task.bids + 1 } : task
    );
    setTasks(updatedTasks);
  };
  return (
    <div>
      <div></div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
        {initialTasks.map((task) => (
          <div
            key={task._id}
            className="bg-white border border-gray-200 rounded-xl shadow-md p-6 hover:shadow-lg transition duration-300 space-y-3"
          >
            <h2 className="text-xl font-bold text-[#00A86B]">{task.title}</h2>

            <p className="text-sm text-gray-600">
              <span className="font-semibold">Category:</span> {task.category}
            </p>
            <p className="text-sm text-gray-600">
              <span className="font-semibold">Deadline:</span>{" "}
              {new Date(task.deadline).toLocaleDateString()}
            </p>
            <p className="text-sm text-gray-600">
              <span className="font-semibold">Budget:</span> ${task.budget}
            </p>
            <p className="text-sm text-gray-600">
              <span className="font-semibold">Bids:</span> {task.bids}
            </p>

            <div className="flex flex-wrap gap-3 pt-4">
              <NavLink to={`/updateTasks/${task._id}`}>
                <button className="btn btn-sm btn-warning">Update</button>
              </NavLink>
              <NavLink to={`/DetailsTask/${task._id}`}>
                <button className="btn btn-sm btn-info">Details</button>
              </NavLink>

              <button
                onClick={() => handleDelete(task._id)}
                className="btn btn-sm btn-error"
              >
                Delete
              </button>
              <button
                onClick={() => handleBid(task._id)}
                className="btn btn-sm btn-outline btn-success"
              >
                Bids
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyTasks;
