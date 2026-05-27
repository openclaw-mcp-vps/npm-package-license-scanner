export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-24">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          For teams shipping proprietary software
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Detect Risky Licenses in Your{" "}
          <span className="text-[#58a6ff]">npm Dependencies</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Upload your <code className="bg-[#161b22] px-1 rounded text-[#58a6ff]">package.json</code> and instantly see which dependencies carry GPL, AGPL, or other copyleft licenses that could put your codebase at legal risk.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Start Scanning — $12/mo
        </a>
        <p className="mt-3 text-sm text-[#8b949e]">Cancel anytime. No credit card required for free scan.</p>

        <div className="mt-14 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-3 h-3 rounded-full bg-[#f85149] inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-[#e3b341] inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-[#3fb950] inline-block"></span>
            <span className="ml-2 text-xs text-[#8b949e]">license-report.json</span>
          </div>
          <pre className="text-sm text-[#c9d1d9] overflow-x-auto">{`{
  "summary": { "total": 142, "risky": 3, "safe": 139 },
  "risky": [
    { "package": "some-lib@2.1.0",  "license": "GPL-3.0",  "risk": "HIGH" },
    { "package": "another@1.0.4",   "license": "AGPL-3.0", "risk": "HIGH" },
    { "package": "copyleft@0.9.1",  "license": "LGPL-2.1", "risk": "MEDIUM" }
  ]
}`}</pre>
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-wide mb-2">Pro</div>
          <div className="text-4xl font-bold text-white mb-1">$12<span className="text-lg font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to stay legally safe</p>
          <ul className="space-y-3 mb-8 text-sm">
            {[
              "Unlimited package.json scans",
              "Full dependency tree analysis",
              "Risk level classification (HIGH / MEDIUM / LOW)",
              "CI/CD webhook integration",
              "Team dashboard & history",
              "Email alerts on new risky deps",
              "Priority support"
            ].map((f) => (
              <li key={f} className="flex items-start gap-2">
                <span className="text-[#3fb950] mt-0.5">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Which licenses are flagged as risky?</h3>
            <p className="text-[#8b949e] text-sm">We flag GPL-2.0, GPL-3.0, AGPL-3.0, LGPL-2.1, LGPL-3.0, EUPL, and other strong or weak copyleft licenses that may require you to open-source your proprietary code.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does the CI/CD integration work?</h3>
            <p className="text-[#8b949e] text-sm">Pro subscribers get a unique webhook URL. Add it to your GitHub Actions, GitLab CI, or any pipeline to automatically scan on every pull request and fail the build if high-risk licenses are detected.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Do you store my package.json files?</h3>
            <p className="text-[#8b949e] text-sm">Files are processed in memory and discarded immediately after the scan. We only store the resulting license report, never your raw dependency files.</p>
          </div>
        </div>
      </section>

      <footer className="text-center text-xs text-[#8b949e] border-t border-[#30363d] pt-8">
        &copy; {new Date().getFullYear()} npm License Scanner. Built for teams who ship proprietary software.
      </footer>
    </main>
  );
}
