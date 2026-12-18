
import { useState, useEffect } from "react";
import { FaUser, FaHeart, FaShoppingCart } from "react-icons/fa";
import { FiChevronDown } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import "../ui/Header.css";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Collection", href: "/collection" },
  { label: "Catalog", href: "/catalog" },
  { label: "Sale", href: "/sale" },
  { label: "Blog", href: "/blog" },
  { label: "About Us", href: "/about" },
];

export default function Header() {
  const { cartCount } = useCart();

  const [active, setActive] = useState("Home");
  const [currency, setCurrency] = useState("USD");
  const [user, setUser] = useState(null);

  // CHECK LOGIN STATUS
  useEffect(() => {
    const updateUser = () => {
      try {
        const savedUser = localStorage.getItem("user");
        setUser(savedUser ? JSON.parse(savedUser) : null);
      } catch {
        setUser(null);
      }
    };

    updateUser();

    window.addEventListener("storage", updateUser);
    window.addEventListener("authChanged", updateUser);

    return () => {
      window.removeEventListener("storage", updateUser);
      window.removeEventListener("authChanged", updateUser);
    };
  }, []);

  return (
    <header className="site-header">

      <div className="header-topbar">
        <div className="container h-100 d-flex align-items-center justify-content-between">

          <span className="topbar-text">
            Order online or call us (1800) 000 8808
          </span>

          <div className="d-flex align-items-center gap-4">

            <a href="/account" className="topbar-link" aria-label="Account">
              <FaUser />
              {user && (
                <span className="ms-2">
                  {user.name}
                </span>
              )}
            </a>

            <a href="/wishlist" className="topbar-link">
              <FaHeart className="me-2" />
              Wishlist
            </a>

            <label className="topbar-link currency">
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                aria-label="Currency"
              >
                <option>USD</option>
                <option>INR</option>
                <option>EUR</option>
              </select>
              <FiChevronDown />
            </label>

          </div>
        </div>
      </div>

      <div className="header-main">
        <div className="container d-flex align-items-center justify-content-between gap-4">

          <a href="/" className="header-logo" aria-label="Home">
            <span className="logo-ring" />
          </a>

          <form
            className="header-search d-flex flex-grow-1"
            role="search"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="search"
              className="form-control search-input"
              placeholder="Search"
              aria-label="Search"
            />

            <button type="submit" className="btn search-btn">
              Search
            </button>
          </form>

          <a href="/cart" className="header-cart">
            <FaShoppingCart className="me-2" />
            <strong>My Cart:</strong>
            <span className="ms-2">{cartCount} item(s)</span>
          </a>

        </div>
      </div>

      <nav className="header-nav" aria-label="Main">
        <ul className="container nav-list">

          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className={`nav-item-link ${
                  active === link.label ? "active" : ""
                }`}
                onClick={() => setActive(link.label)}
              >
                {link.label}
              </a>
            </li>
          ))}

        </ul>
      </nav>

    </header>
  );
}
