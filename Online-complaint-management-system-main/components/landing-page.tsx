"use client"

import { ArrowRight, Menu, X, BookOpen, Info, Shield, Eye, TrendingUp, Lightbulb } from "lucide-react"
import { Button } from "@/components/ui/button"
import WhistleLogo from "@/components/ui/whistle-logo"
import { useState } from "react"

export default function LandingPage({ onGetStarted }: { onGetStarted: () => void }) {
  const [activeSection, setActiveSection] = useState<"college" | "whistle">("college")
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-yellow-50">
      <style>{`
        @keyframes slideInFromLeft {
          from {
            transform: translateX(-100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        @keyframes slideIn {
          from {
            transform: translateX(-10px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        /* Add slide animation to sidebar */
        .sidebar-slide {
          animation: slideInFromLeft 0.6s ease-out forwards;
        }
        .nav-item-hover:hover {
          animation: slideIn 0.3s ease-out forwards;
        }
      `}</style>

      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 bg-white bg-opacity-95 backdrop-blur-sm border-b border-yellow-200 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <WhistleLogo size="md" />
          </div>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden p-2 hover:bg-yellow-50 rounded-lg transition"
          >
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <Button
            onClick={onGetStarted}
            className="hidden md:flex bg-yellow-500 hover:bg-yellow-600 text-black font-semibold"
          >
            Get Started
          </Button>
        </div>
      </nav>

      <div className="pt-20 flex gap-0">
        {/* Sidebar */}
        <div
          className={`fixed md:relative w-64 h-screen bg-gray-900 text-white p-8 flex flex-col gap-8 z-30 transform transition-transform sidebar-slide ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          } md:translate-x-0`}
        >
          <div className="flex items-center gap-3">
            <WhistleLogo size="sm" showText={false} />
            <span className="font-bold text-lg">Whistle</span>
          </div>

          <nav className="space-y-4 flex-1">
            <button
              onClick={() => {
                setActiveSection("college")
                setSidebarOpen(false)
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition nav-item-hover ${
                activeSection === "college"
                  ? "bg-yellow-500 text-gray-900 font-semibold"
                  : "text-gray-300 hover:bg-gray-800"
              }`}
            >
              <BookOpen size={20} />
              <span>About the College</span>
            </button>
            <button
              onClick={() => {
                setActiveSection("whistle")
                setSidebarOpen(false)
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition nav-item-hover ${
                activeSection === "whistle"
                  ? "bg-yellow-500 text-gray-900 font-semibold"
                  : "text-gray-300 hover:bg-gray-800"
              }`}
            >
              <Info size={20} />
              <span>About the Whistle</span>
            </button>
          </nav>

          <Button
            onClick={() => {
              onGetStarted()
              setSidebarOpen(false)
            }}
            className="w-full bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-semibold"
          >
            Get Started
          </Button>
        </div>

        {/* Main Content */}
        <div className="flex-1 pt-0">
          {sidebarOpen && (
            <div
              className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
              onClick={() => setSidebarOpen(false)}
            ></div>
          )}

          <div className="px-4 sm:px-8 lg:px-12 py-8">
            {activeSection === "college" ? (
              // About the College Section
              <div className="max-w-4xl">
                <div className="mb-12">
                  <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">VSB Engineering College</h2>
                  <p className="text-xl text-gray-600 leading-relaxed">
                    Established in 2002 by the V.S.B. Educational Trust, VSB Engineering College is a premier
                    educational institution located in Karur, Tamil Nadu, spreading across 32.28 acres.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                  <div className="bg-white rounded-2xl p-8 shadow-lg border border-yellow-200">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
                    <p className="text-gray-700 leading-relaxed">
                      To evolve into an institution of excellence that imparts quality education through emerging
                      technologies and ethical values.
                    </p>
                  </div>
                  <div className="bg-white rounded-2xl p-8 shadow-lg border border-yellow-200">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
                    <p className="text-gray-700 leading-relaxed">
                      To provide holistic education combining academic excellence with practical skills and character
                      development.
                    </p>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-2xl p-8 border border-yellow-300">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Academic Programs</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Undergraduate</h4>
                      <ul className="space-y-2 text-gray-700">
                        <li>• Computer Science & Engineering</li>
                        <li>• AI & Data Science</li>
                        <li>• Mechanical Engineering</li>
                        <li>• Electronics & Communication</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Postgraduate</h4>
                      <ul className="space-y-2 text-gray-700">
                        <li>• Master's Degree (M.E)</li>
                        <li>• Ph.D. Programs</li>
                        <li>• MBA</li>
                        <li>• Research Fellowships</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              // About the Whistle Section
              <div className="max-w-6xl">
                {/* Hero Section */}
                <div className="mb-16">
                  <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                      <h2 className="text-6xl font-bold text-gray-900 mb-6 leading-tight">
                        Transparent Complaint Management
                      </h2>
                      <p className="text-xl text-gray-600 leading-relaxed mb-8">
                        Whistle empowers the college community to report issues anonymously, ensuring every voice is
                        heard and every concern is addressed with fairness and accountability.
                      </p>
                      <Button
                        onClick={onGetStarted}
                        className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-3 text-lg"
                      >
                        Start Reporting Today <ArrowRight size={20} />
                      </Button>
                    </div>
                    <div className="bg-gradient-to-br from-yellow-400 via-yellow-500 to-amber-600 rounded-3xl h-80 flex items-center justify-center shadow-2xl">
                      <WhistleLogo size="lg" showText={false} />
                    </div>
                  </div>
                </div>

                {/* Stats Section */}
                <div className="grid md:grid-cols-4 gap-6 mb-16">
                  <div className="bg-white rounded-2xl p-6 shadow-lg border border-yellow-200 text-center">
                    <div className="text-4xl font-bold text-yellow-500 mb-2">100%</div>
                    <p className="text-gray-600 font-semibold">Confidential</p>
                  </div>
                  <div className="bg-white rounded-2xl p-6 shadow-lg border border-yellow-200 text-center">
                    <div className="text-4xl font-bold text-yellow-500 mb-2">24/7</div>
                    <p className="text-gray-600 font-semibold">Available</p>
                  </div>
                  <div className="bg-white rounded-2xl p-6 shadow-lg border border-yellow-200 text-center">
                    <div className="text-4xl font-bold text-yellow-500 mb-2">Real-Time</div>
                    <p className="text-gray-600 font-semibold">Tracking</p>
                  </div>
                  <div className="bg-white rounded-2xl p-6 shadow-lg border border-yellow-200 text-center">
                    <div className="text-4xl font-bold text-yellow-500 mb-2">Expert</div>
                    <p className="text-gray-600 font-semibold">Support</p>
                  </div>
                </div>

                {/* Features Section */}
                <div className="mb-16">
                  <h3 className="text-4xl font-bold text-gray-900 mb-12 text-center">Why Whistle?</h3>
                  <div className="grid md:grid-cols-3 gap-8">
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 border border-blue-200 shadow-lg hover:shadow-xl transition">
                      <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mb-6">
                        <Shield size={32} className="text-white" />
                      </div>
                      <h4 className="text-2xl font-bold text-gray-900 mb-4">Complete Security</h4>
                      <p className="text-gray-700 leading-relaxed">
                        Your identity is protected with military-grade encryption and complete anonymity options.
                      </p>
                    </div>
                    <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 border border-green-200 shadow-lg hover:shadow-xl transition">
                      <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-6">
                        <Eye size={32} className="text-white" />
                      </div>
                      <h4 className="text-2xl font-bold text-gray-900 mb-4">Full Transparency</h4>
                      <p className="text-gray-700 leading-relaxed">
                        Track your complaint status in real-time and receive updates every step of the way.
                      </p>
                    </div>
                    <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8 border border-purple-200 shadow-lg hover:shadow-xl transition">
                      <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mb-6">
                        <TrendingUp size={32} className="text-white" />
                      </div>
                      <h4 className="text-2xl font-bold text-gray-900 mb-4">Swift Resolution</h4>
                      <p className="text-gray-700 leading-relaxed">
                        Dedicated teams ensure your concerns are addressed quickly and fairly.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Core Values Section */}
                <div className="bg-white rounded-2xl p-12 shadow-lg border border-yellow-200 mb-12">
                  <h3 className="text-3xl font-bold text-gray-900 mb-8">Our Core Values</h3>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="flex gap-4">
                      <Lightbulb size={32} className="text-yellow-500 flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="text-lg font-bold text-gray-900 mb-2">Transparency</h4>
                        <p className="text-gray-700">
                          Open communication in all operations and decision-making processes.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <Shield size={32} className="text-yellow-500 flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="text-lg font-bold text-gray-900 mb-2">Confidentiality</h4>
                        <p className="text-gray-700">Complete protection of complainant identity and privacy rights.</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <Eye size={32} className="text-yellow-500 flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="text-lg font-bold text-gray-900 mb-2">Fairness</h4>
                        <p className="text-gray-700">Prompt and impartial resolution of all reported concerns.</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <TrendingUp size={32} className="text-yellow-500 flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="text-lg font-bold text-gray-900 mb-2">Improvement</h4>
                        <p className="text-gray-700">
                          Continuous evolution based on feedback and institutional learning.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* CTA Section */}
                <div className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-amber-600 rounded-3xl p-12 text-white text-center shadow-2xl">
                  <h3 className="text-3xl font-bold mb-4">Ready to Make a Difference?</h3>
                  <p className="text-lg mb-8 opacity-95">
                    Join thousands who are helping build a better campus community through transparent reporting.
                  </p>
                  <Button
                    onClick={onGetStarted}
                    className="bg-gray-900 hover:bg-gray-800 text-white font-semibold px-8 py-3 text-lg"
                  >
                    Get Started Now <ArrowRight size={20} />
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
