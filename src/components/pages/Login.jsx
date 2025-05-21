import React, { use } from "react";
import { FcGoogle } from "react-icons/fc";
import { AuthContext } from "../../Context/AuthCOntext";
import { useNavigate } from "react-router";
import Swal from "sweetalert2";

const Login = () => {
  const { LoginUser, googleSignIn } = use(AuthContext);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    LoginUser(email, password)
      .then((result) => {
        console.log(result);
        Swal.fire({
          icon: "success",
          title: "Login Successful!",
          text: "Welcome back!",
          timer: 2000,
          showConfirmButton: false,
        });
        navigate("/");
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const handleGoogleSignIn = () => {
    googleSignIn()
      .then((result) => {
        console.log(result.user);
        navigate("/");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="flex justify-center items-center min-h-screen max-w-7xl">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
        <h1 className="font-semibold  text-[#00A86B] text-center text-3xl">
          Login Your Account
        </h1>
        <form onSubmit={handleLogin} className="card-body">
          <fieldset className="fieldset">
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
              Login
            </button>
            <button
              onClick={handleGoogleSignIn}
              className="btn bg-white text-black border-[rgb(0,0,0,0.5)]"
            >
              <FcGoogle />
              Login with Google
            </button>
            <p className="font-semibold text-center">
              Don't have an account?
              <a
                href="/SignUp"
                className=" text-[#50C878] hover:underline ml-1"
              >
                Sign Up now
              </a>
            </p>
          </fieldset>
        </form>
      </div>
    </div>
  );
};

export default Login;
