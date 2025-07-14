import Lottie from "lottie-react";
import aboutAnim from "../../assets/about.json"; // or use a relevant image

const AboutUs = () => {
  return (
    <div className=" bg-base-200 py-16 px-4 md:px-10 lora-font">
      <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-12">
        
        {/* Left: Text */}
        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            About Dream Home Building
          </h2>
          <p className="text-base-content mb-4">
            Dream Home is a modern, high-rise residential building designed for urban living. With <strong>30 floors</strong> and <strong>6 blocks on each floor</strong>, the building accommodates a wide variety of families, individuals, and professionals seeking a secure and comfortable lifestyle.
          </p>
          <p className="text-base-content mb-4">
            Every floor is equipped with smart security systems, high-speed elevators, and easy access to maintenance services. Our residents enjoy not just space—but community, technology, and convenience.
          </p>
          <ul className="list-disc pl-5 text-gray-500 space-y-2 text-sm">
            <li>180 total apartments (30 floors × 6 blocks)</li>
            <li>Dedicated parking and bike stands</li>
            <li>Rooftop garden & children's play area</li>
            <li>24/7 CCTV, security, and digital entry system</li>
            <li>Admin panel for managing bills, requests & complaints</li>
          </ul>
        </div>

        {/* Right: Animation or Image */}
        <div className="md:w-1/2 w-full">
          <div className="w-full max-w-md mx-auto">
            <Lottie animationData={aboutAnim} loop={true} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
