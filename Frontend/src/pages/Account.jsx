
import { useState, useEffect } from "react";
import { FaCheck, FaTimes } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import "../ui/Account.css";

const API_URL = "http://localhost:5000";

export default function Account() {
  const [showRegister, setShowRegister] = useState(false);

  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  const [login, setLogin] = useState({
    email: "",
    password: "",
  });

  const [reg, setReg] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirm: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  // VERIFY LOGIN TOKEN ON PAGE REFRESH
  useEffect(() => {
    const verifyUser = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setAuthLoading(false);
        return;
      }

      try {
        const response = await fetch(`${API_URL}/profile`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Session expired");
        }

        setUser(data.user);
        localStorage.setItem("user", JSON.stringify(data.user));
      } catch (error) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
      } finally {
        setAuthLoading(false);
      }
    };

    verifyUser();
  }, []);

  // OPEN REGISTER FORM
  const openRegister = () => {
    setError("");
    setSuccess("");
    setShowRegister(true);
  };

  // CLOSE REGISTER FORM
  const closeRegister = () => {
    setError("");
    setReg({
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirm: "",
    });
    setShowRegister(false);
  };

  // LOGIN INPUT CHANGE
  const handleLoginChange = (e) => {
    setLogin({
      ...login,
      [e.target.name]: e.target.value,
    });
  };

  // REGISTER INPUT CHANGE
  const handleRegChange = (e) => {
    setReg({
      ...reg,
      [e.target.name]: e.target.value,
    });
  };

  // LOGIN FUNCTION
  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(login),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      setUser(data.user);

      setLogin({
        email: "",
        password: "",
      });

      setSuccess("Login successful!");
    } catch (error) {
      setError(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // REGISTER FUNCTION
  const handleRegister = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (reg.password !== reg.confirm) {
      setError("Passwords do not match.");
      return;
    }

    if (reg.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);

    try {
      const fullName = `${reg.firstName} ${reg.lastName}`.trim();

      const response = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: fullName,
          email: reg.email,
          password: reg.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }

      setLogin({
        email: reg.email,
        password: "",
      });

      setReg({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirm: "",
      });

      setShowRegister(false);
      setSuccess("Account created successfully! Please sign in.");
    } catch (error) {
      setError(error.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  // LOGOUT FUNCTION
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);

    setLogin({
      email: "",
      password: "",
    });

    setError("");
    setSuccess("You have been logged out successfully.");
  };

  // FORGOT PASSWORD
  const handleForgot = (e) => {
    e.preventDefault();
    setError("Password reset functionality is not available yet.");
    setSuccess("");
  };

  // AUTHENTICATION LOADING
  if (authLoading) {
    return (
      <div className="container py-5 text-center">
        <p>Verifying your account...</p>
      </div>
    );
  }

  return (
    <div className="container py-4 acc">

      <h6 className="acc-title mb-4">Account</h6>

      {/* SUCCESS MESSAGE */}
      {success && (
        <div className="alert alert-success">
          {success}
        </div>
      )}

      {/* ERROR MESSAGE */}
      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      {/* LOGGED IN USER */}
      {user ? (
        <div className="row">
          <div className="col-md-6">
            <div className="acc-card">
              <p className="acc-small mb-2">
                My Account
              </p>

              <h5 className="acc-lead mb-3">
                Welcome, {user.name}!
              </h5>

              <p>
                <strong>Name:</strong> {user.name}
              </p>

              <p>
                <strong>Email:</strong> {user.email}
              </p>

              <button
                type="button"
                className="acc-btn mt-3"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      ) : !showRegister ? (

        /* LOGIN AND REGISTRATION SECTION */
        <div className="row g-4">

          {/* NEW USER */}
          <div className="col-md-6">
            <div className="acc-card h-100">

              <p className="acc-small mb-2">
                New here?
              </p>

              <h6 className="acc-lead mb-3">
                Registration is free and easy!
              </h6>

              <ul className="list-unstyled acc-list">
                <li>
                  <FaCheck className="me-2" />
                  Faster checkout
                </li>

                <li>
                  <FaCheck className="me-2" />
                  Save multiple shipping addresses
                </li>

                <li>
                  <FaCheck className="me-2" />
                  View and track orders and more
                </li>
              </ul>

              <button
                type="button"
                className="acc-btn mt-3"
                onClick={openRegister}
              >
                Create an account
              </button>

            </div>
          </div>

          {/* LOGIN FORM */}
          <div className="col-md-6">
            <form
              className="acc-card h-100"
              onSubmit={handleLogin}
            >

              <p className="acc-small mb-2">
                Already registered?
              </p>

              <h6 className="acc-lead mb-3">
                Sign in to your account
              </h6>

              <div className="mb-3">
                <label className="form-label">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Enter your email"
                  value={login.email}
                  onChange={handleLoginChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">
                  Password
                </label>

                <input
                  type="password"
                  name="password"
                  className="form-control"
                  placeholder="Enter your password"
                  value={login.password}
                  onChange={handleLoginChange}
                  required
                />
              </div>

              <button
                type="submit"
                className="acc-btn"
                disabled={loading}
              >
                {loading ? "Please wait..." : "Sign in"}
              </button>

              <div className="mt-3">
                <a
                  href="#"
                  className="acc-link"
                  onClick={handleForgot}
                >
                  Forgot your password?
                </a>
              </div>

            </form>
          </div>

        </div>

      ) : (

        /* REGISTER FORM */
        <form
          className="acc-card"
          onSubmit={handleRegister}
        >

          <p className="acc-small mb-2">
            Create Account
          </p>

          <h6 className="acc-lead mb-3">
            Register your account
          </h6>

          <div className="row">

            <div className="col-md-6 mb-3">
              <label className="form-label">
                First Name
              </label>

              <input
                type="text"
                name="firstName"
                className="form-control"
                placeholder="First Name"
                value={reg.firstName}
                onChange={handleRegChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">
                Last Name
              </label>

              <input
                type="text"
                name="lastName"
                className="form-control"
                placeholder="Last Name"
                value={reg.lastName}
                onChange={handleRegChange}
                required
              />
            </div>

          </div>

          <div className="mb-3">
            <label className="form-label">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter your email"
              value={reg.email}
              onChange={handleRegChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Password
            </label>

            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="Create password"
              value={reg.password}
              onChange={handleRegChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Confirm Password
            </label>

            <input
              type="password"
              name="confirm"
              className="form-control"
              placeholder="Confirm password"
              value={reg.confirm}
              onChange={handleRegChange}
              required
            />
          </div>

          <button
            type="submit"
            className="acc-btn"
            disabled={loading}
          >
            {loading ? "Please wait..." : "Register"}
          </button>

          <button
            type="button"
            className="acc-link acc-cancel ms-3"
            onClick={closeRegister}
          >
            <FaTimes className="me-1" />
            Cancel
          </button>

        </form>
      )}

    </div>
  );
}
