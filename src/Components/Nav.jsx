import "./Nav.css";
import { Link } from 'react-router-dom';

function Nav() {
    return (
        <>
            <nav className="navbar navbar-expand-lg bg-body-tertiary">

                <div className="container-fluid">

                    {/* Brand */}
                    <Link className="navbar-brand" to="/">
                        MyShopping
                    </Link>

                    {/* Toggle Button */}
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarSupportedContent"
                        aria-controls="navbarSupportedContent"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="navbarSupportedContent">

                        {/* Center Pages */}
                        <ul className="navbar-nav mx-auto mb-2 mb-lg-0">

                            <li className="nav-item">
                                <Link className="nav-link" to="/">
                                    Home
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/about">
                                    About
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/contact">
                                    Contact
                                </Link>
                            </li>

                        </ul>

                        {/* Right Side Items */}
                        <ul className="navbar-nav mb-2 mb-lg-0">

                            <li className="nav-item">
                                <Link className="nav-link" to="/login">
                                    Login
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link signup-link" to="/signup">
                                    Signup
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/cart">
                                    Cart
                                </Link>
                            </li>

                        </ul>

                    </div>
                </div>
            </nav>
        </>
    );
}

export default Nav;