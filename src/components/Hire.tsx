import React from "react";

export default function HireWithUsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-white to-rose-50 text-gray-900">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Hero */}
        <section className="text-center">
          <span className="inline-flex items-center rounded-full bg-rose-100 px-4 py-1 text-sm font-medium text-rose-700">
            Join ShaadiMarket
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
            Build the future of weddings with us
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-gray-600 sm:text-lg">
            ShaadiMarket is growing fast, and we are looking for passionate people
            who want to build something meaningful. If you are a builder, dreamer,
            creator, or leader, we would love to connect with you.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#team"
              className="rounded-full bg-rose-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-rose-700"
            >
              Hire a Team
            </a>
            <a
              href="#cofounder"
              className="rounded-full border border-rose-300 bg-white px-6 py-3 text-sm font-semibold text-rose-700 transition hover:bg-rose-50"
            >
              Become a Co-founder
            </a>
          </div>
        </section>

        {/* Why work with us */}
        <section className="mt-16 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
            <h3 className="text-lg font-semibold">Real impact</h3>
            <p className="mt-2 text-sm leading-6 text-gray-600">
              Help couples, families, vendors, and wedding businesses connect in one
              trusted platform.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
            <h3 className="text-lg font-semibold">Fast growth</h3>
            <p className="mt-2 text-sm leading-6 text-gray-600">
              Join an early-stage startup where your work directly shapes product,
              brand, and business growth.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
            <h3 className="text-lg font-semibold">Long-term vision</h3>
            <p className="mt-2 text-sm leading-6 text-gray-600">
              We are building a strong wedding marketplace with a clear mission and
              a scalable future.
            </p>
          </div>
        </section>

        {/* Hire a Team */}
        <section id="team" className="mt-20">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold">Hire a Team</h2>
            <p className="mx-auto mt-3 max-w-2xl text-gray-600">
              We are looking for talented people who can help us grow ShaadiMarket
              across product, design, marketing, technology, and operations.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-gray-100">
              <h3 className="text-xl font-semibold">Who we are hiring</h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-gray-700">
                <li>• React / Next.js Developers</li>
                <li>• UI/UX Designers</li>
                <li>• Digital Marketing Experts</li>
                <li>• Business Development Executives</li>
                <li>• Content Creators & Social Media Managers</li>
                <li>• Sales, Support, and Operations Team</li>
              </ul>
            </div>

            <div className="rounded-3xl bg-rose-600 p-8 text-white shadow-lg">
              <h3 className="text-xl font-semibold">Why join our team?</h3>
              <p className="mt-4 text-sm leading-6 text-rose-100">
                Work with a growing wedding-tech brand, take ownership, learn fast,
                and build a product that serves a real market. We value ideas,
                execution, honesty, and long-term commitment.
              </p>
              <div className="mt-6 rounded-2xl bg-white/10 p-5">
                <p className="text-sm font-medium">Contact us to work with ShaadiMarket</p>
                <p className="mt-2 text-sm">Phone: 7667845540</p>
                <p className="text-sm">Email: afjalhsn85@gmail.com</p>
              </div>
            </div>
          </div>
        </section>

        {/* Co-founder */}
        <section id="cofounder" className="mt-20">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold">Become a Co-founder</h2>
            <p className="mx-auto mt-3 max-w-2xl text-gray-600">
              We are open to meeting a co-founder who believes in the vision of
              ShaadiMarket and wants to build the company together from the ground up.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-gray-100">
              <h3 className="text-xl font-semibold">What we are looking for</h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-gray-700">
                <li>• Strong product and business mindset</li>
                <li>• Interest in startups and marketplaces</li>
                <li>• Ability to take ownership and solve problems</li>
                <li>• Passion for weddings, trust, and growth</li>
                <li>• Willingness to build for the long term</li>
              </ul>
            </div>

            <div className="rounded-3xl border border-rose-200 bg-rose-50 p-8">
              <h3 className="text-xl font-semibold text-rose-900">Co-founder message</h3>
              <p className="mt-4 text-sm leading-6 text-rose-800">
                ShaadiMarket is not just a project. It is a mission to make wedding
                discovery, vendor connections, and planning easier for everyone.
                If you want to build a strong company with vision, energy, and
                commitment, let’s connect.
              </p>
              <div className="mt-6 space-y-2 text-sm text-rose-900">
                <p><strong>Phone:</strong> 7667845540</p>
                <p><strong>Email:</strong> afjalhsn85@gmail.com</p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="mt-20 rounded-3xl bg-gray-900 px-6 py-12 text-center text-white sm:px-10">
          <h2 className="text-3xl font-bold">Let’s build ShaadiMarket together</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-gray-300 sm:text-base">
            If you are interested in joining our team or becoming a co-founder,
            reach out today. We are excited to meet people who are ready to create,
            grow, and lead.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="tel:7667845540"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-gray-900 transition hover:bg-gray-100"
            >
              Call Now
            </a>
            <a
              href="mailto:afjalhsn85@gmail.com"
              className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Send Email
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}