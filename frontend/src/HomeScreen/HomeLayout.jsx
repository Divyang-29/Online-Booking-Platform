import AboutHero from "../About/AboutHero";
import Articles from "./Articles";
import CharterCTA from "./CharterCTA";
import Destination from "./Destination";
import FlightDeals from "./FlightDeals";
import HeroSection from "./HeroSection";
import Newsletter from "./Newsletter";
import PackageHoliday from "./PackageHoliday";
import StepsSection from "./StepsSection";
import Testimonials from "./Testimonials";

export default function HomeLayout(){
    return(
        <>
        <HeroSection/>
        <AboutHero/>
        <Destination/>
        <StepsSection/>
        <FlightDeals/>
        <CharterCTA/>
        <PackageHoliday/>
        <Newsletter/>
        <Testimonials/>
        <Articles/>
        </>
    )
}