import { useState } from "react";
import { FaEnvelopeOpenText } from "react-icons/fa";
import { toast } from "react-toastify";

export default function SubscribeSection() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) {
      alert("Please enter a valid email address.");
      return;
    }

    console.log("Subscribed Email:", email);
    toast.success("🎉 Thank you for subscribing!");
    setEmail("");
  };

  return (
    <section className="relative py-16 px-6 bg-gradient-to-r from-primary/50 to-secondary/50 text-white  overflow-hidden ">
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/20 "></div>

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <FaEnvelopeOpenText className="mx-auto text-5xl mb-4 animate-bounce" />
        <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
          Subscribe to Our Newsletter
        </h2>
        <p className="text-lg mb-8 text-gray-200">
          Get exclusive offers, latest updates, and important news directly in your inbox.
        </p>

        <form
          onSubmit={handleSubscribe}
          className="flex flex-col sm:flex-row items-center gap-3 justify-center"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="input bg-accent-content input-bordered w-full sm:w-2/3 rounded-full px-5 py-3 text-primary-content focus:outline-none focus:ring-4 focus:ring-secondary"
            required
          />
          <button
            type="submit"
            className="btn bg-white text-secondary hover:bg-gray-200 rounded-full px-8 py-3 text-lg font-semibold transition-all duration-300 shadow-md hover:scale-105"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
