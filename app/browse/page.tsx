import Link from 'next/link'
import { Heart, ArrowLeft } from 'lucide-react'

const mockListings = [
  {
    id: 1,
    title: 'Premium Dog Food - 20lb Bag',
    price: 45.99,
    location: 'San Francisco, CA',
    image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400',
    category: 'Food & Treats',
  },
  {
    id: 2,
    title: 'Cat Scratching Post Tower',
    price: 89.99,
    location: 'Los Angeles, CA',
    image: 'https://images.unsplash.com/photo-1545249390-6bdfa286032f?w=400',
    category: 'Toys & Accessories',
  },
  {
    id: 3,
    title: 'Dog Training Sessions - 5 Pack',
    price: 150.00,
    location: 'Austin, TX',
    image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400',
    category: 'Training',
  },
  {
    id: 4,
    title: 'Luxury Pet Bed - Medium',
    price: 65.00,
    location: 'Seattle, WA',
    image: 'https://images.unsplash.com/photo-1611003228941-98852ba62227?w=400',
    category: 'Housing & Beds',
  },
  {
    id: 5,
    title: 'Pet Grooming Kit - Complete Set',
    price: 39.99,
    location: 'Denver, CO',
    image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400',
    category: 'Grooming',
  },
  {
    id: 6,
    title: 'Interactive Dog Toy Bundle',
    price: 29.99,
    location: 'Portland, OR',
    image: 'https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?w=400',
    category: 'Toys & Accessories',
  },
]

export default function BrowsePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/" className="flex items-center">
                <Heart className="h-8 w-8 text-brand-500" />
                <span className="ml-2 text-2xl font-bold text-gray-900">PawMart</span>
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/" className="text-gray-700 hover:text-brand-500 flex items-center">
                <ArrowLeft className="h-4 w-4 mr-1" />
                Back to Home
              </Link>
              <Link href="/sell" className="text-gray-700 hover:text-brand-500">Sell</Link>
              <Link href="/login" className="bg-brand-500 text-white px-4 py-2 rounded-lg hover:bg-brand-600">
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <div className="w-64 flex-shrink-0">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Filters</h3>

              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Category</h4>
                <div className="space-y-2">
                  {['All', 'Food & Treats', 'Toys & Accessories', 'Healthcare', 'Grooming', 'Training', 'Housing & Beds'].map((cat) => (
                    <label key={cat} className="flex items-center">
                      <input type="checkbox" className="mr-2" />
                      <span className="text-sm text-gray-600">{cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Price Range</h4>
                <div className="flex items-center space-x-2">
                  <input type="number" placeholder="Min" className="w-20 px-2 py-1 border rounded" />
                  <span>-</span>
                  <input type="number" placeholder="Max" className="w-20 px-2 py-1 border rounded" />
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">Location</h4>
                <input type="text" placeholder="City or ZIP" className="w-full px-3 py-2 border rounded" />
              </div>
            </div>
          </div>

          {/* Listings Grid */}
          <div className="flex-1">
            <div className="mb-6 flex justify-between items-center">
              <h1 className="text-2xl font-bold text-gray-900">Browse Listings</h1>
              <select className="px-4 py-2 border border-gray-300 rounded-lg">
                <option>Sort by: Newest</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Distance</option>
              </select>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {mockListings.map((listing) => (
                <Link
                  key={listing.id}
                  href={`/listing/${listing.id}`}
                  className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow overflow-hidden"
                >
                  <div className="aspect-square bg-gray-200">
                    <img
                      src={listing.image}
                      alt={listing.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-brand-500 font-medium mb-1">{listing.category}</p>
                    <h3 className="font-semibold text-gray-900 mb-2">{listing.title}</h3>
                    <div className="flex justify-between items-center">
                      <p className="text-xl font-bold text-brand-500">${listing.price}</p>
                      <p className="text-sm text-gray-500">{listing.location}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
