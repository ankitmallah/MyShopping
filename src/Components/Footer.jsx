import "./Footer.css";
import { Link } from "react-router-dom";

function Footer() {
    return (
        <>
            <footer className="bg-dark text-light pt-5 pb-3">

                <div className="container">

                    <div className="row">

                        {/* Brand Section */}
                        <div className="col-md-4 mb-4">
                            <h3 className="fw-bold text-warning">MyShopping</h3>
                            <p className="text-secondary">
                                Your one-stop destination for quality products
                                at the best prices. Shop smart, shop better!
                            </p>
                        </div>

                        {/* Quick Links */}
                        <div className="col-md-2 col-6 mb-4">
                            <h5 className="fw-bold mb-3">Quick Links</h5>
                            <ul className="list-unstyled">
                                <li className="mb-2">
                                    <Link to="/signup" className="text-secondary text-decoration-none">SignUp</Link>
                                </li>
                                <li className="mb-2">
                                    <Link to="/login" className="text-secondary text-decoration-none">Login</Link>
                                </li>
                                <li className="mb-2">
                                    <Link to="/about" className="text-secondary text-decoration-none">About Us</Link>
                                </li>

                                <li className="mb-2">
                                    <Link to="/contact" className="text-secondary text-decoration-none">Contact</Link>
                                </li>
                            </ul>
                        </div>

                        {/* Customer Support */}
                        <div className="col-md-3 col-6 mb-4">
                            <h5 className="fw-bold mb-3">Customer Support</h5>
                            <ul className="list-unstyled">
                                <li className="mb-2">Help Center</li>
                                <li className="mb-2">Shipping Policy</li>
                                <li className="mb-2">Return & Refund</li>
                                <li className="mb-2">Privacy Policy</li>
                            </ul>
                        </div>

                        {/* Contact Section */}
                        <div className="col-md-3 mb-4">
                            <h5 className="fw-bold mb-3">Contact Us</h5>
                            <p className="text-secondary mb-2">
                                Email: support@myshopping.com
                            </p>
                            <p className="text-secondary mb-2">
                                Phone: +91 9876543210
                            </p>
                            <p className="text-secondary">
                                India
                            </p>
                        </div>

                    </div>

                    <hr className="border-secondary" />

                    {/* Copyright */}
                    <div className="text-center pt-2">
                        <p className="text-secondary mb-0">
                            © {new Date().getFullYear()} MyShopping.
                            All Rights Reserved.
                        </p>
                    </div>

                </div>

            </footer>
        </>
    );
}

export default Footer;