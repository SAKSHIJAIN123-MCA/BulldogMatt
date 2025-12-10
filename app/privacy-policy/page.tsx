import Link from "next/link";

export default async function PrivacyPolicyPage() {
  // API se dynamic data fetch
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/admin/privacypolicy`, {
    cache: "no-store"
  });
  const policies = await res.json();

  // Agar koi policy nhi hai
  if (!policies || policies.length === 0) {
    return (
      <main className="min-h-screen flex items-center justify-center text-white">
        <p>No Privacy Policy Found.</p>
      </main>
    );
  }

  // Hum latest policy show karenge
  const policy = policies[policies.length - 1];

  return (
    <main>
      {/* Header Section */}
      <section className="bg-gray-900 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/" className="text-blue-400 hover:text-cyan-500 mb-4 inline-block">
            ← Back to Home
          </Link>

          <h1 className="text-5xl font-extrabold text-white mt-8 mb-6">
            {policy.title}
          </h1>

          <p className="text-gray-400">Last updated: {new Date(policy.updatedAt).toDateString()}</p>
        </div>
      </section>

      {/* Dynamic Description Section */}
      <section className="py-20 bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div 
            className="space-y-8 text-gray-300"
            dangerouslySetInnerHTML={{ __html: policy.description }} 
          />
        </div>
      </section>
    </main>
  );
}
