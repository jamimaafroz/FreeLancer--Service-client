import React, { useState } from "react";
import { NavLink, useLoaderData } from "react-router";

const DetailesTask = () => {
  const task = useLoaderData();
  const savedBids = localStorage.getItem(`bidsCount-${task._id}`);
  const [bidsCount, setBidsCount] = useState(
    savedBids ? Number(savedBids) : task.bids || 0
  );

  const handleBidClick = () => {
    const newCount = bidsCount + 1;
    setBidsCount(newCount);
    localStorage.setItem(`bidsCount-${task._id}`, newCount.toString());
  };

  const { title, category, description, deadline, budget, email, username } =
    task;

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 m-10">
      <div className="bg-white shadow-lg rounded-xl border p-8 space-y-6">
        <div className="text-xl font-semibold text-[#00A86B]">
          You bid for {bidsCount}{" "}
          {bidsCount === 1 ? "opportunity" : "opportunities"}.
        </div>
        <h1 className="text-3xl font-bold text-[#00A86B]">{title}</h1>

        <div className="space-y-2 text-gray-700">
          <p>
            <span className="font-semibold">Category:</span> {category}
          </p>
          <p>
            <span className="font-semibold">Deadline:</span>{" "}
            {new Date(deadline).toLocaleDateString()}
          </p>
          <p>
            <span className="font-semibold">Budget:</span> ${budget}
          </p>
          <p>
            <span className="font-semibold">Posted By:</span> {username}
          </p>
          <p>
            <span className="font-semibold">Email:</span> {email}
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-1">
            Description:
          </h2>
          <p className="text-gray-600">{description}</p>
        </div>

        <div className="flex gap-2 pt-6">
          <button onClick={handleBidClick} className="btn btn-success">
            Bids
          </button>
          <NavLink to="/myTasks">
            <button className="btn btn-outline btn-info">Back to Tasks</button>
          </NavLink>
          <NavLink to={`/updateTasks/${task._id}`}>
            <button className="btn btn-outline btn-warning">Update Task</button>
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default DetailesTask;
