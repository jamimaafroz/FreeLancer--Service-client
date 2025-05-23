import React, { use } from "react";
import { AuthContext } from "../../Context/AuthCOntext";
import Swal from "sweetalert2";

const AddTasks = () => {
  const { user } = use(AuthContext);
  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const taskData = Object.fromEntries(formData.entries());
    console.log(taskData);
    fetch("https://freelancer-service-server-rosy.vercel.app/tasks", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(taskData),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("this task data details", data);
        if (data.insertedId || data.acknowledged) {
          Swal.fire({
            title: "Success!",
            text: "Task added successfully.",
            icon: "success",
            confirmButtonText: "OK",
          });
        }
      })
      .catch((err) => {
        console.error("Error adding task:", err);
        Swal.fire({
          title: "Error!",
          text: "Failed to add task.",
          icon: "error",
          confirmButtonText: "Try Again",
        });
      });
  };
  return (
    <div className="flex justify-center items-center min-h-screen px-4 m-6">
      <div className="card bg-base-100 w-full max-w-3xl shadow-2xl py-8 px-6">
        <h1 className="font-semibold text-[#00A86B] text-center text-3xl mb-6">
          Add Tasks
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Task Title */}
          <div>
            <label className="label">Task Title</label>
            <input
              name="title" // ✅ Add name
              type="text"
              className="input input-bordered w-full"
              placeholder="Enter task title"
            />
          </div>

          {/* Category Dropdown */}
          <div>
            <label className="label">Category</label>
            <select name="category" className="select select-bordered w-full">
              <option>Web Development</option>
              <option>Design</option>
              <option>Writing</option>
              <option>Marketing</option>
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="label">Description</label>
            <textarea
              name="description" // ✅ Add name
              className="textarea textarea-bordered w-full"
              rows="3"
              placeholder="Enter task description"
            ></textarea>
          </div>

          {/* Deadline */}
          <div>
            <label className="label">Deadline</label>
            <input
              name="deadline" // ✅ Add name
              type="date"
              className="input input-bordered w-full"
            />
          </div>

          {/* Budget */}
          <div>
            <label className="label">Budget</label>
            <input
              name="budget" // ✅ Add name
              type="number"
              className="input input-bordered w-full"
              placeholder="$100"
            />
          </div>

          {/* User Email (Read-only) */}
          <div>
            <label className="label">User Email</label>
            <input
              name="email" // ✅ Add name
              type="email"
              className="input input-bordered w-full"
              value={user?.email || ""}
              readOnly
            />
          </div>

          {/* User Name (Read-only) */}
          <div>
            <label className="label">User Name</label>
            <input
              name="username" // ✅ Add name
              type="text"
              className="input input-bordered w-full"
              value={user?.displayName || ""}
              readOnly
            />
          </div>

          {/* Add Button */}
          <div className="text-center pt-4">
            <button type="submit" className="btn btn-success w-full">
              Add Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTasks;
