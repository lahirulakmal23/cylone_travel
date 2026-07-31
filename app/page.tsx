import Navbar from "./componets/Navbar";
import Hero from "./section/Hero";
import  Destinations from "./section/destination";  
import GallerySection from "./section/gallery";
import About from "./pages/about-us/page";
import Footer from "./componets/Footer";
import Stats from "./section/stats";
import Banner from "./componets/Banner";
import ExploreSection from "./section/Exploresection";
import ExploreByExperience from "./componets/ExploreByExperience";
import Testimonials from "./componets/Testimornial";
import PromoBanners from "./componets/Promobanners";


export default function Home() {
  return (
    <main>
        <Navbar/>
        <Hero/>
        <Stats/>
        <Destinations/>
        <GallerySection/>
        <ExploreSection/>
        <About/> 
        <PromoBanners/> 
        <ExploreByExperience/>
        <Banner/>
        <Testimonials/>
       
        <Footer/>

    </main>
  );
}


    
 
