import "./LoadingSpinner.css";
import logo from "../assets/images/loadinglogo.png";

function LoadingSpinner() {
  return (
    <div className="loading-spinner">
      <div className="logo-shimmer">
        <img
  src={logo}
  alt="Loading"
  className="loading-logo"
/>
      </div>
    </div>
  );
}

export default LoadingSpinner;