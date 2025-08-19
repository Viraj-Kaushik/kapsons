import React from 'react'
import { useState } from 'react'

import { MapPin, Mail, Phone, Facebook, Linkedin, Twitter, ChevronDown } from "lucide-react"

function Contact() {

    const [formData, setFormData] = useState({
    requirement: "",
    phone: "",
    name: "",
  })
  const [showAdditionalDetails, setShowAdditionalDetails] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    // Add your form submission logic here
  }

  return (
    
    <div className="flex min-h-screen bg-white">
      {/* Left Section - Contact Information */}
      <div className="w-1/2 bg-slate-700 text-white p-8 lg:p-12 flex flex-col justify-center">
        <div className="max-w-md">
          {/* Header */}
          <h1 className="text-3xl lg:text-4xl font-bold mb-8 text-white">Contact Us</h1>

          {/* Contact Details */}
          <div className="space-y-6">
            {/* Address Section */}
            <div className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
              <div className="space-y-1">
                <p className="font-semibold text-white text-lg">Deepak Kumar (Accounts Manager)</p>
                <p className="font-semibold text-blue-300 text-base">Kapson Tekno Engineers</p>
                <p className="text-sm text-gray-300 leading-relaxed">
                  Khasra No - 70/59, Gali No - 18, Village Mangol Pur Kalan
                </p>
                <p className="text-sm text-gray-300">New Delhi - 110085, Delhi, India</p>
                <button className="text-blue-400 hover:text-blue-300 text-sm mt-2 flex items-center transition-colors duration-200 font-medium">
                  Get Directions →
                </button>
              </div>
            </div>

            {/* Email Section */}
            <div className="flex items-center space-x-3">
              <Mail className="w-5 h-5 text-blue-400" />
              <button className="text-blue-400 hover:text-blue-300 cursor-pointer transition-colors duration-200 font-medium">
                Send Email
              </button>
            </div>

            {/* Phone Section */}
            <div className="flex items-center space-x-3">
              <Phone className="w-5 h-5 text-blue-400" />
              <span className="font-semibold text-white text-lg">9313980625 </span>
              <Phone className="w-5 h-5 text-blue-400" />
              <span className="font-semibold text-white text-lg">9599949817 </span>
            </div>
          </div>

          {/* Social Share */}
          <div className="mt-10">
            <p className="text-sm text-gray-300 mb-4 font-medium">Share:</p>
            <div className="flex space-x-3">
              <button className="w-10 h-10 rounded-full border border-gray-500 flex items-center justify-center hover:bg-gray-600 hover:border-gray-400 transition-all duration-200">
                <Facebook className="w-4 h-4 text-white" />
              </button>
              <button className="w-10 h-10 rounded-full border border-gray-500 flex items-center justify-center hover:bg-gray-600 hover:border-gray-400 transition-all duration-200">
                <Linkedin className="w-4 h-4 text-white" />
              </button>
              <button className="w-10 h-10 rounded-full border border-gray-500 flex items-center justify-center hover:bg-gray-600 hover:border-gray-400 transition-all duration-200">
                <Twitter className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Section - Contact Form */}
      <div className="w-1/2 p-8 lg:p-12 flex flex-col justify-center bg-gray-50">
        <div className="max-w-md mx-auto w-full bg-white rounded-2xl shadow-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Requirement Textarea */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Describe Your Requirement</label>
              <textarea
                name="requirement"
                value={formData.requirement}
                onChange={handleInputChange}
                placeholder="I would like to..."
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none text-gray-900 placeholder-gray-500 transition-all duration-200"
              />
            </div>

            {/* Phone Number Input */}
            <div>
              <div className="flex rounded-lg overflow-hidden border border-gray-300 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 transition-all duration-200">
                <div className="flex items-center px-4 py-3 bg-gray-100 border-r border-gray-300">
                  <span className="text-sm font-medium text-gray-700">🇮🇳 +91</span>
                </div>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Enter Your Number"
                  className="flex-1 px-4 py-3 outline-none text-gray-900 placeholder-gray-500"
                />
              </div>
            </div>

            {/* Name Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter your name"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900 placeholder-gray-500 transition-all duration-200"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Submit
            </button>
          </form>

          {/* Additional Details Section */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={() => setShowAdditionalDetails(!showAdditionalDetails)}
              className="flex items-center space-x-3 text-gray-700 hover:text-gray-900 transition-colors duration-200 w-full"
            >
              <div className="w-6 h-6 rounded-full bg-gray-800 text-white flex items-center justify-center text-sm font-bold">
                +
              </div>
              <span className="font-medium">View Additional Details</span>
              <ChevronDown
                className={`w-4 h-4 ml-auto transition-transform duration-200 ${
                  showAdditionalDetails ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Expandable Content */}
            <div
              className={`overflow-hidden transition-all duration-300 ${
                showAdditionalDetails ? "max-h-40 opacity-100 mt-4" : "max-h-0 opacity-0"
              }`}
            >
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <h4 className="font-semibold text-gray-800 mb-2">Additional Information</h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  We specialize in engineering solutions and provide comprehensive technical support. Our team is
                  available for consultations and project discussions.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">Engineering</span>
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">Technical Support</span>
                  <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full">Consultation</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
  )
}

export default Contact