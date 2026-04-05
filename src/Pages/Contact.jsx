import React from 'react'
import { Link } from 'react-router-dom'

const Contact = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 py-16 px-4">

      {/* CONTAINER */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT SIDE - INFO */}
        <div className="space-y-6">
          <h1 className="text-4xl font-bold text-gray-800">
            Get in Touch
          </h1>

          <p className="text-gray-600">
            Have questions about our products, orders, or services? 
            Fill out the form and our team will get back to you as soon as possible.
          </p>

          <div className="space-y-4">
            <p className="text-gray-700"><strong>Email:</strong> support@store.com</p>
            <p className="text-gray-700"><strong>Phone:</strong> +92 300 1234567</p>
            <p className="text-gray-700"><strong>Location:</strong> Pakistan</p>
          </div>

          <Link 
            to="/FAQs"
            className="inline-block mt-4 text-blue-600 font-semibold hover:underline"
          >
            Visit FAQs →
          </Link>
        </div>

        {/* RIGHT SIDE - FORM */}
        <div className="bg-white/80 backdrop-blur-lg shadow-xl rounded-2xl p-8 transition hover:shadow-2xl">

          <h2 className="text-2xl font-semibold mb-6 text-gray-800">
            Send Message
          </h2>

          <form className="space-y-5">

            {/* NAME */}
            <div>
              <input 
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>

            {/* EMAIL */}
            <div>
              <input 
                type="email"
                placeholder="Your Email"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>

            {/* MESSAGE */}
            <div>
              <textarea 
                rows="4"
                placeholder="Your Message"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              ></textarea>
            </div>

            {/* BUTTON */}
            <button 
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-lg font-semibold hover:scale-105 hover:shadow-lg transition duration-300"
            >
              Send Message 
            </button>

          </form>

        </div>

      </div>

      {/* CTA SECTION */}
      <div className="mt-20 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-3">
          Need quick help?
        </h2>
        <p className="text-gray-600 mb-5">
          Check our FAQ section for instant answers to common questions.
        </p>

        <Link 
          to="/FAQs"
          className="bg-gray-800 text-white px-6 py-2 rounded-lg hover:bg-black transition"
        >
          Go to FAQs
        </Link>
      </div>

    </div>
  )
}

export default Contact