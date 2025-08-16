import { motion } from "framer-motion";

const steps = [
  { id: 1, title: "Sign Up", desc: "Create your account to get started." },
  { id: 2, title: "Go to Apartment Page", desc: "Browse available apartments." },
  { id: 3, title: "Choose Apartment", desc: "Select an apartment and wait for agreement approval." },
  { id: 4, title: "Make Payment", desc: "Go to dashboard and complete your payment." },
];

export default function BookingSteps() {
  return (
    <section className="py-16 bg-base-200">
      <h2 className="text-3xl font-bold text-center text-primary mb-12">How to Book an Apartment</h2>
      <div className="relative max-w-4xl mx-auto">
        {/* Vertical bar */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 h-full w-1 bg-gray-300"></div>

        {steps.map((step, index) => (
          <motion.div
            key={step.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{  delay: index * 0.2 }}
            viewport={{ once: false }}
            className={`mb-12 flex items-center w-full ${
              step.id % 2 === 0 ? "justify-start" : "justify-end"
            }`}
          >
            {/* Step content */}
            <div className="w-1/2 px-6  ">
              <div className="bg-secondary p-2  md:p-6 rounded-2xl shadow-md hover:scale-105 transition duration-200">
                <h3 className="text-lg md:text-xl text-accent font-semibold">{step.title}</h3>
                <p className="text-accent-content">{step.desc}</p>
              </div>
            </div>

            {/* Circle number */}
            <div className="absolute left-1/2 transform -translate-x-1/2 bg-blue-600 text-white w-10 h-10 flex items-center justify-center rounded-full font-bold shadow-md">
              {step.id}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
