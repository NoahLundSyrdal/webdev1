import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <div className="header">
        <div className="logo">
          <h1 className="logo-title">Leftovers</h1>
        </div>
        <nav className="navigation">
          <Link className="link" to="/project1">
            Home
          </Link>
          <Link className="link" to="/project1/favorites">
            Favorites
          </Link>
          <Link className="link" to="/project1/about">
            About
          </Link>
        </nav>
      </div>
    </>
  );
};

export default Navbar;
