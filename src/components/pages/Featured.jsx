import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { Fade } from "react-awesome-reveal";

const Featured = () => {
  const [featuredTasks, setFeaturedTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://freelancer-service-server-rosy.vercel.app/featured-tasks")
      .then((res) => res.json())
      .then((data) => {
        setFeaturedTasks(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching featured tasks:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="text-center text-lg">Loading featured tasks...</p>;
  }

  return (
    <section className="my-6">
      <div className="max-w-7xl mx-auto p-6">
        <h2 className="text-3xl font-bold text-center mb-8">Featured Tasks</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredTasks.map((task) => (
            <Fade key={task._id} triggerOnce>
              <div className="bg-white border border-gray-200 rounded-xl shadow-md p-6 hover:shadow-lg transition duration-300 space-y-3">
                <h2 className="text-xl font-semibold text-[#00A86B]">
                  {task.title}
                </h2>
                <p className="text-gray-600 text-sm">
                  <strong>Category:</strong> {task.category}
                </p>
                <p className="text-gray-600 text-sm">
                  <strong>Deadline:</strong>{" "}
                  {new Date(task.deadline).toLocaleDateString()}
                </p>
                <p className="text-gray-600 text-sm">
                  <strong>Budget:</strong> ${task.budget}
                </p>
                <button
                  onClick={() => navigate(`/DetailsTask/${task._id}`)}
                  className="btn btn-sm btn-info mt-2"
                >
                  See Details
                </button>
              </div>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Featured;
