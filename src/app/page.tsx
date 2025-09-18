export default function Home() {
  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="text-3xl font-bold mb-2">Flagship</h1>
      <p className="text-gray-600 mb-6">Feature Flags as a Service — open source starter.</p>
      <ol className="list-decimal ml-5 space-y-2">
        <li>Run <code>npm run seed</code> to create a demo org/project/env/flag.</li>
        <li>Call <code>/api/publish</code> with the demo environment to publish a snapshot.</li>
        <li>Use the SDK to evaluate <code>new-onboarding</code> for a user.</li>
      </ol>
      <p className="mt-6">
        <a href="/dashboard" className="underline text-blue-600">Go to dashboard →</a>
      </p>
    </main>
  );
}
