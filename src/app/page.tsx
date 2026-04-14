import Link from "next/link";
import { ArrowRight, ShieldCheck, Zap, Users, TrendingUp } from "lucide-react";
import ListingCard from "@/components/ListingCard";
import CategoryCard from "@/components/CategoryCard";
import { getFeaturedListings, categories } from "@/lib/data";

export default function HomePage() {
  const featured = getFeaturedListings();

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-purdue-black overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-br from-purdue-gold/20 to-transparent" />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 25% 25%, rgba(207,185,145,0.15) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(207,185,145,0.1) 0%, transparent 50%)",
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-purdue-gold/10 border border-purdue-gold/20 rounded-full px-4 py-1.5 mb-6">
              <TrendingUp className="h-4 w-4 text-purdue-gold" />
              <span className="text-purdue-gold text-sm font-medium">
                Graduation season is here — 200+ new listings this week
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
              The Marketplace for{" "}
              <span className="text-purdue-gold">Boilermakers</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-2xl leading-relaxed">
              Graduating and need to sell your stuff? Just moved in and need to
              furnish your place? BoilerMarket connects Purdue students to buy
              and sell everything from furniture to textbooks.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/listings" className="btn-gold text-base">
                Browse Listings
                <ArrowRight className="h-5 w-5 ml-2" />
              </Link>
              <Link href="/sell" className="btn-outline border-purdue-gold text-purdue-gold hover:bg-purdue-gold hover:text-purdue-black text-base">
                Sell Your Stuff
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-gold-50 border-b border-gold-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-2xl font-bold text-purdue-black">500+</div>
              <div className="text-sm text-purdue-steel">Active Listings</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purdue-black">1,200+</div>
              <div className="text-sm text-purdue-steel">Items Sold</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purdue-black">800+</div>
              <div className="text-sm text-purdue-steel">Students</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purdue-black">$45K+</div>
              <div className="text-sm text-purdue-steel">Saved by Students</div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Shop by Category
            </h2>
            <p className="text-gray-500 mt-1">Find exactly what you need</p>
          </div>
          <Link
            href="/listings"
            className="hidden sm:flex items-center gap-1 text-sm font-medium text-purdue-old-gold hover:text-purdue-gold transition-colors"
          >
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-3">
          {categories.map((cat) => (
            <CategoryCard
              key={cat.name}
              name={cat.name}
              icon={cat.icon}
              count={cat.count}
            />
          ))}
        </div>
      </section>

      {/* Featured Listings */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                Featured Listings
              </h2>
              <p className="text-gray-500 mt-1">
                Hand-picked deals from fellow Boilermakers
              </p>
            </div>
            <Link
              href="/listings"
              className="hidden sm:flex items-center gap-1 text-sm font-medium text-purdue-old-gold hover:text-purdue-gold transition-colors"
            >
              See all listings <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link href="/listings" className="btn-outline text-sm">
              See all listings <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            How It Works
          </h2>
          <p className="text-gray-500 mt-2">
            Simple, safe, and built for the Purdue community
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-gold-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Zap className="h-8 w-8 text-purdue-old-gold" />
            </div>
            <h3 className="text-lg font-semibold mb-2">List in Seconds</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Snap a photo, set a price, and your listing is live. Reach
              hundreds of Purdue students instantly.
            </p>
          </div>
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-gold-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Users className="h-8 w-8 text-purdue-old-gold" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Connect Locally</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Message buyers and sellers directly. Meet on campus for easy,
              in-person exchanges.
            </p>
          </div>
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-gold-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <ShieldCheck className="h-8 w-8 text-purdue-old-gold" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Stay Safe</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Purdue-only community with verified student profiles. Meet at
              well-lit, public campus locations.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-purdue-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Ready to sell your stuff before you leave campus?
          </h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            Don&apos;t let your belongings go to waste. Give them a second life
            with a fellow Boilermaker.
          </p>
          <Link href="/sell" className="btn-gold text-base">
            Start Selling Now
            <ArrowRight className="h-5 w-5 ml-2" />
          </Link>
        </div>
      </section>
    </div>
  );
}
