import React from "react";
import { NavLink, useLoaderData } from "react-router";
import Swal from "sweetalert2";
import { Fade } from "react-awesome-reveal";

const MyTasks = () => {
  const initialTasks = useLoaderData();

  // Get bids count from localStorage or fallback to task.bids
  const getBidCount = (taskId, defaultCount = 0) => {
    const savedCount = localStorage.getItem(`bidsCount-${taskId}`);
    return savedCount ? Number(savedCount) : defaultCount;
  };

  const handleShowBids = (taskId, title) => {
    const bids = getBidCount(taskId, 0);
    Swal.fire({
      title: `Bids for "${title}"`,
      text: `This task has ${bids} ${bids === 1 ? "bid" : "bids"}.`,
      icon: "info",
      confirmButtonText: "Close",
    });
  };

  const handleDelete = (_id) => {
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
        fetch(`http://localhost:3000/tasks/${_id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount) {
              Swal.fire({
                title: "Deleted!",
                text: "Your task has been deleted",
                icon: "success",
              });
              window.location.reload(); // or update state for better UX
            }
          });
      }
    });
  };

  return (
    <div className="max-w-7xl mx-auto m-10">
      <div className="w-full text-center text-3xl font-bold text-[#035e3c]">
        My Tasks
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
        {initialTasks.map((task) => (
          <Fade key={task._id} triggerOnce>
            <div className="bg-white border border-gray-200 rounded-xl shadow-md p-6 hover:shadow-lg transition duration-300 space-y-3">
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

              <div className="flex flex-wrap gap-3 pt-4">
                <NavLink to={`/updateTasks/${task._id}`}>
                  <button className="btn btn-sm btn-warning">Update</button>
                </NavLink>
                <NavLink to={`/DetailsTask/${task._id}`}>
                  <button className="btn btn-sm btn-info">Details</button>
                </NavLink>

                {/* New Bids Button */}
                <button
                  className="btn btn-sm btn-success"
                  onClick={() => handleShowBids(task._id, task.title)}
                >
                  Bids
                </button>

                <button
                  onClick={() => handleDelete(task._id)}
                  className="btn btn-sm btn-error"
                >
                  Delete
                </button>
              </div>
            </div>
          </Fade>
        ))}
      </div>
    </div>
  );
};

export default MyTasks;
