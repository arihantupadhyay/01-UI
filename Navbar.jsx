import "./Navbar.css";
const Navbar = () => {
  return (
    <nav className="navbar">
        <div className="logo">W</div>
        <ul className="navlinks">
        <li><a href="#">Home</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Contact</a></li>
      </ul>

      <button className="btn">Book A Service</button>
    </nav>
  );
};
export default Navbar;