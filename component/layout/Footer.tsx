"use client";

import Link from "next/link";
import { useState } from "react";

const Footer = () => {
  const [feedback, setFeedback] = useState({
    name: "",
    profession: "",
    specialty: "",
    organization: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Feedback submitted:", feedback);
    // Here you would typically send the feedback to your API
    alert("Thank you for your feedback!");
    setFeedback({
      name: "",
      profession: "",
      specialty: "",
      organization: "",
      message: "",
    });
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFeedback({
      ...feedback,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <footer className="bg-gray-900 text-white">
      {/* Feedback Section */}
      <div className="bg-blue-600 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Thanks for using MedEx!</h2>
            <p className="text-xl">
              How would you rate your experience so far?
            </p>
          </div>

          <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium mb-2"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={feedback.name}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 bg-white"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="profession"
                  className="block text-sm font-medium mb-2"
                >
                  Your Profession
                </label>
                <select
                  id="profession"
                  name="profession"
                  value={feedback.profession}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 bg-white"
                >
                  <option value="">Select your profession</option>
                  <option value="doctor">Doctor</option>
                  <option value="intern-doctor">Intern Doctor</option>
                  <option value="medical-student">Medical Student</option>
                  <option value="gp">GP/RMP/PC</option>
                  <option value="nurse">Nurse/Medical Technologist</option>
                  <option value="pharmacist">Pharmacist</option>
                  <option value="medical-rep">Medical Representative</option>
                  <option value="chemist">Chemist</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="specialty"
                  className="block text-sm font-medium mb-2"
                >
                  Specialty
                </label>
                <select
                  id="specialty"
                  name="specialty"
                  value={feedback.specialty}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 bg-white"
                >
                  <option value="">Select Specialty</option>
                  <option value="cardiologist">Cardiologist</option>
                  <option value="chest-specialist">Chest Specialist</option>
                  <option value="dermatologist">Dermatologist</option>
                  <option value="dentist">Dentist</option>
                  <option value="endocrinologist">Endocrinologist</option>
                  <option value="ent">ENT Specialist</option>
                  <option value="gastroenterologist">Gastroenterologist</option>
                  <option value="hepatologist">Hepatologist</option>
                  <option value="nephrologist">Nephrologist</option>
                  <option value="neurologist">Neurologist</option>
                  <option value="gynecologist">Gynecologist</option>
                  <option value="oncologist">Oncologist</option>
                  <option value="ophthalmologist">Ophthalmologist</option>
                  <option value="orthopedics">Orthopedics</option>
                  <option value="pediatrician">Pediatrician</option>
                  <option value="physiotherapist">Physiotherapist</option>
                  <option value="rheumatologist">Rheumatologist</option>
                  <option value="medicine-specialist">
                    Medicine Specialist
                  </option>
                  <option value="general-surgeon">General Surgeon</option>
                  <option value="urologist">Urologist</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="organization"
                  className="block text-sm font-medium mb-2"
                >
                  Organization name
                </label>
                <input
                  type="text"
                  id="organization"
                  name="organization"
                  value={feedback.organization}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 bg-white"
                />
              </div>
            </div>

            <div className="mb-6">
              <label
                htmlFor="message"
                className="block text-sm font-medium mb-2"
              >
                Any feedback or suggestions? (Optional)
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={feedback.message}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 bg-white"
                placeholder="Share your thoughts and suggestions..."
              />
            </div>

            <button
              type="submit"
              className="w-full bg-white text-blue-600 font-semibold py-3 px-6 rounded-md hover:bg-gray-100 transition duration-200"
            >
              Submit
            </button>
          </form>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="bg-blue-600 text-white px-3 py-1 rounded-md font-bold text-xl mb-4 inline-block">
              MedEx
            </div>
            <p className="text-gray-300 mb-4">
              Your trusted source for medicine information, pharmaceutical news,
              and healthcare resources in Bangladesh.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/medicines"
                  className="text-gray-300 hover:text-white transition"
                >
                  Medicines
                </Link>
              </li>
              <li>
                <Link
                  href="/indications"
                  className="text-gray-300 hover:text-white transition"
                >
                  Indications
                </Link>
              </li>
              <li>
                <Link
                  href="/drug-classes"
                  className="text-gray-300 hover:text-white transition"
                >
                  Drug Classes
                </Link>
              </li>
              <li>
                <Link
                  href="/news"
                  className="text-gray-300 hover:text-white transition"
                >
                  News
                </Link>
              </li>
              <li>
                <Link
                  href="/pharma-jobs"
                  className="text-gray-300 hover:text-white transition"
                >
                  Pharma Jobs
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/documents"
                  className="text-gray-300 hover:text-white transition"
                >
                  Documents
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-gray-300 hover:text-white transition"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-gray-300 hover:text-white transition"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/disclaimer"
                  className="text-gray-300 hover:text-white transition"
                >
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-gray-300 hover:text-white transition"
                >
                  Terms of Use
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-gray-300">
              <li>Email: info@medex.com.bd</li>
              <li>Phone: +880-XXX-XXXXXX</li>
              <li>Address: Dhaka, Bangladesh</li>
              <li>
                <Link
                  href="/mobile-app"
                  className="text-gray-300 hover:text-white transition"
                >
                  Mobile App
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-300 text-sm">© MedEx™ All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link
              href="/about"
              className="text-gray-300 hover:text-white text-sm transition"
            >
              About Us
            </Link>
            <Link
              href="/privacy"
              className="text-gray-300 hover:text-white text-sm transition"
            >
              Privacy Policy
            </Link>
            <Link
              href="/disclaimer"
              className="text-gray-300 hover:text-white text-sm transition"
            >
              Disclaimer
            </Link>
            <Link
              href="/terms"
              className="text-gray-300 hover:text-white text-sm transition"
            >
              Terms of Use
            </Link>
            <Link
              href="/mobile-app"
              className="text-gray-300 hover:text-white text-sm transition"
            >
              Mobile App
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
