import React from 'react'
import { Link } from 'react-router-dom'
import Footer from '../Components/Footer.jsx'

const About = () => {
  return (
    <div className="bg-gray-50">

      {/* HERO SECTION */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-16 px-6 text-center">
        <h1 className="text-4xl font-bold mb-4">About Our Store</h1>
        <p className="max-w-2xl mx-auto text-lg">
          We bring you the best quality tech products at unbeatable prices.
          Your satisfaction is our top priority.
        </p>
      </div>

      {/* ABOUT CONTENT */}
      <div className="max-w-6xl mx-auto px-6 py-12">

        <div className="grid md:grid-cols-2 gap-10 items-center">

          <img
            src="https://images.unsplash.com/photo-1607083206968-13611e3d76db"
            alt="about"
            className="rounded-xl shadow-lg"
          />

          <div>
            <h2 className="text-3xl font-semibold mb-4">Who We Are</h2>
            <p className="text-gray-600 mb-4">
              We are a passionate team dedicated to delivering high-quality electronics,
              including laptops, graphic cards, monitors, and accessories.
              Since our launch, we have helped thousands of customers find the perfect tech solutions.
            </p>

            <p className="text-gray-600 mb-4">
              Our mission is simple — provide premium products with fast delivery and excellent support.
              We believe in building long-term relationships with our customers.
            </p>

            <Link
              to="/"
              className="inline-block mt-3 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Explore Products
            </Link>
          </div>

        </div>

      </div>

      {/* FEATURES SECTION */}
      <div className="bg-white py-12">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8 text-center">

          <div className="p-6 shadow-md rounded-xl">
            <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
            <p className="text-gray-600">
              Get your products delivered quickly and safely to your doorstep.
            </p>
          </div>

          <div className="p-6 shadow-md rounded-xl">
            <h3 className="text-xl font-semibold mb-2">Best Quality</h3>
            <p className="text-gray-600">
              We ensure top-notch quality products from trusted brands.
            </p>
          </div>

          <div className="p-6 shadow-md rounded-xl">
            <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
            <p className="text-gray-600">
              Our support team is always ready to help you anytime.
            </p>
          </div>

        </div>
      </div>

      {/* STATS SECTION */}
      <div className="bg-gray-100 py-12">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-6 text-center">

          <div>
            <h2 className="text-3xl font-bold text-blue-600">10K+</h2>
            <p className="text-gray-600">Happy Customers</p>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-blue-600">500+</h2>
            <p className="text-gray-600">Products</p>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-blue-600">5+</h2>
            <p className="text-gray-600">Years Experience</p>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-blue-600">24/7</h2>
            <p className="text-gray-600">Support</p>
          </div>

        </div>
      </div>

      {/* CTA SECTION */}
      <div className="bg-indigo-700 text-white py-12 text-center px-6">
        <h2 className="text-3xl font-bold mb-4">Start Shopping Today</h2>
        <p className="mb-6">
          Discover amazing deals and upgrade your tech experience now.
        </p>

        <Link
          to="/"
          className="bg-white text-indigo-700 px-6 py-2 rounded-lg font-semibold hover:bg-gray-200 transition"
        >
          Shop Now
        </Link>
      </div>

      {/* FOOTER MINI */}
      <Footer />

    </div>
  )
}

export default About