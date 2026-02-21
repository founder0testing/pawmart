import Link from 'next/link'
import { Heart, ShoppingBag, Users, Search } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Heart className="h-8 w-8 text-brand-500" />
              <span className="ml-2 text-2xl font-bold text-gray-900">PawMart</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/browse" className="text-gray-700 hover:text-brand-500">Browse</Link>
              <Link href="/sell" className="text-gray-700 hover:text-brand-500">Sell</Link>
              <Link href="/login" className="bg-brand-500 text-white px-4 py-2 rounded-lg hover:bg-brand-600">
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="bg-gradient-to-b from-brand-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-5xl font-extrabold text-gray-900 mb-6">
              Everything Your Pet Needs,
              <span className="text-brand-500"> All in One Place</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Connect with trusted pet owners and sellers. Buy and sell pet supplies,
              find grooming services, or adopt your next furry friend.
            </p>
            <div className="flex justify-center space-x-4">
              <Link
                href="/browse"
                className="bg-brand-500 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-brand-600"
              >
                Start Shopping
              </Link>
              <Link
                href="/sell"
                className="bg-white text-brand-500 border-2 border-brand-500 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-brand-50"
              >
                Start Selling
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="max-w-3xl mx-auto px-4 -mt-8">
        <div className="bg-white rounded-lg shadow-lg p-4 border border-gray-200">
          <div className="flex items-center">
            <Search className="h-5 w-5 text-gray-400 mr-3" />
            <input
              type="text"
              placeholder="Search for pet supplies, services, or breeds..."
              className="flex-1 outline-none text-gray-700"
            />
            <button className="bg-brand-500 text-white px-6 py-2 rounded-lg hover:bg-brand-600">
              Search
            </button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Why Pet Owners Love PawMart
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <div className="bg-brand-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="h-8 w-8 text-brand-500" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Safe Transactions</h3>
            <p className="text-gray-600">
              Buyer protection and secure payments on every purchase. Shop with confidence.
            </p>
          </div>
          <div className="text-center p-6">
            <div className="bg-brand-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Users className="h-8 w-8 text-brand-500" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Trusted Community</h3>
            <p className="text-gray-600">
              Connect with verified sellers and passionate pet owners in your area.
            </p>
          </div>
          <div className="text-center p-6">
            <div className="bg-brand-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Heart className="h-8 w-8 text-brand-500" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Pet-First Focus</h3>
            <p className="text-gray-600">
              Every listing is reviewed to ensure quality and safety for your beloved pets.
            </p>
          </div>
        </div>
      </div>

      {/* Categories Section */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Popular Categories
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Food & Treats', 'Toys & Accessories', 'Healthcare', 'Grooming',
              'Training', 'Adoption', 'Pet Services', 'Housing & Beds'].map((category) => (
              <Link
                key={category}
                href={`/browse?category=${category.toLowerCase().replace(/\s/g, '-')}`}
                className="bg-white p-6 rounded-lg text-center hover:shadow-lg transition-shadow border border-gray-200"
              >
                <p className="font-semibold text-gray-900">{category}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-brand-500 text-white py-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold mb-4">Ready to Join the PawMart Community?</h2>
          <p className="text-xl mb-8 text-brand-100">
            Thousands of pet owners trust PawMart every day. Start buying or selling today.
          </p>
          <Link
            href="/signup"
            className="bg-white text-brand-500 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-brand-50 inline-block"
          >
            Create Free Account
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Heart className="h-6 w-6 text-brand-500" />
                <span className="ml-2 text-xl font-bold text-white">PawMart</span>
              </div>
              <p className="text-sm">Making pet care accessible for everyone.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Marketplace</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/browse">Browse Listings</Link></li>
                <li><Link href="/sell">Sell Items</Link></li>
                <li><Link href="/services">Pet Services</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/help">Help Center</Link></li>
                <li><Link href="/safety">Safety Tips</Link></li>
                <li><Link href="/contact">Contact Us</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/about">About Us</Link></li>
                <li><Link href="/terms">Terms of Service</Link></li>
                <li><Link href="/privacy">Privacy Policy</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
            <p>&copy; 2024 PawMart. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
