"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddSchool() {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [uploadProgress, setUploadProgress] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm();

    const onSubmit = async (data) => {
        try {
            setIsSubmitting(true);
            setUploadProgress("Uploading image...");
            setSuccessMessage("");

            let imageUrl = "";

            // Upload image if provided
            if (data.image && data.image[0]) {
                const formData = new FormData();
                formData.append("file", data.image[0]);

                const uploadResponse = await fetch("/api/upload", {
                    method: "POST",
                    body: formData,
                });

                if (!uploadResponse.ok) {
                    throw new Error("Failed to upload image");
                }

                const uploadResult = await uploadResponse.json();
                imageUrl = uploadResult.url;
            }

            setUploadProgress("Saving school details...");

            // Submit school data
            const schoolData = {
                name: data.name,
                address: data.address,
                city: data.city,
                state: data.state,
                contact: data.contact,
                email_id: data.email_id,
                image: imageUrl,
            };

            const response = await fetch("/api/schools", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(schoolData),
            });

            if (!response.ok) {
                throw new Error("Failed to add school");
            }

            setSuccessMessage("✅ School added successfully!");
            reset();
            setUploadProgress("");

            // Redirect to show schools page after 2 seconds
            setTimeout(() => {
                router.push("/showSchools");
            }, 2000);
        } catch (error) {
            console.error("Error:", error);
            setUploadProgress("");
            alert("Failed to add school. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto">
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900 text-center">
                            Add New School
                        </h1>
                        <p className="mt-2 text-center text-gray-600">
                            Fill in the details below to add a new school to the
                            directory
                        </p>
                    </div>

                    {successMessage && (
                        <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
                            {successMessage}
                        </div>
                    )}

                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-6"
                    >
                        {/* School Name */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                School Name{" "}
                                <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                {...register("name", {
                                    required: "School name is required",
                                })}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition text-black outline-none"
                                placeholder="Enter school name"
                            />
                            {errors.name && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.name.message}
                                </p>
                            )}
                        </div>

                        {/* Address */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Address <span className="text-red-500">*</span>
                            </label>
                            <textarea
                                {...register("address", {
                                    required: "Address is required",
                                })}
                                rows="3"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition text-black outline-none"
                                placeholder="Enter school address"
                            />
                            {errors.address && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.address.message}
                                </p>
                            )}
                        </div>

                        {/* City and State */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    City <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    {...register("city", {
                                        required: "City is required",
                                    })}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition text-black outline-none"
                                    placeholder="Enter city"
                                />
                                {errors.city && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.city.message}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    State{" "}
                                    <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    {...register("state", {
                                        required: "State is required",
                                    })}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition text-black outline-none"
                                    placeholder="Enter state"
                                />
                                {errors.state && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.state.message}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Contact and Email */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Contact Number
                                </label>
                                <input
                                    type="tel"
                                    {...register("contact", {
                                        pattern: {
                                            value: /^[0-9]{10}$/,
                                            message:
                                                "Please enter a valid 10-digit phone number",
                                        },
                                    })}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition text-black outline-none"
                                    placeholder="10-digit number"
                                    maxLength="10"
                                />
                                {errors.contact && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.contact.message}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Email ID
                                </label>
                                <input
                                    type="email"
                                    {...register("email_id", {
                                        pattern: {
                                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                            message:
                                                "Please enter a valid email address",
                                        },
                                    })}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition text-black outline-none"
                                    placeholder="school@example.com"
                                />
                                {errors.email_id && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.email_id.message}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Image Upload */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                School Image
                            </label>
                            <input
                                type="file"
                                {...register("image")}
                                accept="image/*"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 text-black outline-none"
                            />
                            <p className="mt-2 text-sm text-gray-500">
                                Upload an image of the school (optional)
                            </p>
                        </div>

                        {/* Progress Message */}
                        {uploadProgress && (
                            <div className="p-4 bg-blue-50 border border-blue-200 text-blue-700 rounded-lg text-center">
                                {uploadProgress}
                            </div>
                        )}

                        {/* Submit Button */}
                        <div className="flex gap-4 pt-4">
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition transform hover:scale-[1.02]"
                            >
                                {isSubmitting
                                    ? "Adding School..."
                                    : "Add School"}
                            </button>
                            <button
                                type="button"
                                onClick={() => router.push("/showSchools")}
                                className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition"
                            >
                                View Schools
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
