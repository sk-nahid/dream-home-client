import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import Lottie from "lottie-react";
import slide1 from "../../assets/banner.json";
import slide2 from "../../assets/banner1.json";
import slide3 from "../../assets/banner2.json";
import { Link } from "react-router-dom";

const slides = [
  {
    title: "Welcome to Dream Home",
    desc: "A modern Building Management System for residents, owners & admins. Simplify apartment living with technology.",
    points: ["Instant rent & bill tracking", "Resident dashboard", "Maintenance alerts & notices"],
    btn1: "Explore Apartments",
    btn2: "Join Now",
    lottie: slide1,
  },
  {
    title: "Stay Informed & Connected",
    desc: "Receive instant announcements, view maintenance schedules, and stay in sync with your building's management.",
    points: ["Smart announcements", "Event updates", "Emergency alerts"],
    btn1: "View Notices",
    btn2: "Login Now",
    lottie: slide2,
  },
  {
    title: "Manage Everything Seamlessly",
    desc: "Admins and members can monitor payments, resident profiles, apartment listings, and more – all in one place.",
    points: ["Admin dashboard", "Secure payments", "Coupon & service tracking"],
    btn1: "Dashboard",
    btn2: "Get Started",
    lottie: slide3,
  },
];

const Banner = () => {
  return (
    <div className="min-h-[80vh] bg-base-100 px-4 md:px-10 ">
      <Swiper
        modules={[Pagination, Autoplay]}
        pagination={{ clickable: true }}
        autoplay={{ delay: 6000 }}
        loop={true}
        className="w-full max-w-7xl mx-auto"
      >
        {slides.map((slide, idx) => (
          <SwiperSlide key={idx}>
            <div className="hero min-h-[80vh]">
              <div className="hero-content flex-col-reverse md:flex-row justify-between gap-10">
                
                {/* Left */}
                <div className="text-center md:text-left max-w-xl">
                  <h1 className="text-4xl md:text-5xl font-bold text-primary">
                    {slide.title}
                  </h1>
                  <p className="py-4 text-base-content">{slide.desc}</p>
                  <ul className="list-disc pl-5 text-sm text-gray-500 space-y-1">
                    {slide.points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                  <div className="mt-6">
                    <Link to="/apartment">
                      <button className="btn btn-primary mr-4">{slide.btn1}</button>
                    </Link>
                    <Link to="/register">
                      <button className="btn btn-outline btn-accent">{slide.btn2}</button>
                    </Link>
                  </div>
                </div>

                {/* Right */}
                <div className="w-full md:w-1/2 max-w-md">
                  <Lottie animationData={slide.lottie} loop={true} />
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Banner;
