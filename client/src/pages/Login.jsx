import "./Login.css";
import Navbar from "../components/Navbar";
import Toast from "../components/Toast";
import LoadingSpinner from "../components/LoadingSpinner";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

import {
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
} from "firebase/auth";

import { auth } from "../firebase";

function Login() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("success");

  const showNotification = (message, type) => {
    setToastMessage(message);
    setToastType(type);
    setShowToast(true);

    setTimeout(() => {
      setShowToast(false);
    }, 4000);
  };

  // Forgot Password
  const resetPassword = async () => {

    if (!email) {
      showNotification(
        "Please enter your email address first.",
        "warning"
      );
      return;
    }

    try {

      await sendPasswordResetEmail(auth, email);

      showNotification(
        "Password reset email sent. Please check your inbox.",
        "success"
      );

    } catch (err) {

      let message = "Unable to send password reset email.";

      switch (err.code) {

        case "auth/invalid-email":
          message = "Please enter a valid email address.";
          break;

        case "auth/user-not-found":
          message = "No account exists with this email.";
          break;

        case "auth/too-many-requests":
          message = "Too many requests. Please try again later.";
          break;

        default:
          message = "Unable to send password reset email.";
      }

      showNotification(message, "error");
    }
  };

  const login = async (e) => {
    e.preventDefault();
setLoading(true);
    try {

      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      await userCredential.user.reload();

      if (!userCredential.user.emailVerified) {

        await signOut(auth);
setLoading(false);
        showNotification(
          "Please verify your email before logging in.",
          "warning"
        );

        return;
      }

      await new Promise((resolve) => setTimeout(resolve, 1200));

navigate("/");

    } catch (err) {

  setLoading(false);

  let message = "Unable to log in.";

  switch (err.code) {

        case "auth/invalid-email":
          message = "Please enter a valid email address.";
          break;

        case "auth/missing-password":
          message = "Please enter your password.";
          break;

        case "auth/missing-email":
          message = "Please enter your email address.";
          break;

        case "auth/invalid-credential":
        case "auth/wrong-password":
        case "auth/user-not-found":
          message = "Incorrect email or password.";
          break;

        case "auth/too-many-requests":
          message = "Too many login attempts. Please try again later.";
          break;

        default:
          message = "Something went wrong. Please try again.";
      }

      showNotification(message, "error");
    }
  };

  return (
    <>
      <Navbar />

      <Toast
        show={showToast}
        message={toastMessage}
        type={toastType}
      />

      <section className="login-page">

        <div className="login-box">

          <h1>Welcome Back</h1>

          <p>Sign in to your Mikayl Trades account</p>
{loading && <LoadingSpinner />}
          <form onSubmit={login}>

            <label>Email</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Password</label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <div className="forgot-password">

              <button
                type="button"
                className="forgot-btn"
                onClick={resetPassword}
              >
                Forgot Password?
              </button>

            </div>

            <button type="submit">
              Login
            </button>

          </form>

          <div className="register-link">
            Don't have an account?
            <Link to="/register">
              {" "}Create one
            </Link>
          </div>

        </div>

      </section>
    </>
  );
}

export default Login;