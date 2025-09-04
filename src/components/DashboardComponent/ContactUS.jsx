import React, { useRef, useState } from "react";
import emailjs from "emailjs-com";

export default function ContactForm() {
  const form = useRef();
  const [statusMessage, setStatusMessage] = useState("");
  const [statusType, setStatusType] = useState(""); // 'success' or 'error'

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_vdsb1kf",
        "template_ixe8fmn",
        form.current,
        "fR8PRkGDrIYC4vckk"
      )
      .then(
        (result) => {
          console.log(result.text);
          setStatusType("success");
          setStatusMessage("✅ Message sent successfully!");
          form.current.reset();
        },
        (error) => {
          console.error(error.text);
          setStatusType("error");
          setStatusMessage("❌ Failed to send message. Please try again.");
        }
      );
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-7xl w-full grid lg:grid-cols-2 gap-10 bg-white shadow-xl rounded-lg p-8 lg:p-12">
        {/* Left Section */}
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-gray-900">Get in touch</h2>
          <p className="text-gray-600">
            Have questions or need assistance? We’re here to help. Reach out to
            us with your inquiries, feedback, or requests and our team will get
            back to you as soon as possible.
          </p>
          <div className="space-y-4 text-gray-700">
            <div>
              <p className="font-medium">📍 Address</p>
              <p>Avadi, Chennai</p>
            </div>
            <div>
              <p className="font-medium">📞 Phone</p>
              <p>7854213692</p>
            </div>
            <div>
              <p className="font-medium">📧 Email</p>
              <p>deepan@gmail.com</p>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <form ref={form} onSubmit={handleSubmit} className="space-y-6">
          {statusMessage && (
            <div
              className={`p-3 rounded-md text-sm font-medium ${
                statusType === "success"
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {statusMessage}
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                First Name
              </label>
              <input
                type="text"
                name="first_name"
                required
                className="mt-1 block w-full rounded-sm border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Last Name
              </label>
              <input
                type="text"
                name="last_name"
                required
                className="mt-1 block w-full rounded-sm border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              name="user_email"
              required
              className="mt-1 block w-full rounded-sm border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Phone Number
            </label>
            <input
              type="tel"
              name="user_phone"
              required
              className="mt-1 block w-full rounded-sm border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Message
            </label>
            <textarea
              rows={4}
              name="message"
              required
              className="mt-1 block w-full rounded-sm border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          <div>
            <button
              type="submit"
              className="w-full inline-flex justify-center rounded-sm bg-indigo-600 py-3 px-6 text-white font-semibold shadow hover:bg-indigo-700 transition duration-200"
            >
              Send message
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
