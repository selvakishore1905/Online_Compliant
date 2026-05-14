"use client"

import { ArrowRight, Shield, Lock, Zap, Users, CheckCircle, TrendingUp, Lightbulb, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import WhistleLogo from "@/components/ui/whistle-logo"

export default function HomePage({
  onGetStarted,
  onTrackComplaint,
}: { onGetStarted: () => void; onTrackComplaint?: () => void }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-50 text-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white bg-opacity-90 backdrop-blur-lg border-b border-blue-200 z-40 py-4 px-6 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <WhistleLogo size="md" />
          </div>
          <Button
            onClick={onGetStarted}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-md hover:shadow-lg transition"
          >
            Get Started
          </Button>
        </div>
      </nav>

      {/* Hero Section with Background Image */}
      <div
        className="relative min-h-screen pt-20 flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: "url(/images/picsart-25-11-15-10-20-36-920.png)",
          backgroundAttachment: "fixed",
          backgroundSize: "cover",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900 via-blue-800 via-40% to-blue-950 opacity-75"></div>

        <div className="max-w-5xl mx-auto px-6 text-center z-10 relative">
          <div className="mb-8 inline-block animate-fadeIn">
            <div className="bg-gradient-to-r from-blue-400 via-blue-500 to-cyan-600 rounded-full px-8 py-4 backdrop-blur-md shadow-2xl border-2 border-blue-300 transform transition hover:scale-105">
              <p className="text-white font-bold text-lg drop-shadow-md">Welcome to Whistle</p>
            </div>
          </div>

          <h1 className="text-6xl md:text-7xl font-black mb-6 leading-tight text-white drop-shadow-2xl animate-slideUp [text-shadow:_0_4px_20px_rgba(0,0,0,0.8)]">
            Secure Campus Complaint Platform
          </h1>

          <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed drop-shadow-lg font-medium [text-shadow:_0_2px_10px_rgba(0,0,0,0.6)]">
            Empowering the VSB Engineering College community with transparent, anonymous, and secure complaint
            management.
          </p>

          <div className="flex gap-4 justify-center mb-16 flex-wrap">
            <Button
              onClick={onGetStarted}
              className="bg-gradient-to-r from-blue-400 to-cyan-500 hover:from-blue-500 hover:to-cyan-600 text-slate-900 font-bold px-8 py-3 text-lg shadow-lg hover:shadow-2xl transition transform hover:scale-105"
            >
              Report Now <ArrowRight size={20} />
            </Button>
            <Button
              onClick={() => window.scrollTo({ top: window.innerHeight, behavior: "smooth" })}
              className="bg-transparent hover:bg-blue-900 hover:bg-opacity-30 text-white font-bold px-8 py-3 text-lg border-2 border-blue-300 hover:border-blue-200 transition"
            >
              Learn More
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-blue-300 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-blue-300 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Security Benefits Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-blue-50 to-blue-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black mb-4 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              How Whistle Secures Your Campus
            </h2>
            <p className="text-xl text-slate-700 max-w-2xl mx-auto">
              Advanced security features designed to protect student and staff privacy while ensuring accountability
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 border border-blue-400 border-opacity-40 hover:border-opacity-70 transition text-white">
              <div className="w-14 h-14 bg-blue-400 rounded-lg flex items-center justify-center mb-6">
                <Lock size={28} className="text-blue-950" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Anonymous Reporting</h3>
              <p className="text-blue-50 leading-relaxed">
                File complaints completely anonymously with military-grade encryption ensuring your identity remains
                confidential.
              </p>
            </div>

            <div className="bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl p-8 border border-cyan-300 border-opacity-40 hover:border-opacity-70 transition text-white">
              <div className="w-14 h-14 bg-cyan-300 rounded-lg flex items-center justify-center mb-6">
                <Shield size={28} className="text-blue-950" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Complete Protection</h3>
              <p className="text-blue-50 leading-relaxed">
                Your personal information is protected with advanced security protocols and never shared without your
                consent.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-8 border border-blue-300 border-opacity-40 hover:border-opacity-70 transition text-white">
              <div className="w-14 h-14 bg-blue-300 rounded-lg flex items-center justify-center mb-6">
                <Zap size={28} className="text-blue-900" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Real-Time Tracking</h3>
              <p className="text-blue-50 leading-relaxed">
                Monitor your complaint status 24/7 with instant notifications and transparent progress updates.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-400 to-cyan-500 rounded-2xl p-8 border border-blue-300 border-opacity-40 hover:border-opacity-70 transition text-white">
              <div className="w-14 h-14 bg-blue-200 rounded-lg flex items-center justify-center mb-6">
                <Users size={28} className="text-blue-900" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Dedicated Support</h3>
              <p className="text-blue-50 leading-relaxed">
                Expert team available 24/7 to assist with your complaints and ensure fair resolution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* College Benefits Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black mb-4 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              Benefits for VSB Engineering College
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Transform your institution with a modern complaint management system
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-blue-50 rounded-2xl p-8 border border-blue-300 border-opacity-40 hover:border-opacity-70 transition">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle size={24} className="text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Enhanced Campus Safety</h3>
                  <p className="text-slate-700">
                    Identify and address safety concerns quickly, creating a more secure environment for all students
                    and staff.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-2xl p-8 border border-blue-300 border-opacity-40 hover:border-opacity-70 transition">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <TrendingUp size={24} className="text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Institutional Growth</h3>
                  <p className="text-slate-700">
                    Use complaint data to identify patterns and make informed decisions for continuous institutional
                    improvement.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-2xl p-8 border border-blue-300 border-opacity-40 hover:border-opacity-70 transition">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <Shield size={24} className="text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Accountability & Trust</h3>
                  <p className="text-slate-700">
                    Demonstrate commitment to transparency and fair treatment, building stronger relationships with
                    stakeholders.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-2xl p-8 border border-blue-300 border-opacity-40 hover:border-opacity-70 transition">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <Zap size={24} className="text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Swift Problem Resolution</h3>
                  <p className="text-slate-700">
                    Streamline complaint handling processes and resolve issues faster with dedicated team oversight.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Features Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black mb-4 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              Why Choose Whistle
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-2xl blur-lg opacity-0 group-hover:opacity-40 transition"></div>
              <div className="relative bg-white rounded-2xl p-8 border border-blue-300 border-opacity-30 group-hover:border-opacity-60 transition backdrop-blur">
                <Lightbulb size={32} className="text-blue-600 mb-4" />
                <h3 className="text-xl font-bold text-slate-900 mb-3">Innovation Driven</h3>
                <p className="text-slate-700">
                  Cutting-edge technology designed specifically for modern educational institutions
                </p>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-2xl blur-lg opacity-0 group-hover:opacity-40 transition"></div>
              <div className="relative bg-white rounded-2xl p-8 border border-blue-300 border-opacity-30 group-hover:border-opacity-60 transition backdrop-blur">
                <Award size={32} className="text-blue-600 mb-4" />
                <h3 className="text-xl font-bold text-slate-900 mb-3">Proven Results</h3>
                <p className="text-slate-700">
                  Designed with industry best practices for maximum campus safety and satisfaction
                </p>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-2xl blur-lg opacity-0 group-hover:opacity-40 transition"></div>
              <div className="relative bg-white rounded-2xl p-8 border border-blue-300 border-opacity-30 group-hover:border-opacity-60 transition backdrop-blur">
                <Shield size={32} className="text-blue-600 mb-4" />
                <h3 className="text-xl font-bold text-slate-900 mb-3">Enterprise Security</h3>
                <p className="text-slate-700">
                  Military-grade encryption and compliance with all institutional privacy standards
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-black mb-6 text-white">Start Building a Safer Campus Today</h2>
          <p className="text-xl text-blue-100 font-medium mb-8">
            Join VSB Engineering College in creating a transparent and accountable community through Whistle.
          </p>
          <Button
            onClick={onGetStarted}
            className="bg-white hover:bg-blue-50 text-blue-700 font-bold px-10 py-4 text-lg shadow-lg hover:shadow-2xl transition transform hover:scale-105"
          >
            Get Started Now <ArrowRight size={20} />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-8 px-6">
        <div className="max-w-6xl mx-auto text-center text-slate-400">
          <p>© 2025 Whistle - Secure Complaint Management for VSB Engineering College</p>
        </div>
      </footer>
    </div>
  )
}
