import React from "react";

const AddTasks = () => {
  return (
    <div className="flex justify-center items-center min-h-screen px-4 m-6">
      <div className="card bg-base-100 w-full max-w-lg shadow-2xl py-8 px-6">
        <h1 className="font-semibold text-[#00A86B] text-center text-3xl mb-6">
          Add Tasks
        </h1>
        <form className="space-y-4">
          {/* Task Title */}
          <div>
            <label className="label">Task Title</label>
            <input
              type="text"
              className="input input-bordered w-full"
              placeholder="Enter task title"
            />
          </div>

          {/* Category Dropdown */}
          <div>
            <label className="label">Category</label>
            <select className="select select-bordered w-full">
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
              className="textarea textarea-bordered w-full"
              rows="3"
              placeholder="Enter task description"
            ></textarea>
          </div>

          {/* Deadline */}
          <div>
            <label className="label">Deadline</label>
            <input type="date" className="input input-bordered w-full" />
          </div>

          {/* Budget */}
          <div>
            <label className="label">Budget</label>
            <input
              type="number"
              className="input input-bordered w-full"
              placeholder="$100"
            />
          </div>

          {/* User Email (Read-only) */}
          <div>
            <label className="label">User Email</label>
            <input
              type="email"
              className="input input-bordered w-full"
              value="user@example.com"
              readOnly
            />
          </div>

          {/* User Name (Read-only) */}
          <div>
            <label className="label">User Name</label>
            <input
              type="text"
              className="input input-bordered w-full"
              value="John Doe"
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
