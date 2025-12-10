import Link from "next/link";

async function getTerms() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/admin/termsandconditions`, {
    cache: "no-store",
  });

  if (!res.ok) throw new Error("Failed to fetch terms and conditions");
  return res.json(); // This returns an array
}

export default async function TermsAndConditionsPage() {
  const data = await getTerms();
  const latest = Array.isArray(data) && data.length > 0 ? data[0] : null;

  return (
    <main>
      <section className="bg-gray-900 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="text-blue-400 hover:text-cyan-500 mb-4 inline-block"
          >
            ← Back to Home
          </Link>

          <h1 className="text-5xl font-extrabold text-white mt-8 mb-6">
            {latest?.title || "Terms & Conditions"}
          </h1>

          <p className="text-gray-400">
            Last updated:{" "}
            {latest?.updatedAt ? new Date(latest.updatedAt).toDateString() : "N/A"}
          </p>
        </div>
      </section>

      <section className="py-20 bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {latest?.description && (
            <div
              className="space-y-6 text-gray-300 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: latest.description }}
            />
          )}
        </div>
      </section>
    </main>
  );
}
