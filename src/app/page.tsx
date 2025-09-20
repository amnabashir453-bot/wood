"use client";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-pink-50 via-white to-pink-100 text-gray-800 font-sans">
      {/* Navbar */}
      <header className="flex justify-between items-center px-10 py-6 bg-white shadow-md sticky top-0 z-50">
        <h1 className="text-3xl font-extrabold tracking-wide text-pink-600">
          Dressify
        </h1>
        <nav className="flex gap-8 text-lg font-medium">
          <a href="#home" className="hover:text-pink-500">Home</a>
          <a href="#collection" className="hover:text-pink-500">Collection</a>
          <a href="#trending" className="hover:text-pink-500">Trending</a>
          <a href="#about" className="hover:text-pink-500">About</a>
          <a href="#contact" className="hover:text-pink-500">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="flex flex-col md:flex-row items-center justify-between px-10 py-20 bg-gradient-to-r from-pink-200 via-pink-100 to-white"
      >
        <div className="max-w-xl">
          <h2 className="text-5xl md:text-6xl font-extrabold leading-tight text-gray-900 mb-6">
            Find Your Perfect <span className="text-pink-600">Style</span>
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Discover the latest trends in women’s and men’s fashion. Shop
            dresses, casual wear, party outfits, and much more—all at one place.
          </p>
          <button className="px-8 py-3 bg-pink-600 text-white rounded-full font-semibold text-lg shadow-lg hover:bg-pink-500 transition">
            Shop Now
          </button>
        </div>
        <div className="mt-10 md:mt-0">
          <img
            src="/hero-dress.jpg"
            alt="Fashion Model"
            className="rounded-2xl shadow-lg w-[400px] md:w-[500px]"
          />
        </div>
      </section>

      {/* Featured Collection */}
      <section id="collection" className="px-10 py-20 bg-white">
        <h3 className="text-4xl font-bold text-center mb-12 text-gray-900">
          Featured Collection
        </h3>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
          <div className="bg-pink-50 p-6 rounded-xl shadow hover:shadow-lg">
            <img src="/dress1.jpg" alt="Dress 1" className="rounded-lg mb-4" />
            <h4 className="text-xl font-semibold">Summer Floral Dress</h4>
            <p className="text-gray-600">PKR 3,500</p>
          </div>
          <div className="bg-pink-50 p-6 rounded-xl shadow hover:shadow-lg">
            <img src="/dress2.jpg" alt="Dress 2" className="rounded-lg mb-4" />
            <h4 className="text-xl font-semibold">Elegant Evening Gown</h4>
            <p className="text-gray-600">PKR 7,800</p>
          </div>
          <div className="bg-pink-50 p-6 rounded-xl shadow hover:shadow-lg">
            <img src="/dress3.jpg" alt="Dress 3" className="rounded-lg mb-4" />
            <h4 className="text-xl font-semibold">Casual Denim Dress</h4>
            <p className="text-gray-600">PKR 4,200</p>
          </div>
          <div className="bg-pink-50 p-6 rounded-xl shadow hover:shadow-lg">
            <img src="/dress4.jpg" alt="Dress 4" className="rounded-lg mb-4" />
            <h4 className="text-xl font-semibold">Classic Black Dress</h4>
            <p className="text-gray-600">PKR 6,000</p>
          </div>
        </div>
      </section>

      {/* Trending Section */}
      <section id="trending" className="px-10 py-20 bg-gradient-to-r from-pink-100 via-white to-pink-50">
        <h3 className="text-4xl font-bold text-center mb-12 text-gray-900">
          Trending Now
        </h3>
        <div className="grid md:grid-cols-2 gap-10">
          <div className="flex flex-col justify-center">
            <h4 className="text-3xl font-bold mb-4 text-pink-700">
              Autumn Collection 2025
            </h4>
            <p className="text-gray-700 mb-6">
              Refresh your wardrobe with cozy sweaters, stylish jackets, and
              bold colors perfect for this season. Get the hottest looks
              straight from the runway to your wardrobe.
            </p>
            <button className="px-6 py-3 bg-pink-600 text-white rounded-full font-semibold hover:bg-pink-500 transition w-fit">
              Explore Collection
            </button>
          </div>
          <img
            src="/trending-dress.jpg"
            alt="Trending Fashion"
            className="rounded-2xl shadow-lg"
          />
        </div>
      </section>

      {/* About Us */}
      <section id="about" className="px-10 py-20 bg-white text-center">
        <h3 className="text-4xl font-bold mb-8 text-gray-900">About Us</h3>
        <p className="max-w-3xl mx-auto text-lg text-gray-700">
          At <span className="font-semibold text-pink-600">Dressify</span>, we
          believe fashion is not just clothing—it’s a lifestyle. Our mission is
          to provide trendy, affordable, and premium quality outfits for every
          occasion. From casual wear to luxury dresses, we bring the best for
          you.
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-10 py-20 bg-gradient-to-r from-pink-200 to-pink-100 text-center">
        <h3 className="text-4xl font-bold mb-8 text-gray-900">Contact Us</h3>
        <p className="mb-4">📍 Lahore, Pakistan</p>
        <p className="mb-4">📧 support@dressify.com</p>
        <p>📞 +92 300 9876543</p>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 bg-gray-900 text-gray-400">
        © 2025 Dressify. All Rights Reserved.
      </footer>
    </main>
  );
}
