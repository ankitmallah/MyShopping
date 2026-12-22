
import "./AboutUs.css";

function AboutUs() {
    return (
        <>
            <div className="about-main">

                {/* Heading Section */}
                <div className="about-header">
                    <h2>About Us</h2>

                    <p>
                        Discover a better way to shop with
                        <strong> Quality Products, Great Deals</strong> and
                        <strong> Customer Satisfaction.</strong>
                    </p>
                </div>


                {/* Main Content Section */}
                <div className="about-center">

                    {/* Image Box */}
                    <div className="about-image">
                        <img
                            src="/assets/img/shopping1.jpg"
                            alt="Shopping Experience"
                        />
                    </div>


                    {/* Description Box */}
                    <div className="about-content">

                        <h3>MyShopping</h3>

                        <hr />

                        <p>
                            Welcome to <strong>MyShopping</strong>, your
                            one-stop destination for a convenient and
                            enjoyable online shopping experience.
                            We believe shopping should be simple,
                            affordable and accessible to everyone.
                        </p>

                        <p>
                            Our mission is to provide a smooth shopping
                            experience with quality products, easy
                            navigation, secure shopping and reliable
                            customer support.
                        </p>

                        <p>
                            At MyShopping, <strong>your satisfaction
                                is our priority.</strong> We continuously
                            work to make your shopping journey better.
                        </p>

                    </div>

                </div>

            </div>
        </>
    );
}

export default AboutUs;