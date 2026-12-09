import React from "react";
import "../assets/style.css";
import "../assets/bootstrap.min.css";

const Header = () => {
  const logout = async (event) => {
    event.preventDefault();
    const response = await fetch(window.location.origin + "/djangoapp/logout", { method: "GET" });
    const data = await response.json();
    const username = sessionStorage.getItem("username") || "";

    if (response.ok && data.userName === "") {
      sessionStorage.removeItem("username");
      alert("Logging out " + username + "...");
      window.location.href = window.location.origin;
    } else {
      alert("The user could not be logged out.");
    }
  };

  const currentUser = sessionStorage.getItem("username");

  return (
    <nav className="navbar navbar-expand-lg navbar-light" style={{ backgroundColor: "darkturquoise", height: "1in" }}>
      <div className="container-fluid">
        <h2 style={{ paddingRight: "5%" }}>Dealerships</h2>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarText" aria-controls="navbarText" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarText">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item"><a className="nav-link active" style={{ fontSize: "larger" }} href="/">Home</a></li>
            <li className="nav-item"><a className="nav-link" style={{ fontSize: "larger" }} href="/about">About Us</a></li>
            <li className="nav-item"><a className="nav-link" style={{ fontSize: "larger" }} href="/contact">Contact Us</a></li>
          </ul>
          <span className="navbar-text">
            <div className="loginlink">
              {currentUser ? (
                <div className="input_panel">
                  <span className="username">{currentUser}</span>
                  <a className="nav_item" href="/" onClick={logout}>Logout</a>
                </div>
              ) : null}
            </div>
          </span>
        </div>
      </div>
    </nav>
  );
};

export default Header;
