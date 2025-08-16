import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { motion } from "motion/react"
import "swiper/css";
import "swiper/css/pagination";

const reviews = [
    {
        name: "John Doe",
        message: "Dream Home made my renovation effortless and amazing!",
        rating: 5,
        image: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
        name: "Jane Smith",
        message: "Professional team and beautiful designs. Highly recommend!",
        rating: 4,
        image: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
        name: "Ali Hasan",
        message: "Excellent service from start to finish!",
        rating: 5,
        image: "https://randomuser.me/api/portraits/men/56.jpg",
    },
    {
        name: "Emily Johnson",
        message: "They turned my dream home into a reality. Fantastic job!",
        rating: 5,
        image: "https://randomuser.me/api/portraits/women/68.jpg",
    },
    {
        name: "Michael Lee",
        message: "Affordable prices with top-quality work. Very happy!",
        rating: 4,
        image: "https://randomuser.me/api/portraits/men/75.jpg",
    },
    {
        name: "Sophia Rahman",
        message: "Their interior design team is just outstanding. Love my home now!",
        rating: 5,
        image: "https://randomuser.me/api/portraits/women/21.jpg",
    },
];

const ReviewCarousel = () => {
    return (
        <div className="py-16 bg-base-100 ">
            <h2 className="text-3xl font-bold text-center text-primary mb-10">
                What Our Clients Say
            </h2>
            <div className="max-w-6xl mx-auto px-6">
                <Swiper
                    modules={[Autoplay, Pagination]}
                    spaceBetween={20}
                    slidesPerView={1}
                    autoplay={{ delay: 3000, disableOnInteraction: false }}
                    pagination={{ clickable: true }}
                    breakpoints={{
                        640: { slidesPerView: 1 },
                        768: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                    }}
                >
                    {reviews.map((review, idx) => (
                        <SwiperSlide key={idx}>
                            <motion.div
                                
                                className="bg-secondary/70 p-6 rounded-lg shadow-md flex flex-col items-center text-center h-full"
                            >
                                <img
                                    src={review.image}
                                    alt={review.name}
                                    className="w-20 h-20 rounded-full mb-4 object-cover"
                                />
                                <h3 className="font-semibold text-secondary-content text-lg">{review.name}</h3>
                                <div className="flex items-center mt-2 mb-4">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <span
                                            key={i}
                                            className={`text-accent ${i < review.rating ? "" : "text-gray-300"
                                                }`}
                                        >
                                            ★
                                        </span>
                                    ))}
                                </div>
                                <p className="text-primary-content">{review.message}</p>
                            </motion.div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    );
};

export default ReviewCarousel;
