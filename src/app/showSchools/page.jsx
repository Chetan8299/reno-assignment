"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function ShowSchools() {
    const router = useRouter();
    const [schools, setSchools] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchSchools();
    }, []);

    const fetchSchools = async () => {
        try {
            setLoading(true);
            const response = await fetch("/api/schools");

            if (!response.ok) {
                throw new Error("Failed to fetch schools");
            }

            const result = await response.json();

            if (result.success) {
                setSchools(result.data);
            } else {
                throw new Error(result.error || "Failed to fetch schools");
            }
        } catch (err) {
            setError(err.message);
            console.error("Error fetching schools:", err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600 font-medium">
                        Loading schools...
                    </p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
                <div className="bg-white rounded-lg shadow-xl p-8 max-w-md">
                    <div className="text-center">
                        <div className="text-red-500 text-5xl mb-4">⚠️</div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">
                            Error
                        </h2>
                        <p className="text-gray-600 mb-6">{error}</p>
                        <button
                            onClick={fetchSchools}
                            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
                        >
                            Try Again
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">
                        School Directory
                    </h1>
                    <p className="text-gray-600 text-lg mb-6">
                        Browse through our collection of schools
                    </p>
                    <button
                        onClick={() => router.push("/addSchool")}
                        className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition transform hover:scale-105 shadow-lg"
                    >
                        + Add New School
                    </button>
                </div>

                {/* Schools Grid */}
                {schools.length === 0 ? (
                    <div className="text-center py-20">
                        <div className="text-gray-400 text-6xl mb-4">🏫</div>
                        <h3 className="text-2xl font-semibold text-gray-700 mb-2">
                            No schools found
                        </h3>
                        <p className="text-gray-500 mb-6">
                            Be the first to add a school to the directory!
                        </p>
                        <button
                            onClick={() => router.push("/addSchool")}
                            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
                        >
                            Add School
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {schools.map((school) => (
                            <div
                                key={school.id}
                                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                            >
                                {/* School Image */}
                                <div className="relative h-48 bg-gradient-to-br from-blue-100 to-indigo-100">
                                    {school.image ? (
                                        <img
                                            src={school.image}
                                            alt={school.name}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center">
                                            <span className="text-6xl">🏫</span>
                                        </div>
                                    )}
                                </div>

                                {/* School Details */}
                                <div className="p-5">
                                    <h2 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1">
                                        {school.name}
                                    </h2>

                                    <div className="space-y-2 text-sm text-gray-600">
                                        <div className="flex items-start">
                                            <span className="mr-2">📍</span>
                                            <p className="line-clamp-2">
                                                {school.address}
                                            </p>
                                        </div>

                                        <div className="flex items-center">
                                            <span className="mr-2">🏙️</span>
                                            <p>
                                                {school.city}, {school.state}
                                            </p>
                                        </div>

                                        {school.contact && (
                                            <div className="flex items-center">
                                                <span className="mr-2">📞</span>
                                                <p>{school.contact}</p>
                                            </div>
                                        )}

                                        {school.email_id && (
                                            <div className="flex items-center">
                                                <span className="mr-2">📧</span>
                                                <p className="line-clamp-1">
                                                    {school.email_id}
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
