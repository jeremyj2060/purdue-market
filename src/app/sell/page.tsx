"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Camera,
  DollarSign,
  MapPin,
  Tag,
  FileText,
  CheckCircle2,
  ImagePlus,
  X,
} from "lucide-react";
import type { Category, Condition } from "@/lib/types";

const categoryOptions: Category[] = [
  "Furniture",
  "Electronics",
  "Textbooks",
  "Kitchen",
  "Clothing",
  "Dorm Essentials",
  "Sports & Outdoors",
  "Free Stuff",
  "Other",
];

const conditionOptions: Condition[] = [
  "New",
  "Like New",
  "Good",
  "Fair",
  "Well Loved",
];

const locationSuggestions = [
  "Purdue Village",
  "Cary Quad",
  "Earhart Hall",
  "Hillenbrand Hall",
  "Hawkins Hall",
  "Shreve Hall",
  "Third Street Suites",
  "Off-campus (Chauncey)",
  "Off-campus (Lafayette)",
  "WALC",
  "PMU",
];

export default function SellPage() {
  const router = useRouter();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    category: "" as Category | "",
    condition: "" as Condition | "",
    location: "",
  });
  const [images, setImages] = useState<string[]>([]);

  const handleImageUpload = () => {
    // Simulated: in a real app this would use a file input + upload
    const placeholders = [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=400&h=300&fit=crop",
    ];
    if (images.length < 5) {
      setImages([...images, placeholders[images.length % placeholders.length]]);
    }
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="h-8 w-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Listing Posted!
          </h2>
          <p className="text-gray-500 mb-6">
            Your item is now visible to Purdue students. You&apos;ll be notified
            when someone is interested.
          </p>
          <div className="flex flex-col gap-3">
            <button
              onClick={() => router.push("/listings")}
              className="btn-gold w-full"
            >
              View All Listings
            </button>
            <button
              onClick={() => {
                setSubmitted(false);
                setFormData({
                  title: "",
                  description: "",
                  price: "",
                  category: "",
                  condition: "",
                  location: "",
                });
                setImages([]);
              }}
              className="btn-outline w-full"
            >
              Post Another Item
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            Sell an Item
          </h1>
          <p className="text-gray-500 mt-1">
            List your item and reach hundreds of Purdue students
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Photos */}
          <div className="bg-white rounded-xl border border-gray-100 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Camera className="h-5 w-5 text-purdue-old-gold" />
              <h2 className="font-semibold text-gray-900">Photos</h2>
              <span className="text-xs text-gray-400">(up to 5)</span>
            </div>

            <div className="flex flex-wrap gap-3">
              {images.map((img, i) => (
                <div
                  key={i}
                  className="relative w-24 h-24 rounded-lg overflow-hidden border border-gray-200"
                >
                  <img
                    src={img}
                    alt={`Upload ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(i)}
                    className="absolute top-1 right-1 w-5 h-5 bg-black/60 rounded-full flex items-center justify-center"
                  >
                    <X className="h-3 w-3 text-white" />
                  </button>
                </div>
              ))}

              {images.length < 5 && (
                <button
                  type="button"
                  onClick={handleImageUpload}
                  className="w-24 h-24 rounded-lg border-2 border-dashed border-gray-300 flex flex-col items-center justify-center
                             hover:border-purdue-gold hover:bg-gold-50 transition-colors text-gray-400 hover:text-purdue-old-gold"
                >
                  <ImagePlus className="h-6 w-6 mb-1" />
                  <span className="text-xs">Add</span>
                </button>
              )}
            </div>
          </div>

          {/* Details */}
          <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-5">
            <div className="flex items-center gap-2 mb-2">
              <FileText className="h-5 w-5 text-purdue-old-gold" />
              <h2 className="font-semibold text-gray-900">Item Details</h2>
            </div>

            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Title *
              </label>
              <input
                type="text"
                required
                placeholder="e.g., IKEA MALM Desk - White"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purdue-gold focus:border-transparent text-sm"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Description *
              </label>
              <textarea
                required
                rows={4}
                placeholder="Describe your item — condition details, brand, why you're selling, etc."
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purdue-gold focus:border-transparent text-sm resize-none"
              />
            </div>

            {/* Price */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Price *
              </label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="number"
                  required
                  min="0"
                  placeholder="0 for free items"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({ ...formData, price: e.target.value })
                  }
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purdue-gold focus:border-transparent text-sm"
                />
              </div>
              <p className="text-xs text-gray-400 mt-1">
                Set to $0 to list as free
              </p>
            </div>

            {/* Category & Condition */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  <Tag className="inline h-3.5 w-3.5 mr-1" />
                  Category *
                </label>
                <select
                  required
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      category: e.target.value as Category,
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purdue-gold focus:border-transparent text-sm bg-white"
                >
                  <option value="">Select category</option>
                  {categoryOptions.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Condition *
                </label>
                <select
                  required
                  value={formData.condition}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      condition: e.target.value as Condition,
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purdue-gold focus:border-transparent text-sm bg-white"
                >
                  <option value="">Select condition</option>
                  {conditionOptions.map((cond) => (
                    <option key={cond} value={cond}>
                      {cond}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Pickup Location */}
          <div className="bg-white rounded-xl border border-gray-100 p-6">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="h-5 w-5 text-purdue-old-gold" />
              <h2 className="font-semibold text-gray-900">Pickup Location</h2>
            </div>

            <select
              required
              value={formData.location}
              onChange={(e) =>
                setFormData({ ...formData, location: e.target.value })
              }
              className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purdue-gold focus:border-transparent text-sm bg-white mb-2"
            >
              <option value="">Select a campus location</option>
              {locationSuggestions.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
            <p className="text-xs text-gray-400">
              Choose a safe, public campus location for meetups
            </p>
          </div>

          {/* Submit */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button type="submit" className="btn-gold flex-1 text-base py-3.5">
              Post Listing
            </button>
            <button
              type="button"
              onClick={() => router.back()}
              className="btn-outline flex-1 text-base py-3.5"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
