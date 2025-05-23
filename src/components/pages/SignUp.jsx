import React, { use } from "react";
import { FcGoogle } from "react-icons/fc";

import { AuthContext } from "../../Context/AuthCOntext";
import { useNavigate } from "react-router";
import { updateProfile } from "firebase/auth";
import { auth } from "../../firebase.init";
import Swal from "sweetalert2";

const SignUp = () => {
  const { createUser, googleSignIn } = use(AuthContext);
  const navigate = useNavigate();

  const handleSignUp = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const photo = e.target.photo.value;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const isLongEnough = password.length >= 6;

    if (!hasUpperCase || !hasLowerCase || !isLongEnough) {
      Swal.fire({
        icon: "error",
        title: "Invalid Password",
        text: "Password must have at least 1 uppercase, 1 lowercase, and be at least 6 characters long.",
      });
      return;
    }

    console.log(email, name, photo, password);

    createUser(email, password)
      .then((result) => {
        console.log(result);
        navigate("/");

        const profile = {
          displayName: name,
          photoURL: photo,
        };

        updateProfile(auth.currentUser, profile)
          .then(() => {
            console.log("Profile picture updated");
          })
          .catch((error) => {
            console.log(error);
          });
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const handleGoogleSignIn = () => {
    googleSignIn()
      .then((result) => {
        console.log("Google sign-in success:", result.user);
        navigate("/");
      })
      .catch((error) => {
        console.error("Google Sign-In Error:", error);
        Swal.fire("Google Sign-In Failed", error.message, "error");
      });
  };

  return (
    <div className="flex justify-center items-center min-h-screen max-w-7xl">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
        <h1 className="font-bold text-center text-3xl text-[#00A86B]">
          Sign Up
        </h1>
        <form onSubmit={handleSignUp} className="card-body">
          <fieldset className="fieldset">
            <label className="label text-[#1B4D3E] text-xl">Name</label>
            <input
              name="name"
              type="text"
              className="input"
              placeholder="Your Name"
            />

            <label className="label text-[#1B4D3E] text-xl">Photo URL</label>
            <input
              name="photo"
              type="text"
              className="input"
              placeholder="Your Photo URL"
            />
            <label className="label text-[#1B4D3E] text-xl">Email</label>
            <input
              name="email"
              type="email"
              className="input"
              placeholder="Email"
            />

            <label className="label text-[#1B4D3E] text-xl">Password</label>
            <input
              name="password"
              type="password"
              className="input"
              placeholder="Password"
            />

            <button type="submit" className="btn btn-neutral mt-4">
              Sign Up
            </button>
            <button
              type="button"
              onClick={handleGoogleSignIn}
              className="btn bg-white text-black border-[rgb(0,0,0,0.5)]"
            >
              <FcGoogle />
              Sign Up with Google
            </button>
            <p className="font-semibold text-center">
              Already have an account?
              <a href="/Login" className=" text-[#50C878] hover:underline ml-1">
                Login now
              </a>
            </p>
          </fieldset>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
