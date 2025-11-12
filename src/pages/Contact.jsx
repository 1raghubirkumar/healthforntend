const Contact = () => (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
    <section className="py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-600">Contact Us</h1>
        <p className="text-gray-700 text-lg mb-8">Have questions about Health Sync? Our team is here to help.</p>
        <div className="bg-white border rounded-lg p-6">
          <form className="grid gap-4">
            <div>
              <label className="form-label" htmlFor="name">Name</label>
              <input id="name" className="form-input" placeholder="Your full name" />
            </div>
            <div>
              <label className="form-label" htmlFor="email">Email</label>
              <input id="email" type="email" className="form-input" placeholder="you@example.com" />
            </div>
            <div>
              <label className="form-label" htmlFor="message">Message</label>
              <textarea id="message" className="form-textarea" placeholder="How can we help?" />
            </div>
            <button type="button" className="btn btn--primary w-full">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  </div>
)

export default Contact