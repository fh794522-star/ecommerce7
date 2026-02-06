"use client";

import { useState, useEffect } from "react";

const languages = ["السلام علیکم", "Hello", "Bonjour", "你好", "مرحبا"];
const pick = "af.jpg";

const headerData = [
  { title: "What is AI?", color: "text-pink-400", detail: "Artificial Intelligence (AI) simulates human intelligence in machines, transforming industries via automation, data analysis, and smart solutions." },
  { title: "What is Machine Learning?", color: "text-purple-400", detail: "ML is a subset of AI, enabling systems to learn from data and improve automatically. Used in recommendation systems, predictive analytics, and autonomous tech." },
  { title: "Roles of AI Engineers", color: "text-yellow-400", detail: "AI Engineers design, develop, and deploy AI models. They collaborate with data scientists and business teams to create intelligent applications." },
  { title: "Skills Required", color: "text-blue-400", detail: "Python, TensorFlow, PyTorch, NLP, Computer Vision, Data Analysis, and statistical modeling are essential skills." },
  { title: "Future Opportunities", color: "text-red-400", detail: "AI & ML are fast-growing fields, offering roles like AI Research Scientist, ML Engineer, Data Scientist, and AI Consultant across industries." },
];

export default function SinglePage() {
  const [loading, setLoading] = useState(true);
  const [currentLang, setCurrentLang] = useState(0);
  const [visibleIndex, setVisibleIndex] = useState(0);

  // Splash screen cycling
  useEffect(() => {
    const langInterval = setInterval(() => {
      setCurrentLang((prev) => (prev + 1) % languages.length);
    }, 1000);

    const splashTimeout = setTimeout(() => {
      setLoading(false);
      clearInterval(langInterval);
    }, 5000);

    return () => {
      clearInterval(langInterval);
      clearTimeout(splashTimeout);
    };
  }, []);

  // Gradual reveal of headers
  useEffect(() => {
    if (!loading) {
      const interval = setInterval(() => {
        setVisibleIndex((prev) => {
          if (prev < headerData.length - 1) return prev + 1;
          clearInterval(interval);
          return prev;
        });
      }, 1500);
      return () => clearInterval(interval);
    }
  }, [loading]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-black">
        <h1 className="text-5xl font-extrabold text-center animate-pulse">
          <span className="text-red-500">{languages[currentLang]}</span>
        </h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full flex justify-center gap-6 bg-gray-900 bg-opacity-90 py-4 shadow-lg z-50">
        {/* Colorful oval buttons */}
        <a href="#home" className="px-6 py-2 bg-linear-to-r from-pink-500 to-pink-700 rounded-full text-white font-medium shadow-lg hover:scale-105 transition-transform">Home</a>
        <a href="#about" className="px-6 py-2 bg-linear-to-r from-purple-500 to-purple-700 rounded-full text-white font-medium shadow-lg hover:scale-105 transition-transform">About</a>
        <a href="#ai" className="px-6 py-2 bg-linear-to-r from-yellow-400 to-yellow-600 rounded-full text-white font-medium shadow-lg hover:scale-105 transition-transform">AI/ML Info</a>
        <a href="#contact" className="px-6 py-2 bg-linear-to-r from-blue-400 to-blue-600 rounded-full text-white font-medium shadow-lg hover:scale-105 transition-transform">Contact</a>
      </nav>

      {/* Home Section */}
      <section id="home" className="pt-24 flex flex-col items-center px-8 py-12 space-y-6">
        <h1 className="text-6xl font-extrabold bg-clip-text text-transparent bg-linear-to-r from-pink-500 via-purple-500 to-blue-500 text-center">
          Welcome to My VIP Portfolio
        </h1>
        <p className="text-xl text-gray-200 max-w-2xl text-center">
          Discover modern, stylish, and ultra-attractive web designs with a professional touch for AI/ML enthusiasts.
        </p>
        <div className="flex justify-center">
          <img
            src={pick}
            alt="AI Engineer"
            className="w-full max-w-3xl rounded-2xl shadow-2xl object-cover border-4 border-gradient-to-r from-pink-400 via-purple-400 to-yellow-400"
          />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="px-8 py-12 space-y-6 max-w-5xl mx-auto">
        <h2 className="text-5xl font-extrabold bg-clip-text text-transparent bg-linear-to-r from-purple-400 via-pink-400 to-yellow-400 text-center">
          About Me
        </h2>
        <p className="text-gray-200 text-lg leading-relaxed">
          I am a modern web developer creating ultra-stylish, VIP web pages. I focus on gradients, clean layouts, and responsive design.
        </p>
        <p className="text-gray-200 text-lg leading-relaxed">
          My toolkit includes Next.js, TypeScript, Tailwind CSS, and React hooks to create dynamic and interactive web experiences.
        </p>
      </section>

      {/* AI/ML Info Section */}
      <section id="ai" className="px-8 py-12 space-y-10 max-w-5xl mx-auto">
        {headerData.map((item, index) => (
          <div key={index} className={`transition-opacity duration-700 ${index <= visibleIndex ? "opacity-100" : "opacity-0"}`}>
            {/* Header */}
            <div className={`p-6 rounded-xl bg-linear-to-r from-gray-800 to-gray-900 ${item.color} font-extrabold text-3xl text-center shadow-lg`}>
              {item.title}
            </div>

            {/* Stylish Explanation Box */}
            <div className="mt-4 p-6 rounded-xl bg-linear-to-r from-pink-900 via-purple-900 to-blue-900 border-4 border-gradient-to-r shadow-xl">
              <p className="text-gray-100 text-lg leading-relaxed font-medium">
                {item.detail}
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-8 py-12 max-w-4xl mx-auto space-y-8">
        <h2 className="text-5xl font-extrabold bg-clip-text text-transparent bg-linear-to-r from-blue-400 via-purple-400 to-pink-400 text-center">
          Contact Me
        </h2>
        <p className="text-gray-200 text-lg text-center">
          Reach out via email or social media.
        </p>
        <div className="flex flex-col md:flex-row justify-center gap-6 mt-6">
          <a href="mailto:youremail@example.com" className="px-6 py-3 bg-linear-to-r from-pink-500 to-pink-700 rounded-full text-white font-medium shadow-lg hover:scale-105 transition-transform text-lg text-center">Email</a>
          <a href="#" className="px-6 py-3 bg-linear-to-r from-purple-500 to-purple-700 rounded-full text-white font-medium shadow-lg hover:scale-105 transition-transform text-lg text-center">LinkedIn</a>
          <a href="#" className="px-6 py-3 bg-linear-to-r from-blue-400 to-blue-600 rounded-full text-white font-medium shadow-lg hover:scale-105 transition-transform text-lg text-center">Twitter</a>
        </div>
      </section>
    </div>
  );
}
