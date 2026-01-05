import React from "react";

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-black dark:text-white p-6">
      <h1 className="text-3xl font-bold mb-6">Contact Us</h1>
      <form className="max-w-xl space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full px-4 py-2 rounded bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-black dark:text-white"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full px-4 py-2 rounded bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-black dark:text-white"
        />
        <textarea
          placeholder="Your Message"
          className="w-full px-4 py-2 rounded bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-black dark:text-white"
        />
        <button className="py-2 px-6 bg-blue-500 hover:bg-blue-600 rounded text-white">
          Send
        </button>
      </form>
    </div>
  );
};

export default ContactPage;
