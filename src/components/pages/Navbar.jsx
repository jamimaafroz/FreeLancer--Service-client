import React, { useContext } from "react";
import { AiFillCodepenCircle } from "react-icons/ai";
import { FiAlignJustify } from "react-icons/fi";

import "./Navbar.css";
import { AuthContext } from "../../Context/AuthCOntext";
import Swal from "sweetalert2";
import { Link, NavLink } from "react-router";

const Navbar = ({ theme, toggleTheme }) => {
  const { user, SignOutUser } = useContext(AuthContext);

  const handleSignOut = () => {
    SignOutUser()
      .then(() => {
        Swal.fire({
          icon: "success",
          title: "SignOut Successful!",
          text: "Thank You",
          timer: 2000,
          showConfirmButton: false,
        });
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const links = (
    <>
      <li className="px-2 text-[#1B4D3E]">
        <Link to="/">Home</Link>
      </li>
      {user && (
        <>
          <li className="px-2 text-[#1B4D3E]">
            <Link to="/addTasks">Add Task</Link>
          </li>
          <li className="px-2 text-[#1B4D3E]">
            <Link to="/myTasks">My Posted Tasks</Link>
          </li>
          <li className="px-2 text-[#1B4D3E]">
            <Link to="/updateTasks/:id">Update Task</Link>
          </li>
        </>
      )}
      <li className="px-2 text-[#1B4D3E]">
        <Link to="/browse">Browse Tasks</Link>
      </li>
    </>
  );

  return (
    <div className="max-w-7xl mx-auto">
      <div className="navbar bg-base-100 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <FiAlignJustify />
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {links}
            </ul>
          </div>
          <a className="flex items-center text-center gap-2">
            <span className="text-3xl text-[#50C878]">
              <AiFillCodepenCircle />
            </span>
            <div className="flex flex-col justify-start text-left">
              <span className="text-3xl font-bold text-[#50C878]">
                FreeLancer
              </span>
              <span className="text-lg text-[#1B4D3E]">Services</span>
            </div>
          </a>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{links}</ul>
        </div>

        <div className="navbar-end gap-2">
          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="px-4 py-2 rounded text-sm"
            style={{
              backgroundColor: theme === "light" ? "#333" : "#eee",
              color: theme === "light" ? "#fff" : "#111",
              border: "none",
            }}
          >
            {theme === "light" ? "Dark Mode" : "Light Mode"}
          </button>

          {user ? (
            <div className="relative group">
              <img
                src={
                  user.photoURL ||
                  "https://i.ibb.co/yY4QGtF/placeholder-profile.png"
                }
                alt="profile"
                className="w-10 h-10 rounded-full border-2 border-green-500 cursor-pointer"
              />
              <div className="absolute right-0 mt-2 hidden w-52 rounded-lg bg-white p-4 text-sm shadow-md group-hover:block z-50">
                <p className="font-semibold text-gray-800">
                  {user.displayName || "No Name"}
                </p>
                <p className="text-gray-600 break-words">{user.email}</p>
                <div className="mt-2">
                  <Link
                    to="/profile"
                    className="text-green-600 hover:underline"
                  >
                    View Profile
                  </Link>
                </div>
                <button
                  onClick={handleSignOut}
                  className="mt-3 w-full rounded bg-green-500 py-1 text-white hover:bg-green-600"
                >
                  Sign Out
                </button>
              </div>
            </div>
          ) : (
            <>
              <NavLink to="/Login">
                <button className="btn btn-outline btn-success">Login</button>
              </NavLink>
              <NavLink to="/SignUp">
                <button className="btn btn-soft btn-success">SignUp</button>
              </NavLink>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
