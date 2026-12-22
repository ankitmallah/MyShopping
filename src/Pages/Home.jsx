import Nav from "../Components/Nav"
import Slider from "../Components/Slider"
import AboutUs from "./AboutUs"
import LatestProducts from "./LatestProducts"

function Home() {
    return (
        <>
            <Slider />
            <AboutUs />
            <LatestProducts/>
        </>
    )
}
export default Home;