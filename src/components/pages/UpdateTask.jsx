import React from "react";
import { useLoaderData, useNavigate } from "react-router";

import Swal from "sweetalert2";

const UpdateTask = () => {
  const task = useLoaderData();
  const navigate = useNavigate();

  const { _id, title, category, description, deadline, budget } = task;

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const updatedTask = {
      title: form.title.value,
      category: form.category.value,
      description: form.description.value,
      deadline: form.deadline.value,
      budget: form.budget.value,
    };

    fetch(`https://freelancer-service-server-rosy.vercel.app/tasks/${_id}`, {
      method: "PUT",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(updatedTask),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.modifiedCount > 0) {
          Swal.fire({
            icon: "success",
            title: "Task Updated!",
            showConfirmButton: false,
            timer: 1500,
          });
          navigate("/myTasks");
        }
      });
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white shadow-md rounded-xl m-10">
      <h2 className="text-2xl font-bold mb-6 text-[#00A86B] text-center">
        Update Task
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="title"
          defaultValue={title}
          className="input input-bordered w-full"
          placeholder="Task Title"
          required
        />

        <select
          name="category"
          defaultValue={category}
          className="select select-bordered w-full"
        >
          <option>Web Development</option>
          <option>Design</option>
          <option>Writing</option>
          <option>Marketing</option>
        </select>

        <textarea
          name="description"
          defaultValue={description}
          className="textarea textarea-bordered w-full"
          rows="3"
          placeholder="Description"
        ></textarea>

        <input
          name="deadline"
          type="date"
          defaultValue={deadline}
          className="input input-bordered w-full"
          required
        />

        <input
          name="budget"
          type="number"
          defaultValue={budget}
          className="input input-bordered w-full"
          placeholder="Budget"
          required
        />

        <button type="submit" className="btn btn-success w-full">
          Update Task
        </button>
      </form>
    </div>
  );
};

export default UpdateTask;
