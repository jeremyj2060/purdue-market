"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  MapPin,
  Clock,
  Tag,
  Star,
  MessageCircle,
  Heart,
  Share2,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { getListingById } from "@/lib/data";

function timeAgo(dateString: string): string {
  const now = new Date();
  const date = new Date(dateString);
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return date.toLocaleDateString();
}

function conditionColor(condition: string): string {
  switch (condition) {
    case "New":
      return "bg-green-100 text-green-700";
    case "Like New":
      return "bg-emerald-100 text-emerald-700";
    case "Good":
      return "bg-blue-100 text-blue-700";
    case "Fair":
      return "bg-yellow-100 text-yellow-700";
    case "Well Loved":
      return "bg-orange-100 text-orange-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
}

export default function ListingDetailPage() {
  const params = useParams();
  const listing = getListingById(params.id as string);
  const [currentImage, setCurrentImage] = useState(0);
  const [saved, setSaved] = useState(false);

  if (!listing) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Listing Not Found
          </h2>
          <p className="text-gray-500 mb-4">
            This listing may have been removed or sold.
          </p>
          <Link href="/listings" className="btn-primary">
            Browse Listings
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <Link
            href="/listings"
            className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-purdue-old-gold transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Listings
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Images */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl overflow-hidden border border-gray-100">
              <div className="relative aspect-[4/3]">
                <img
                  src={listing.images[currentImage]}
                  alt={listing.title}
                  className="w-full h-full object-cover"
                />
                {listing.images.length > 1 && (
                  <>
                    <button
                      onClick={() =>
                        setCurrentImage(
                          (currentImage - 1 + listing.images.length) %
                            listing.images.length
                        )
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow-lg flex items-center justify-center hover:bg-white transition-colors"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() =>
                        setCurrentImage(
                          (currentImage + 1) % listing.images.length
                        )
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow-lg flex items-center justify-center hover:bg-white transition-colors"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}

                {/* Image dots */}
                {listing.images.length > 1 && (
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {listing.images.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentImage(i)}
                        className={`w-2.5 h-2.5 rounded-full transition-colors ${
                          i === currentImage
                            ? "bg-white"
                            : "bg-white/50 hover:bg-white/75"
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Thumbnail strip */}
              {listing.images.length > 1 && (
                <div className="flex gap-2 p-3">
                  {listing.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentImage(i)}
                      className={`w-20 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                        i === currentImage
                          ? "border-purdue-gold"
                          : "border-transparent hover:border-gray-300"
                      }`}
                    >
                      <img
                        src={img}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Main Info */}
            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <div className="flex items-center gap-2 mb-3">
                <span
                  className={`badge ${conditionColor(listing.condition)}`}
                >
                  {listing.condition}
                </span>
                <span className="badge bg-gray-100 text-gray-600">
                  <Tag className="h-3 w-3 mr-1" />
                  {listing.category}
                </span>
              </div>

              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                {listing.title}
              </h1>

              <div className="text-3xl font-bold text-purdue-black mb-4">
                {listing.price === 0 ? (
                  <span className="text-green-600">Free</span>
                ) : (
                  `$${listing.price}`
                )}
              </div>

              <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {listing.location}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {timeAgo(listing.createdAt)}
                </span>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                <button className="w-full btn-gold text-base">
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Message Seller
                </button>
                <div className="flex gap-3">
                  <button
                    onClick={() => setSaved(!saved)}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border-2 text-sm font-semibold transition-all ${
                      saved
                        ? "border-red-200 bg-red-50 text-red-600"
                        : "border-gray-200 text-gray-600 hover:border-gray-300"
                    }`}
                  >
                    <Heart
                      className={`h-4 w-4 ${saved ? "fill-red-500" : ""}`}
                    />
                    {saved ? "Saved" : "Save"}
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border-2 border-gray-200 text-sm font-semibold text-gray-600 hover:border-gray-300 transition-all">
                    <Share2 className="h-4 w-4" />
                    Share
                  </button>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <h3 className="font-semibold text-gray-900 mb-3">Description</h3>
              <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">
                {listing.description}
              </p>
            </div>

            {/* Seller Info */}
            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">
                About the Seller
              </h3>
              <div className="flex items-center gap-4">
                <img
                  src={listing.seller.avatar}
                  alt={listing.seller.name}
                  className="w-14 h-14 rounded-full bg-gray-100"
                />
                <div>
                  <div className="font-semibold text-gray-900">
                    {listing.seller.name}
                  </div>
                  <div className="text-sm text-gray-500">
                    {listing.seller.major} &middot; Class of{" "}
                    {listing.seller.graduationYear}
                  </div>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                    <span className="text-sm font-medium">
                      {listing.seller.rating}
                    </span>
                    <span className="text-sm text-gray-400">
                      &middot; {listing.seller.listingsCount} listings
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Safety Tip */}
            <div className="bg-gold-50 rounded-xl border border-gold-200 p-5">
              <div className="flex gap-3">
                <ShieldCheck className="h-5 w-5 text-purdue-old-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-purdue-black mb-1">
                    Safety Tip
                  </h4>
                  <p className="text-xs text-purdue-steel leading-relaxed">
                    Meet in well-lit, public campus locations like the PMU or
                    WALC lobby. Bring a friend and pay with cash or a secure
                    payment method.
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
