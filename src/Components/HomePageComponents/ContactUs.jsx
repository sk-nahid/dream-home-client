import { useState } from "react";

const ContactUs = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const [status, setStatus] = useState(""); // success or error message

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Simple validation
        if (!formData.name || !formData.email || !formData.message) {
            setStatus("Please fill all required fields.");
            return;
        }

        // Normally you’d send data to backend here
        console.log("Form submitted:", formData);
        setStatus("Message sent successfully!");
        setFormData({ name: "", email: "", subject: "", message: "" });
    };

    return (
        <div className="flex flex-col md:flex-row gap-10 py-8 max-w-7xl mx-auto items-center">
            {/* Left: Contact Form */}
            <div className="flex-1 bg-base-300 p-8 rounded-lg shadow-lg">
                <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
                <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                    <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={handleChange}
                        className="p-3 border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        className="p-3 border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    
                    <textarea
                        name="message"
                        rows="3"
                        placeholder="Your Message"
                        value={formData.message}
                        onChange={handleChange}
                        className="p-3 border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                    ></textarea>
                    <button
                        type="submit"
                        className="bg-primary text-white p-3 rounded hover:bg-primary-dark transition-colors"
                    >
                        Send Message
                    </button>
                    {status && <p className="text-sm text-green-600 mt-2">{status}</p>}
                </form>
            </div>

            {/* Right: Contact Details */}
            <div className="flex-1 bg-base-300 p-8 rounded-lg shadow-lg w-full ">
                <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
                <ul className="flex flex-col gap-4 text-accent-content">
                    <li>
                        <strong>Phone:</strong> +880 1732717-473332
                    </li>
                    <li>
                        <strong>Email:</strong> info@dreamhome.com
                    </li>
                    <li>
                        <strong>Working Hours:</strong> Mon-Fri, 9:00 AM – 6:00 PM
                    </li>
                    <li>
                        <strong>Social:</strong>{" "}
                        <a
                            href="#"
                            className="text-blue-500 hover:underline"
                            target="_blank"
                        >
                            LinkedIn
                        </a>{" "}
                        |{" "}
                        <a
                            href="#"
                            className="text-blue-500 hover:underline"
                            target="_blank"
                        >
                            Facebook
                        </a>{" "}
                        |{" "}
                        <a
                            href="#"
                            className="text-blue-500 hover:underline"
                            target="_blank"
                        >
                            Instagram
                        </a>
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default ContactUs;
