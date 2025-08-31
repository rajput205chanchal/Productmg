
// src/pages/AboutPage.js
import React from "react";

const AboutPage = () => {
  return (
    <div className="bg-teal-50 text-teal-900 py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-semibold text-center text-teal-800 mb-6">
          About Us
        </h1>
        <p className="text-lg text-teal-700 mb-6">
          Welcome to Our Store! We are a leading company providing high-quality
          products at affordable prices. Our mission is to offer the best online
          shopping experience, making it easy for our customers to find what
          they need and have it delivered right to their doorsteps.
        </p>
        <h2 className="text-2xl font-semibold text-teal-800 mb-4">
          Our Vision
        </h2>
        <p className="text-lg text-teal-700 mb-6">
          We aim to revolutionize the shopping experience by offering a wide
          variety of products, excellent customer service, and fast, reliable
          shipping. Our goal is to become the number one online store for all
          your needs.
        </p>
        <h2 className="text-2xl font-semibold text-teal-800 mb-4">
          Why Choose Us?
        </h2>
        <ul className="list-disc pl-6 text-lg text-teal-700 space-y-2">
          <li>High-Quality Products</li>
          <li>Affordable Prices</li>
          <li>Fast and Reliable Shipping</li>
          <li>Excellent Customer Service</li>
          <li>Wide Range of Products</li>
        </ul>
      </div>
    </div>
  );
};

export default AboutPage;
