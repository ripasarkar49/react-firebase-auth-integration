// import { createUserWithEmailAndPassword } from "firebase/auth";
import React, { use } from "react";
import { Link } from "react-router";
import { AuthContex } from "../../contex/AuthContex/AuthContex";
// import { auth } from "../../Firebase/firebase.init";

const Register = () => {
  const { currentUser } = use(AuthContex);
  //   console.log('in the register', authInfo);

  const handleRegister = (event) => {
    event.preventDefault();
    const email = event.target.email.value;
    const password = event.target.password.value;
    currentUser(email, password)
    .then(result=>{
        console.log(result.user);
        
    })
    .catch((Error)=>{
        console.log(Error);
        
    })
  };

  //   const handleRegister = (event) => {
  //     event.preventDefault();
  //     const email = event.target.email.value;
  //     const password = event.target.password.value;
  //     console.log("register", email, password);
  //     createUserWithEmailAndPassword(auth,email,password)
  //     .then(result=>{
  //         console.log(result.user);

  //     })
  //     .catch((Error)=>{
  //         console.log(Error);

  //     })
  //   };

  return (
    <div className="card bg-base-100 mt-10 mx-auto w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <h1 className="text-3xl font-bold">Please Register!</h1>
        <form onSubmit={handleRegister}>
          <fieldset className="fieldset">
            {/* Name field */}
            <label className="label">Name</label>
            <input
              type="text"
              name="name"
              className="input"
              placeholder="Your Name"
            />
            {/* Email field */}
            <label className="label">Email</label>
            <input
              type="email"
              name="email"
              className="input"
              placeholder="Email"
            />
            {/* password field */}
            <label className="label">Password</label>
            <input
              type="password"
              name="password"
              className="input"
              placeholder="Password"
            />
            <div>
              <a className="link link-hover">Forgot password?</a>
            </div>
            <button className="btn btn-neutral mt-4">Login</button>
          </fieldset>
          <p>
            Already have an account. Please{" "}
            <Link className="text-blue-500 underline" to="/login">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
