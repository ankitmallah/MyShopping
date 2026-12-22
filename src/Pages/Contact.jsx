import React from "react";
import "./Contact.css";

function Contact() {

    return (
        <div className="contact-container py-5">

            <div className="container">

                {/* Heading */}
                <div className="text-center mb-5">
                    <h2 className="fw-bold">Contact Us</h2>
                    <p className="text-muted">
                        Have questions? We'd love to hear from you.
                    </p>
                </div>

                <div className="row g-4">

                    {/* Contact Information */}
                    <div className="col-lg-5">

                        <div className="contact-info p-4 h-100">

                            <h3 className="fw-bold mb-4">
                                Get In Touch
                            </h3>

                            <p className="text-muted mb-4">
                                Feel free to contact us for any queries,
                                suggestions or support. We are always
                                happy to help you.
                            </p>

                            <div className="mb-4">
                                <h6 className="fw-bold">📍 Our Address</h6>
                                <p className="text-muted">
                                    Patna, Bihar, India
                                </p>
                            </div>

                            <div className="mb-4">
                                <h6 className="fw-bold">📧 Email Address</h6>
                                <p className="text-muted">
                                    support@example.com
                                </p>
                            </div>

                            <div className="mb-4">
                                <h6 className="fw-bold">📞 Phone Number</h6>
                                <p className="text-muted">
                                    +91 9876543210
                                </p>
                            </div>

                            <div>
                                <h6 className="fw-bold">⏰ Working Hours</h6>
                                <p className="text-muted">
                                    Monday - Saturday: 9 AM - 6 PM
                                </p>
                            </div>

                        </div>

                    </div>


                    {/* Contact Form */}
                    <div className="col-lg-7">

                        <div className="contact-form p-4 p-md-5">

                            <h3 className="fw-bold mb-4">
                                Send Us a Message
                            </h3>

                            <form>

                                {/* Name */}
                                <div className="mb-3">
                                    <label className="form-label fw-semibold">
                                        Full Name
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Enter your name"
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

                                {/* Subject */}
                                <div className="mb-3">
                                    <label className="form-label fw-semibold">
                                        Subject
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Enter message subject"
                                    />
                                </div>

                                {/* Message */}
                                <div className="mb-4">
                                    <label className="form-label fw-semibold">
                                        Message
                                    </label>

                                    <textarea
                                        className="form-control"
                                        rows="5"
                                        placeholder="Write your message..."
                                    ></textarea>
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    className="btn btn-primary w-100 contact-btn"
                                >
                                    Send Message
                                </button>

                            </form>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Contact;