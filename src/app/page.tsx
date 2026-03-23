export default function Home() {
  return (
    <div className="min-h-screen bg-probill-dark">
      {/* Navigation */}
      <nav className="flex justify-between items-center px-8 py-6 border-b border-gray-800">
        <div className="text-2xl font-bold">
          <span className="text-probill-red">VO</span>
          <span>Force</span>
        </div>
        <div className="flex gap-4">
          <a href="/login" className="hover:text-probill-red transition">
            Login
          </a>
          <a href="/signup" className="btn-primary text-sm py-2 px-6">
            Sign Up
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="section-padding text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Africa's First
            <br />
            <span className="gradient-red bg-clip-text text-transparent">
              Voice Actors Invoicing Platform
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
            Professional invoicing, receipt management, and real-time profit & loss analysis. Designed specifically for voice actors.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/signup" className="btn-primary">
              Get Started Free
            </a>
            <a href="#features" className="btn-secondary">
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="section-padding bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Key Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Invoice Management",
                description:
                  "Create, send, and track invoices with automatic numbering and client records.",
              },
              {
                title: "Cost Tracking",
                description:
                  "Track service costs that automatically generate expenses for accurate P&L calculations.",
              },
              {
                title: "Profit & Loss Dashboard",
                description:
                  "Real-time insights into your revenue, expenses, and profitability metrics.",
              },
              {
                title: "Receipt Management",
                description:
                  "Log payments and mark invoices as paid with detailed payment records.",
              },
              {
                title: "Company Profile",
                description:
                  "Upload logo, company details, and manage your professional information.",
              },
              {
                title: "Email Integration",
                description:
                  "Send invoices and receipts directly to clients via email with one click.",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="p-6 bg-gray-800 rounded-lg border border-gray-700 hover:border-probill-red transition"
              >
                <h3 className="text-xl font-bold mb-3 text-probill-red">
                  {feature.title}
                </h3>
                <p className="text-gray-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding text-center gradient-red">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold mb-6">Ready to Start?</h2>
          <p className="text-lg mb-8 text-red-100">
            Join thousands of voice actors managing their invoices professionally.
          </p>
          <a
            href="/signup"
            className="inline-block bg-black text-probill-red font-bold py-4 px-12 rounded-lg hover:bg-gray-900 transition"
          >
            Sign Up Now - It's Free
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 px-8 py-12 text-center text-gray-500">
        <p>© 2024 VO Force ProBill. All rights reserved.</p>
        <p className="text-sm mt-4">
          Africa's First Voice Actors Invoicing Platform
        </p>
      </footer>
    </div>
  );
}
