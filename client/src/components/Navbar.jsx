import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import logo from "../assets/images/logo.png";

function Navbar() {
  const [offset, setOffset] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);

  const auth = getAuth();

  useEffect(() => {
    const handleScroll = () => {
      setOffset(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      unsubscribe();
    };
  }, [auth]);

  const logout = async () => {
    await signOut(auth);
    setMenuOpen(false);
  };

  return (
    <nav
      style={{
        transform: `translateY(-${Math.min(offset * 0.5, 90)}px)`,
        transition: "transform 0.08s linear",
      }}
    >
      {/* Logo */}
      <div className="logo">
        <Link
          to="/"
          className="logo-link"
          onClick={() => setMenuOpen(false)}
        >
          <img
            src={logo}
            alt="Mikayl Trades Logo"
            className="logo-image"
          />
        </Link>
      </div>

      {/* Navigation */}
      <ul className={menuOpen ? "nav-links active" : "nav-links"}>
        <li>
          <Link to="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>
        </li>

        <li>
          <Link to="/markets" onClick={() => setMenuOpen(false)}>
            Markets
          </Link>
        </li>

        <li>
          <Link to="/services" onClick={() => setMenuOpen(false)}>
            Services
          </Link>
        </li>
<li>
  <Link to="/ai-analysis" onClick={() => setMenuOpen(false)}>
    Analysis
  </Link>
</li>

<li>
  <Link to="/pricing" onClick={() => setMenuOpen(false)}>
    Pricing
  </Link>
</li>

<li>
  <Link to="/about" onClick={() => setMenuOpen(false)}>
    About
  </Link>
</li>

        <li>
          <Link to="/contact" onClick={() => setMenuOpen(false)}>
            Contact
          </Link>
        </li>

        {/* Mobile Login/Logout */}
        {user ? (
          <li className="mobile-login">
            <button
              onClick={logout}
              style={{
                background: "none",
                border: "none",
                color: "#facc15",
                fontSize: "20px",
                fontWeight: "700",
                cursor: "pointer",
              }}
            >
              Logout
            </button>
          </li>
        ) : (
          <li className="mobile-login">
            <Link to="/login" onClick={() => setMenuOpen(false)}>
              Login
            </Link>
          </li>
        )}
      </ul>

      {/* Right Side */}
      <div
        className="nav-right"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "15px",
          marginLeft: "auto",
        }}
      >
        {user ? (
          <>
            <span
              style={{
                color: "#facc15",
                fontWeight: "700",
                fontSize: "18px",
              }}
            >
              {user.displayName || user.email}
            </span>

            <button
              className="login-btn"
              onClick={logout}
            >
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" className="login-btn">
            <button>Login</button>
          </Link>
        )}

        {/* Hamburger ALWAYS LAST */}
        <div
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </div>
      </div>
    </nav>
  );
}

export default Navbar;