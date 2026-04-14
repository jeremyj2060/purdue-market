import Link from "next/link";
import { MapPin, Clock, Tag } from "lucide-react";
import { Listing } from "@/lib/types";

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

export default function ListingCard({ listing }: { listing: Listing }) {
  return (
    <Link href={`/listings/${listing.id}`} className="group">
      <div className="card overflow-hidden">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
          <img
            src={listing.images[0]}
            alt={listing.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {listing.price === 0 && (
            <div className="absolute top-3 left-3 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
              Free
            </div>
          )}
          {listing.isFeatured && listing.price > 0 && (
            <div className="absolute top-3 left-3 bg-purdue-gold text-purdue-black px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
              Featured
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-semibold text-gray-900 line-clamp-1 group-hover:text-purdue-old-gold transition-colors">
              {listing.title}
            </h3>
            <span className="text-lg font-bold text-purdue-black shrink-0">
              {listing.price === 0 ? "Free" : `$${listing.price}`}
            </span>
          </div>

          <div className="flex items-center gap-3 mb-3">
            <span className={`badge ${conditionColor(listing.condition)}`}>
              {listing.condition}
            </span>
            <span className="badge bg-gray-100 text-gray-600">
              <Tag className="h-3 w-3 mr-1" />
              {listing.category}
            </span>
          </div>

          <div className="flex items-center justify-between text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              {listing.location}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {timeAgo(listing.createdAt)}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
