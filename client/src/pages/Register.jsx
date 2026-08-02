import "./Register.css";
import Navbar from "../components/Navbar";
import Toast from "../components/Toast";
import LoadingSpinner from "../components/LoadingSpinner";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import {
  createUserWithEmailAndPassword,
  updateProfile,
  sendEmailVerification,
  signOut,
} from "firebase/auth";

import { auth, db } from "../firebase";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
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
    }, 3000);
  };

  const register = async (e) => {
    e.preventDefault();

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      await updateProfile(userCredential.user, {
  displayName: name,
});

// Save user to Firestore
await setDoc(doc(db, "users", userCredential.user.uid), {
  name: name,
  email: email,
  plan: "free",
  role: "user",
  analysesToday: 0,
  analysisLimit: 3,
  createdAt: serverTimestamp(),
});

await sendEmailVerification(userCredential.user);

      // Log the user out until they verify their email
      await signOut(auth);

      showNotification(
        "Verification email sent! Please check your inbox and verify your email before logging in.",
        "success"
      );

      await new Promise((resolve) => setTimeout(resolve, 1500));

navigate("/login");

    } catch (error) {

  console.error(error);

  let message = "Unable to create your account.";

  switch (error.code) {

        case "auth/weak-password":
          message = "Password must be at least 6 characters.";
          break;

        case "auth/email-already-in-use":
          message = "An account with this email already exists.";
          break;

        case "auth/invalid-email":
          message = "Please enter a valid email address.";
          break;

        case "auth/missing-password":
          message = "Please enter a password.";
          break;

        case "auth/missing-email":
          message = "Please enter your email address.";
          break;

        default:
          message = "Unable to create your account. Please try again.";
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

      <section className="register-page">
        <div className="register-box">

          <h1>Create Account</h1>

          <p>Join Mikayl Trades today.</p>

          <form onSubmit={register}>

            <label>Full Name</label>

            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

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

            <button type="submit">
              Create Account
            </button>

          </form>

          <div className="login-link">
            Already have an account?
            <Link to="/login"> Login</Link>
          </div>

        </div>
      </section>
    </>
  );
}

export default Register;