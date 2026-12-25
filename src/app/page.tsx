
import Navbar from "@/components/common/navbar";
import Footer from "@/components/common/Footer";
import Hero from "@/components/sections/Hero/hero";
import About from "@/components/sections/About/About";
import ContactMap from "@/components/sections/Contact/ContactMap";
import Facilities from "@/components/sections/Facilities/Facilities";
import Gallery from "@/components/sections/Gallary/Gallery";
import Services from "@/components/sections/Services/Services";
import Testimonials from "@/components/sections/Testimonials/Testimonials";
import Trainers from "@/components/sections/Trainers/Trainers";
import Membership from "@/components/sections/Membership/Membership";
import Blog from "@/components/sections/Blog/Blog";
import Contact from "@/components/sections/Contact/Contact";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Facilities />
      <About />
      <Services />
      <Membership />
      <Gallery />
      <Trainers />
      <Blog />
      <Testimonials />
      <Contact />
      <ContactMap />
      <Footer />
    </main>
  );
}
