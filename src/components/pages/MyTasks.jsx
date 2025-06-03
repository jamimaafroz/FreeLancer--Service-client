import React from "react";
import { NavLink, useLoaderData } from "react-router";
import Swal from "sweetalert2";

const MyTasks = () => {
  const initialTasks = useLoaderData();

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
        fetch(
          `https://freelancer-service-server-rosy.vercel.app/tasks/${_id}`,
          {
            method: "DELETE",
          }
        )
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount) {
              Swal.fire({
                title: "Deleted!",
                text: "Your task has been deleted",
                icon: "success",
              });
              window.location.reload();
            }
          });
      }
    });
  };

  return (
    <div className="max-w-7xl mx-auto my-10 px-4">
      <h1 className="text-3xl font-bold text-[#035e3c] mb-6 text-center">
        My Tasks
      </h1>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-md">
          <thead className="bg-[#00A86B] text-white">
            <tr>
              <th className="py-3 px-4 text-left">Title</th>
              <th className="py-3 px-4 text-left">Category</th>
              <th className="py-3 px-4 text-left">Deadline</th>
              <th className="py-3 px-4 text-left">Budget</th>
              <th className="py-3 px-4 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {initialTasks.map((task) => (
              <tr
                key={task._id}
                className="border-b border-gray-200 hover:bg-gray-100 transition"
              >
                <td className="py-3 px-4">{task.title}</td>
                <td className="py-3 px-4">{task.category}</td>
                <td className="py-3 px-4">
                  {new Date(task.deadline).toLocaleDateString()}
                </td>
                <td className="py-3 px-4">${task.budget}</td>
                <td className="py-3 px-4 space-x-2">
                  <NavLink to={`/updateTasks/${task._id}`}>
                    <button className="btn btn-sm btn-warning">Update</button>
                  </NavLink>
                  <NavLink to={`/DetailsTask/${task._id}`}>
                    <button className="btn btn-sm btn-info">Details</button>
                  </NavLink>
                  <button
                    onClick={() => handleShowBids(task._id, task.title)}
                    className="btn btn-sm btn-success"
                  >
                    Bids
                  </button>
                  <button
                    onClick={() => handleDelete(task._id)}
                    className="btn btn-sm btn-error"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyTasks;
