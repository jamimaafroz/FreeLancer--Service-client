import React, { use } from "react";
import { FcGoogle } from "react-icons/fc";

import { AuthContext } from "../../Context/AuthCOntext";

const SignUp = () => {
  const { createUser } = use(AuthContext);

  const handleSignUp = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const photo = e.target.photo.value;

    console.log(email, name, photo, password);

    createUser(email, password)
      .then((result) => {
        console.log(result);
      })
      .catch((error) => {
        console.log(error);
      });

    // //Create user

    // createUserWithEmailAndPassword(auth, email, password)
    //   .then((result) => {
    //     console.log(result);
    //   })
    //   .catch((error) => {
    //     console.log(error);
    //   });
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
              //   value={email}
              //   onChange={(e) => setEmail(e.target.value)}
            />

            <label className="label text-[#1B4D3E] text-xl">Photo Url</label>
            <input
              name="photo"
              type="text"
              className="input"
              placeholder="Your Photo Url"
              //   value={email}
              //   onChange={(e) => setEmail(e.target.value)}
            />
            <label className="label text-[#1B4D3E] text-xl">Email</label>
            <input
              name="email"
              type="email"
              className="input"
              placeholder="Email"
              //   value={email}
              //   onChange={(e) => setEmail(e.target.value)}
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
            <button className="btn bg-white text-black border-[rgb(0,0,0,0.5)]">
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
