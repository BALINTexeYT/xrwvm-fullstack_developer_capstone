import React, { useState } from "react";
import "./Register.css";
import Header from "../Header/Header";

const Register = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");

  const register = async (event) => {
    event.preventDefault();
    const response = await fetch(window.location.origin + "/djangoapp/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ firstName, lastName, email, userName, password }),
    });
    const data = await response.json();

    if (response.ok && data.status === "Registered") {
      sessionStorage.setItem("username", data.userName);
      window.location.href = "/";
    } else {
      alert(data.error || "Registration failed.");
    }
  };

  return (
    <div>
      <Header />
      <main className="register_container">
        <h1 className="header">SignUp</h1>
        <form className="inputs" onSubmit={register}>
          <div className="input"><label htmlFor="firstName">First Name</label><input id="firstName" className="input_field" value={firstName} onChange={(e) => setFirstName(e.target.value)} required /></div>
          <div className="input"><label htmlFor="lastName">Last Name</label><input id="lastName" className="input_field" value={lastName} onChange={(e) => setLastName(e.target.value)} required /></div>
          <div className="input"><label htmlFor="email">Email</label><input id="email" type="email" className="input_field" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
          <div className="input"><label htmlFor="userName">Username</label><input id="userName" className="input_field" value={userName} onChange={(e) => setUserName(e.target.value)} required /></div>
          <div className="input"><label htmlFor="password">Password</label><input id="password" type="password" className="input_field" value={password} onChange={(e) => setPassword(e.target.value)} required /></div>
          <div className="submit_panel"><button className="submit" type="submit">Register</button></div>
        </form>
      </main>
    </div>
  );
};

export default Register;
