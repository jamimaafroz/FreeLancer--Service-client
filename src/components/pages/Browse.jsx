import React, { useEffect, useState } from "react";
import { NavLink } from "react-router";
import { Fade } from "react-awesome-reveal";

const Browse = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://freelancer-service-server-rosy.vercel.app/tasks")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch tasks");
        return res.json();
      })
      .then((data) => {
        setTasks(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <span className="loading loading-infinity loading-xl text-primary"></span>
      </div>
    );
  }
  if (error) return <p className="p-4 text-red-600">Error: {error}</p>;

  return (
    <div className="max-w-7xl mx-auto p-6 ">
      <div className="w-full text-center">
        <h1 className="text-3xl font-bold mb-6 text-[#00A86B]">
          Browse All Tasks
        </h1>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tasks.map((task) => (
          <Fade key={task._id} triggerOnce>
            <div className="border rounded-xl shadow p-5 hover:shadow-lg transition">
              <h2 className="text-xl font-semibold mb-2">{task.title}</h2>
              <p className="text-gray-700 mb-1">
                <strong>Category:</strong> {task.category}
              </p>
              <p className="text-gray-700 mb-1">
                <strong>Budget:</strong> ${task.budget}
              </p>
              <p className="text-gray-700 mb-3">
                <strong>Deadline:</strong>{" "}
                {new Date(task.deadline).toLocaleDateString()}
              </p>

              <NavLink to={`/DetailsTask/${task._id}`}>
                <button className="btn btn-info btn-sm">See Details</button>
              </NavLink>
            </div>
          </Fade>
        ))}
      </div>
    </div>
  );
};

export default Browse;
