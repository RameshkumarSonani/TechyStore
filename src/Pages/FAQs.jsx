import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../Components/Footer.jsx'

const faqsData = [
  {
    question: "How long does delivery take?",
    answer: "Delivery usually takes 3-5 business days depending on your location. Remote areas may take slightly longer."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept Cash on Delivery, Credit/Debit Cards, and Online Bank Transfers."
  },
  {
    question: "Can I return or exchange a product?",
    answer: "Yes, you can return or exchange products within 7 days if they are unused and in original packaging."
  },
  {
    question: "How can I track my order?",
    answer: "Once your order is shipped, you will receive a tracking link via email or SMS."
  },
  {
    question: "Do you offer warranty on products?",
    answer: "Yes, most of our products come with a brand warranty. Details are mentioned on the product page."
  },
  {
    question: "What if I receive a damaged product?",
    answer: "If you receive a damaged item, contact our support team immediately for replacement or refund."
  },
  {
    question: "Do you ship internationally?",
    answer: "Currently, we only deliver within the country. International shipping will be available soon."
  },
  {
    question: "How can I contact customer support?",
    answer: "You can contact us via email, phone, or our contact page for any assistance."
  }
]

const FAQs = () => {
  const [openIndex, setOpenIndex] = useState(null)

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* HERO */}
      <div className="bg-gradient-to-br from-gray-100 to-gray-200 text-blue-800 py-16 text-center px-6">
        <h1 className="text-4xl font-bold mb-3">Frequently Asked Questions</h1>
        <p className="max-w-2xl mx-auto font-semibold">
          Find answers to common questions about our products, delivery, payments, and more.
        </p>
      </div>

      {/* FAQ SECTION */}
      <div className="max-w-4xl mx-auto px-6 py-12">

        {faqsData.map((faq, index) => (
          <div 
            key={index} 
            className="mb-4 bg-white shadow-md rounded-xl overflow-hidden"
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full text-left px-6 py-4 font-semibold flex justify-between items-center"
            >
              {faq.question}
              <span className="text-xl">
                {openIndex === index ? "-" : "+"}
              </span>
            </button>

            {openIndex === index && (
              <div className="px-6 pb-4 text-gray-600">
                {faq.answer}
              </div>
            )}
          </div>
        ))}

      </div>

      {/* CTA */}
      <div className="bg-slate-500 text-white text-center py-12 px-6">
        <h2 className="text-2xl font-bold mb-3">Still have questions?</h2>
        <p className="mb-5">Our support team is here to help you anytime.</p>

        <Link 
          to="/contact"
          className="bg-white text-indigo-700 px-6 py-2 rounded-lg font-semibold hover:bg-gray-200 transition mr-3"
        >
          Contact Us
        </Link>

        <Link 
          to="/"
          className="border border-white px-6 py-2 rounded-lg hover:bg-white hover:text-indigo-700 transition"
        >
          Shop Now
        </Link>
      </div>
      <Footer/>
    </div>
  )
}

export default FAQs