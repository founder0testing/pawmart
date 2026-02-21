import Link from 'next/link'
import { Heart, ArrowLeft, Upload } from 'lucide-react'

export default function SellPage() {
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
              <Link href="/browse" className="text-gray-700 hover:text-brand-500">Browse</Link>
              <Link href="/login" className="bg-brand-500 text-white px-4 py-2 rounded-lg hover:bg-brand-600">
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Create a Listing</h1>
          <p className="text-gray-600 mb-8">Share what you're selling with the PawMart community</p>

          <form className="space-y-6">
            {/* Photos */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Photos *
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-brand-500 transition-colors cursor-pointer">
                <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-2">Click to upload or drag and drop</p>
                <p className="text-sm text-gray-500">PNG, JPG up to 10MB (up to 5 photos)</p>
              </div>
            </div>

            {/* Title */}
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                Title *
              </label>
              <input
                type="text"
                id="title"
                placeholder="e.g., Premium Dog Food - Organic Chicken Flavor"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              />
            </div>

            {/* Category */}
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                Category *
              </label>
              <select
                id="category"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              >
                <option value="">Select a category</option>
                <option>Food & Treats</option>
                <option>Toys & Accessories</option>
                <option>Healthcare</option>
                <option>Grooming</option>
                <option>Training</option>
                <option>Adoption</option>
                <option>Pet Services</option>
                <option>Housing & Beds</option>
              </select>
            </div>

            {/* Price */}
            <div>
              <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-2">
                Price *
              </label>
              <div className="relative">
                <span className="absolute left-4 top-3 text-gray-500">$</span>
                <input
                  type="number"
                  id="price"
                  placeholder="0.00"
                  step="0.01"
                  className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Condition */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Condition *
              </label>
              <div className="grid grid-cols-3 gap-3">
                {['New', 'Like New', 'Used'].map((condition) => (
                  <label
                    key={condition}
                    className="flex items-center justify-center px-4 py-3 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-brand-500"
                  >
                    <input type="radio" name="condition" value={condition} className="mr-2" />
                    <span>{condition}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                Description *
              </label>
              <textarea
                id="description"
                rows={6}
                placeholder="Describe your item in detail. Include brand, size, condition, and any other relevant information..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              />
            </div>

            {/* Location */}
            <div>
              <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
                Location *
              </label>
              <input
                type="text"
                id="location"
                placeholder="City, State"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              />
            </div>

            {/* Shipping */}
            <div>
              <label className="flex items-center">
                <input type="checkbox" className="mr-2" />
                <span className="text-sm text-gray-700">I offer shipping</span>
              </label>
            </div>

            {/* Submit Button */}
            <div className="flex space-x-4 pt-4">
              <button
                type="submit"
                className="flex-1 bg-brand-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-brand-600 transition-colors"
              >
                Publish Listing
              </button>
              <button
                type="button"
                className="px-6 py-3 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Save Draft
              </button>
            </div>
          </form>
        </div>

        {/* Tips Section */}
        <div className="mt-8 bg-brand-50 border border-brand-200 rounded-lg p-6">
          <h3 className="font-semibold text-brand-900 mb-3">Tips for a Great Listing</h3>
          <ul className="space-y-2 text-sm text-brand-800">
            <li>✓ Use clear, well-lit photos from multiple angles</li>
            <li>✓ Write a detailed, honest description</li>
            <li>✓ Price competitively by checking similar listings</li>
            <li>✓ Respond quickly to buyer questions</li>
            <li>✓ Be transparent about any flaws or issues</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
