import Head from "next/head";

export default function Home() {
  return (
    <>
      <Head>
        <title>DealLock | No Lock. No Deal. No Payment.</title>
        <meta
          name="description"
          content="DealLock is a verified real estate brokerage platform where brokers get paid only after deal closure."
        />
      </Head>

      <nav className="flex justify-between items-center px-8 py-4 border-b">
        <div className="text-2xl font-bold text-blue-600">DealLock</div>
        <div className="space-x-6 text-sm font-medium">
          <a href="#how">How it Works</a>
          <a href="#brokers">For Brokers</a>
          <a href="#">Login</a>
          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Start a Deal
          </button>
        </div>
      </nav>

      <section className="text-center py-20 px-6">
        <h1 className="text-5xl font-bold leading-tight">
          No Lock. <span className="text-blue-600">No Deal.</span> No Payment.
        </h1>
        <p className="mt-6 text-gray-600 max-w-2xl mx-auto">
          Verified real estate deals where brokers and referrers
          get paid only after confirmed closure.
        </p>
        <div className="mt-8 space-x-4">
          <button className="bg-blue-600 text-white px-6 py-3 rounded text-lg">
            Find a Verified Property
          </button>
          <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded text-lg">
            List a Property
          </button>
        </div>
      </section>

      <section id="how" className="bg-gray-50 py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-12">
          How DealLock Works
        </h2>

        <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          <div className="bg-white p-6 rounded shadow-sm">
            <h3 className="font-semibold text-lg mb-2">Deal Lock</h3>
            <p className="text-sm text-gray-600">
              Digitally lock brokerage terms before any work begins.
            </p>
          </div>

          <div className="bg-white p-6 rounded shadow-sm">
            <h3 className="font-semibold text-lg mb-2">Escrow Protection</h3>
            <p className="text-sm text-gray-600">
              A small amount is safely held until the deal closes.
            </p>
          </div>

          <div className="bg-white p-6 rounded shadow-sm">
            <h3 className="font-semibold text-lg mb-2">Verified Closure</h3>
            <p className="text-sm text-gray-600">
              Agreement or registry confirms the transaction.
            </p>
          </div>

          <div className="bg-white p-6 rounded shadow-sm">
            <h3 className="font-semibold text-lg mb-2">Automatic Payout</h3>
            <p className="text-sm text-gray-600">
              Broker and referrer get paid instantly.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Refer a Property. Earn Automatically.
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto">
          Share a DealLock referral link. If the deal closes,
          your reward is paid automatically — no disputes.
        </p>
      </section>

      <section className="bg-gray-50 py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-12">
          Who is DealLock For?
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-white p-6 rounded shadow-sm">
            <h3 className="font-semibold text-lg mb-2">Buyers / Tenants</h3>
            <p className="text-sm text-gray-600">
              No fake listings. Refundable escrow. Full transparency.
            </p>
          </div>

          <div className="bg-white p-6 rounded shadow-sm">
            <h3 className="font-semibold text-lg mb-2">Owners / Landlords</h3>
            <p className="text-sm text-gray-600">
              Verified serious clients. Faster closure. One accountable broker.
            </p>
          </div>

          <div className="bg-white p-6 rounded shadow-sm">
            <h3 className="font-semibold text-lg mb-2">Brokers</h3>
            <p className="text-sm text-gray-600">
              No bypassing. Guaranteed payout. Proof-backed deals.
            </p>
          </div>
        </div>
      </section>

      <section className="text-center py-20 px-6">
        <h2 className="text-4xl font-bold mb-6">
          Ready to close deals the right way?
        </h2>
        <div className="space-x-4">
          <button className="bg-blue-600 text-white px-6 py-3 rounded text-lg">
            Start a Deal
          </button>
          <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded text-lg">
            Join as a Broker
          </button>
        </div>
      </section>

      <footer className="border-t py-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} DealLock. All rights reserved.
      </footer>
    </>
  );
}
