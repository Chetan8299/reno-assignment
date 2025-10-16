"use client";

import { useRouter } from "next/navigation";

export default function Home() {
    const router = useRouter();

  return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
            <div className="container mx-auto px-4 py-16">
                <div className="max-w-4xl mx-auto text-center">
                    {/* Hero Section */}
                    <div className="mb-12">
                        <div className="text-6xl mb-6">🏫</div>
                        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
                            School Directory
                        </h1>
                        <p className="text-xl text-gray-600 mb-8">
                            Manage and explore schools in your area with ease
                        </p>
                    </div>

                    {/* Feature Cards */}
                    <div className="grid md:grid-cols-2 gap-8 mb-12">
                        <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition transform hover:-translate-y-1">
                            <div className="text-4xl mb-4">➕</div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-3">
                                Add Schools
                            </h2>
                            <p className="text-gray-600 mb-6">
                                Register new schools with complete details,
                                images, and contact information
                            </p>
                            <button
                                onClick={() => router.push("/addSchool")}
                                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition transform hover:scale-105 shadow-lg"
                            >
                                Add New School
                            </button>
                        </div>

                        <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition transform hover:-translate-y-1">
                            <div className="text-4xl mb-4">📚</div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-3">
                                Browse Schools
                            </h2>
                            <p className="text-gray-600 mb-6">
                                Explore our comprehensive directory of schools
                                with detailed information
                            </p>
                            <button
                                onClick={() => router.push("/showSchools")}
                                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition transform hover:scale-105 shadow-lg"
                            >
                                View All Schools
                            </button>
                        </div>
                    </div>

                    {/* Features List */}
                    <div className="bg-white rounded-2xl shadow-xl p-8">
                        <h3 className="text-2xl font-bold text-gray-900 mb-6">
                            Platform Features
                        </h3>
                        <div className="grid md:grid-cols-3 gap-6 text-left">
                            <div className="flex items-start space-x-3">
                                <span className="text-2xl">✅</span>
                                <div>
                                    <h4 className="font-semibold text-gray-900">
                                        Form Validation
                                    </h4>
                                    <p className="text-sm text-gray-600">
                                        Built-in validation for all input fields
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-3">
                                <span className="text-2xl">📸</span>
                                <div>
                                    <h4 className="font-semibold text-gray-900">
                                        Image Upload
                                    </h4>
                                    <p className="text-sm text-gray-600">
                                        Upload and store school images
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-3">
                                <span className="text-2xl">📱</span>
                                <div>
                                    <h4 className="font-semibold text-gray-900">
                                        Responsive Design
                                    </h4>
                                    <p className="text-sm text-gray-600">
                                        Works seamlessly on all devices
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-3">
                                <span className="text-2xl">🗄️</span>
                                <div>
                                    <h4 className="font-semibold text-gray-900">
                                        MySQL Database
                                    </h4>
                                    <p className="text-sm text-gray-600">
                                        Reliable data storage and retrieval
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-3">
                                <span className="text-2xl">⚡</span>
                                <div>
                                    <h4 className="font-semibold text-gray-900">
                                        Fast Performance
                                    </h4>
                                    <p className="text-sm text-gray-600">
                                        Built with Next.js for optimal speed
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-3">
                                <span className="text-2xl">🎨</span>
                                <div>
                                    <h4 className="font-semibold text-gray-900">
                                        Modern UI
                                    </h4>
                                    <p className="text-sm text-gray-600">
                                        Beautiful interface with Tailwind CSS
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
    </div>
  );
}
