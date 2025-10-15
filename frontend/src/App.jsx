import React from "react";
import { Routes, Route } from "react-router-dom";

// import Navbar from "./components/Navbar";

import Footer from "./components/pages/footer";

import AboutUs from "./components/pages/AboutUs";
import Features from "./components/pages/Features";
import StatsSection from "./components/pages/StatsSection";
import BlogPosts from "./components/pages/BlogPosts";
import CropGuide from "./components/pages/CropGuide";
import CropDetailPage from "./components/pages/CropDetailPage";
import Detail from "./components/pages/Detail";
import JoinUs from "./components/pages/JoinUs";
import NatureOfBusiness from "./expert/NatureOfBusiness";
import RentalServicesCategory from "./expert/entalServicesCategory";
import Exportregistration from "./expert/Exportregistration";
import Professiondetails from "./expert/Professiondetails";
import Businesskyc from "./expert/Businesskyc";
// import CropDetailPage from "./components/pages/CropDetailPage";
// import Blog from "./components/pages/Blog";
import HeroSection from "./components/pages/HeroSection";

import Navbar from "./components/Navbar";
import ContactUs from "./components/pages/ContactUs";
import BlogdetailPage from "./components/pages/BlogdetailPage";
import Privacypolicy from "./components/pages/Privacypolicy";
import TermsOfUse from "./components/pages/TermsOfUse";
import RefundPolicy from "./components/pages/RefundPolicy";
import Disclaimer from "./components/pages/Disclaimer";



const App = () => {
  return (
    <>
      <Navbar />
      {/* <StatsSection /> */}
      <div className="">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <HeroSection />
                <StatsSection />
                <BlogPosts />
                
              </>
            }
          />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/features" element={<Features />} />
         
          <Route path="/NatureOfBusiness" element={<NatureOfBusiness />} />
          <Route path="/RentalServicesCategory" element={<RentalServicesCategory />} />
          <Route path="/Exportregistration" element={<Exportregistration />} />
          <Route path="/Professiondetails" element={<Professiondetails />} />
          <Route path="/Businesskyc" element={<Businesskyc />} />
          

          <Route path="/joinUs" element={<JoinUs />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/cropGuide" element={<CropGuide />} />
          <Route path="/CropDetailPage/:id" element={<CropDetailPage />} />
          <Route path="/Detail/:id" element={<Detail />} />
          <Route path="/BlogPosts/" element={<BlogPosts />} />
          <Route path="/BlogdetailPage/:id" element={<BlogdetailPage />} />
          <Route path="/Privacypolicy" element={<Privacypolicy />} />
          <Route path="/TermsOfUse" element={<TermsOfUse />} />
          <Route path="/RefundPolicy" element={<RefundPolicy />} />
          <Route path="/Disclaimer" element={<Disclaimer />} />
        </Routes>
      </div>
     <div className="relative top-15">
       <Footer />
     </div>
    </>
  );
};

export default App;
