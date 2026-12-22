import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Login.css";

function Login() {

    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="login-container d-flex justify-content-center align-items-center">

            <div className="card login-card shadow-lg border-0">

                <div className="card-body p-4 p-md-5">

                    {/* Heading */}
                    <div className="text-center mb-4">
                        <h2 className="fw-bold">Welcome Back!</h2>
                        <p className="text-muted">
                            Login to continue shopping with us.
                        </p>
                    </div>

                    <form>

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
                                placeholder="Enter your password"
                            />
                        </div>

                        {/* Remember & Forgot Password */}
                        <div className="d-flex justify-content-between align-items-center mb-4">

                            <div className="form-check">
                                <input
                                    type="checkbox"
                                    className="form-check-input"
                                    id="remember"
                                />

                                <label className="form-check-label" htmlFor="remember">
                                    Remember me
                                </label>
                            </div>

                            <Link
                                to="/forgot-password"
                                className="text-primary text-decoration-none small"
                            >
                                Forgot Password?
                            </Link>

                        </div>

                        {/* Login Button */}
                        <button
                            type="submit"
                            className="btn btn-primary w-100 login-btn"
                        >
                            Login
                        </button>

                    </form>

                    {/* Signup Redirect */}
                    <div className="text-center mt-4">
                        <p className="text-muted mb-0">
                            Don't have an account?{" "}
                            <Link
                                to="/signup"
                                className="text-primary fw-bold text-decoration-none"
                            >
                                Sign Up
                            </Link>
                        </p>
                    </div>

                </div>
            </div>

        </div>
    );
}

export default Login;