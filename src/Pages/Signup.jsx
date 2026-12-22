import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Signup.css";

function Signup() {

    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="signup-container d-flex justify-content-center align-items-center">

            <div className="card signup-card shadow-lg border-0">

                <div className="card-body p-4 p-md-5">

                    {/* Heading */}
                    <div className="text-center mb-4">
                        <h2 className="fw-bold">Create Account</h2>
                        <p className="text-muted">
                            Join us and start shopping today!
                        </p>
                    </div>

                    {/* Signup Form */}
                    <form>

                        {/* Full Name */}
                        <div className="mb-3">
                            <label className="form-label fw-semibold">
                                Full Name
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                placeholder="Enter your full name"
                            />
                        </div>

                        {/* Email */}
                        <div className="mb-3">
                            <label className="form-label fw-semibold">
                                Email Address
                            </label>

                            <input
                                type="email"
                                className="form-control"
                                placeholder="Enter your email"
                            />
                        </div>

                        {/* Password */}
                        <div className="mb-3">
                            <label className="form-label fw-semibold">
                                Password
                            </label>

                            <input
                                type={showPassword ? "text" : "password"}
                                className="form-control"
                                placeholder="Create a password"
                            />
                        </div>

                        {/* Confirm Password */}
                        <div className="mb-3">
                            <label className="form-label fw-semibold">
                                Confirm Password
                            </label>

                            <input
                                type="password"
                                className="form-control"
                                placeholder="Confirm your password"
                            />
                        </div>

                        {/* Terms */}
                        <div className="form-check mb-4">
                            <input
                                className="form-check-input"
                                type="checkbox"
                                id="terms"
                            />

                            <label className="form-check-label" htmlFor="terms">
                                I agree to the Terms & Conditions
                            </label>
                        </div>

                        {/* Signup Button */}
                        <button
                            type="submit"
                            className="btn btn-primary w-100 signup-btn"
                        >
                            Create Account
                        </button>

                    </form>

                    {/* Login Redirect */}
                    <div className="text-center mt-4">
                        <p className="mb-0 text-muted">
                            Already have an account?{" "}
                            <Link
                                to="/login"
                                className="text-primary fw-bold text-decoration-none"
                            >
                                Login
                            </Link>
                        </p>
                    </div>

                </div>
            </div>

        </div>
    );
}

export default Signup;