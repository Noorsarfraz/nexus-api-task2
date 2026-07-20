import React, { useState, useRef, useEffect } from 'react';

// Shared Components Mocking (Assume imported from components directory)
const Navbar = () => (
  <header className="fixed top-0 left-0 right-0 z-50 bg-slate-950/70 backdrop-blur-md border-b border-slate-800/80 px-6 py-4">
    <div className="max-w-7xl mx-auto flex items-center justify-between">
      <div className="flex items-center gap-3 cursor-pointer group">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 via-indigo-600 to-purple-600 flex items-center justify-center font-black text-white text-lg shadow-lg shadow-indigo-500/30 group-hover:scale-105 transition-transform duration-300">
          N
        </div>
        <span className="text-xl font-black text-white tracking-tight">
          Nexus<span className="text-indigo-500">AI</span>
        </span>
      </div>

      <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
        <a href="#metrics" className="hover:text-white transition-colors">Metrics</a>
        <a href="#features" className="hover:text-white transition-colors">Features</a>
        <a href="#about" className="hover:text-white transition-colors">About</a>
        <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
        <a href="#contact" className="hover:text-white transition-colors">Contact</a>
      </nav>

      <div className="flex items-center gap-4">
        <button className="text-sm font-semibold text-slate-400 hover:text-white transition-colors cursor-pointer">
          Sign in
        </button>
        <button className="relative group overflow-hidden bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition-all duration-300 shadow-lg shadow-indigo-500/20 active:scale-95 cursor-pointer">
          Launch Console
        </button>
      </div>
    </div>
  </header>
);

const MetricCard = ({ title, value, trend, isPositive, subtext }) => (
  <div className="p-6 bg-slate-900/60 rounded-2xl border border-slate-800/80 hover:border-indigo-500/40 transition-all duration-300 shadow-xl group">
    <div className="text-xs text-slate-400 font-medium uppercase tracking-wider group-hover:text-slate-300 transition-colors">
      {title}
    </div>
    <div className="text-3xl font-black text-white mt-2 tracking-tight">{value}</div>
    <div className={`text-xs ${isPositive ? 'text-emerald-400' : 'text-rose-400'} mt-3 font-medium flex items-center gap-1.5`}>
      <span>{trend}</span>
      <span className="text-slate-500 font-normal">{subtext}</span>
    </div>
  </div>
);

export default function App() {
  const [isYearly, setIsYearly] = useState(false);

  // Dynamic Telemetry Data
  const [analyticsData] = useState([
    { id: "rev", title: "Total Revenue API", value: "$84,259.00", trend: "↑ +14.2%", isPositive: true, subtext: "vs last month" },
    { id: "usr", title: "Active Nodes", value: "32,481", trend: "↑ +22.8%", isPositive: true, subtext: "real-time sync" },
    { id: "cvr", title: "API Latency", value: "14ms", trend: "↓ -4.1%", isPositive: false, subtext: "optimized rate" },
  ]);

  const [featuresList] = useState([
    { icon: "⚡", title: "Predictive Analytics Architecture", desc: "Advanced algorithmic data indexing structures mapping complex consumer cohorts up to 3 quarters ahead.", premium: true },
    { icon: "🔒", title: "End-to-End Cryptography", desc: "Bank-grade protocol tokens keeping client configuration layers securely containerized and isolated.", premium: false },
    { icon: "🌐", title: "Dynamic Webhook Streaming", desc: "Low-latency streaming channels delivering instantaneous events straight to your application core.", premium: false }
  ]);

  // Chatbot State & Auto-scroll logic
  const [messages, setMessages] = useState([
    { id: 1, text: "System initialized. Dynamic node stream active. Ask me anything about your platform telemetry.", isBot: true }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Form State Logic
  const [contactForm, setContactForm] = useState({ clientName: '', endpointEmail: '', queryPayload: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { id: Date.now(), text: input, isBot: false };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const botReplies = [
        "Telemetry sync complete. Vector nodes running at 14ms baseline latency.",
        "Security layers verification: All containerized proxy protocol blocks are isolated.",
        "Revenue ingestion stream optimized. Sub-node pipeline processing matches targets.",
        "Query executed. Application core streaming live events via active webhooks."
      ];
      const randomReply = botReplies[Math.floor(Math.random() * botReplies.length)];
      setMessages((prev) => [...prev, { id: Date.now(), text: randomReply, isBot: true }]);
      setIsTyping(false);
    }, 1000);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.clientName || !contactForm.endpointEmail) return;
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setContactForm({ clientName: '', endpointEmail: '', queryPayload: '' });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-slate-950 pt-24 text-slate-200 selection:bg-indigo-500/30 selection:text-white antialiased font-sans">
      <Navbar />

      <main>
        {/* HERO SECTION */}
        <section className="relative max-w-7xl mx-auto px-6 pt-16 pb-24 text-center flex flex-col items-center justify-center overflow-hidden">
          {/* Subtle Grid Backdrop */}
          <div className="absolute inset-0 -z-10 h-full w-full bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_20%,#000_80%,transparent_100%)]"></div>

          {/* Ambient Lighting Glowing Halos */}
          <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 h-[450px] w-full max-w-5xl bg-gradient-to-r from-indigo-500/15 via-purple-500/10 to-transparent blur-[120px] pointer-events-none"></div>

          {/* Platform Tag Badge */}
          <div className="inline-flex items-center gap-2.5 bg-slate-900/80 backdrop-blur-xl text-slate-300 px-4 py-1.5 rounded-full text-xs font-medium mb-8 border border-slate-800 tracking-wide hover:border-indigo-500/40 transition-all duration-300 shadow-xl cursor-default">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            <span className="bg-gradient-to-r from-slate-100 to-slate-300 bg-clip-text text-transparent">Nexus Terminal</span>
            <span className="text-[10px] bg-indigo-500/20 text-indigo-400 px-2 py-0.5 rounded-full font-mono font-semibold border border-indigo-500/20">v4.2</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight max-w-5xl leading-[1.1] text-white">
            Architect your metrics in <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">real-time</span> with AI nodes.
          </h1>

          <p className="mt-6 text-base sm:text-lg md:text-xl text-slate-400 max-w-2xl leading-relaxed">
            Eliminate database latency bottlenecks. Link production servers in seconds and let autonomous intelligence structure clean data maps natively.
          </p>

          {/* Hero Action Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center z-10">
            <button className="px-8 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm rounded-xl transition-all shadow-lg shadow-indigo-600/25 active:scale-95 cursor-pointer">
              Initialize Core App
            </button>
            <button className="px-8 py-3.5 bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-slate-800 font-semibold text-sm rounded-xl transition-all active:scale-95 cursor-pointer">
              Inspect API Blueprint
            </button>
          </div>

          {/* Interactive Live Dashboard Terminal */}
          <div id="metrics" className="relative mt-20 w-full max-w-6xl rounded-3xl border border-slate-800/80 bg-slate-950/60 p-3 shadow-2xl group">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500 opacity-15 blur group-hover:opacity-25 transition-opacity duration-500"></div>

            <div className="w-full bg-slate-900/90 border border-slate-800/80 rounded-2xl p-6 sm:p-8 flex flex-col gap-8 text-left relative z-10 backdrop-blur-2xl">
              {/* Window Controls */}
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
                <div className="flex gap-2">
                  <span className="w-3 h-3 bg-rose-500/80 rounded-full"></span>
                  <span className="w-3 h-3 bg-amber-500/80 rounded-full"></span>
                  <span className="w-3 h-3 bg-emerald-500/80 rounded-full"></span>
                </div>
                <div className="text-xs font-mono text-slate-400 bg-slate-950/80 px-4 py-1 rounded-full border border-slate-800">
                  terminal-node-stream.json
                </div>
                <div className="w-12"></div>
              </div>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {analyticsData.map((node) => (
                  <MetricCard key={node.id} {...node} />
                ))}
              </div>

              {/* Live Equalizer Visualizer */}
              <div className="h-28 w-full bg-slate-950/80 rounded-2xl border border-slate-800/80 p-5 flex items-end gap-1.5 overflow-hidden">
                {Array.from({ length: 48 }).map((_, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-slate-800/80 rounded-full transition-all duration-300 hover:bg-indigo-500"
                    style={{
                      height: `${Math.sin(i * 0.4) * 35 + 55}%`,
                      opacity: i % 2 === 0 ? 0.8 : 0.4
                    }}
                  ></div>
                ))}
              </div>

              {/* Embedded Interactive Terminal Chatbot */}
              <div className="border-t border-slate-800/80 pt-6 flex flex-col h-[320px]">
                <div className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-3">Interactive Query Terminal</div>

                <div className="flex-1 overflow-y-auto space-y-3 pr-2 mb-4 flex flex-col scrollbar-thin">
                  {messages.map((msg) => (
                    <div key={msg.id} className={`flex w-full ${msg.isBot ? 'justify-start' : 'justify-end'}`}>
                      <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed border ${
                        msg.isBot
                          ? 'bg-slate-950/90 border-slate-800 text-slate-300 rounded-tl-none'
                          : 'bg-indigo-600 border-indigo-500 text-white rounded-tr-none'
                      }`}>
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="bg-slate-950/90 border border-slate-800 text-slate-500 px-4 py-2 rounded-2xl rounded-tl-none text-xs flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce"></span>
                        <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                        <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                      </div>
                    </div>
                  )}
                  <div ref={chatEndRef} />
                </div>

                <form onSubmit={handleSendMessage} className="flex gap-3">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask agent about active nodes, latency metrics or security layers..."
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500/60 transition-colors"
                  />
                  <button
                    type="submit"
                    className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all active:scale-95 cursor-pointer shadow-md shadow-indigo-600/20"
                  >
                    Send Query
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES BENTO GRID */}
        <section id="features" className="max-w-7xl mx-auto px-6 py-28 border-t border-slate-800/60 relative">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">Engineered for low-latency scale.</h2>
            <p className="text-slate-400 mt-4 text-base">Zero unnecessary dependencies. Optimized native data streams.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuresList.map((item, index) => (
              <div
                key={index}
                className={`p-8 rounded-3xl border border-slate-800/80 bg-slate-900/40 backdrop-blur-md hover:border-slate-700 transition-all duration-300 relative overflow-hidden group ${item.premium ? 'md:col-span-2' : ''}`}
              >
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold mb-6 text-xl border border-indigo-500/20 group-hover:scale-105 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-white tracking-tight">{item.title}</h3>
                <p className="text-slate-400 mt-3 text-sm leading-relaxed max-w-xl">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* PRICING SECTION */}
        <section id="pricing" className="max-w-7xl mx-auto px-6 py-28 border-t border-slate-800/60 text-center relative">
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">Predictable Infrastructure Cost</h2>
          <p className="text-slate-400 mt-3 text-sm">Scale dynamically as your endpoint telemetry grows.</p>

          <div className="flex items-center justify-center gap-3 my-12 bg-slate-900/80 p-1.5 rounded-full border border-slate-800 w-fit mx-auto">
            <button
              onClick={() => setIsYearly(false)}
              className={`text-xs px-5 py-2 rounded-full transition duration-300 font-semibold cursor-pointer ${!isYearly ? 'text-white bg-slate-800 shadow-md' : 'text-slate-400 hover:text-slate-200'}`}
            >
              Monthly Cycle
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`text-xs px-5 py-2 rounded-full transition duration-300 font-semibold flex gap-2 items-center cursor-pointer ${isYearly ? 'text-white bg-slate-800 shadow-md' : 'text-slate-400 hover:text-slate-200'}`}
            >
              Yearly Pipeline <span className="bg-indigo-500/20 text-indigo-400 px-2 py-0.5 rounded-full text-[9px] font-bold">Save 20%</span>
            </button>
          </div>

          <div className="max-w-md mx-auto p-8 rounded-3xl border border-indigo-500/40 bg-slate-900/50 backdrop-blur-md text-left relative shadow-2xl">
            <span className="absolute -top-3 left-8 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-[10px] font-extrabold tracking-widest px-3.5 py-1 rounded-full uppercase shadow-md">
              Enterprise Recommended
            </span>

            <div className="text-2xl font-black text-white tracking-tight">Production Node Plan</div>
            <p className="text-slate-400 mt-1 text-xs">For high-throughput continuous pipelines</p>

            <div className="my-6 flex items-baseline gap-1 text-white border-y border-slate-800/80 py-5">
              <span className="text-5xl font-black tracking-tight">${isYearly ? '149' : '189'}</span>
              <span className="text-slate-500 text-sm font-medium">/month</span>
            </div>

            <button className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl text-sm transition-all shadow-lg shadow-indigo-600/20 cursor-pointer">
              Activate Secure Pipeline
            </button>

            <ul className="mt-8 space-y-3.5 text-slate-300 text-sm font-medium">
              {[ "Infinite real-time database endpoints", "30-day continuous logging ledger", "Integrated secure webhook streams", "Custom REST/GraphQL telemetry nodes" ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <svg className="w-4 h-4 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/></svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="max-w-7xl mx-auto px-6 py-28 border-t border-slate-800/60 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">Connect with an Infrastructure Specialist.</h2>
              <p className="text-slate-400 mt-4 text-base leading-relaxed">
                Have custom requirements regarding cluster architectures or dedicated proxies? Initialize a connection block and dispatch your query payload.
              </p>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 p-8 rounded-3xl shadow-2xl">
              {formSubmitted ? (
                <div className="h-[280px] flex flex-col items-center justify-center text-center font-mono text-sm text-emerald-400">
                  <svg className="w-12 h-12 mb-4 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                  Payload dispatched successfully.
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase mb-2">Client Identifier</label>
                    <input
                      type="text"
                      required
                      value={contactForm.clientName}
                      onChange={(e) => setContactForm({...contactForm, clientName: e.target.value})}
                      placeholder="e.g., Enterprise Lead Dev"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500/60 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase mb-2">Endpoint Email</label>
                    <input
                      type="email"
                      required
                      value={contactForm.endpointEmail}
                      onChange={(e) => setContactForm({...contactForm, endpointEmail: e.target.value})}
                      placeholder="name@company.com"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500/60 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase mb-2">Query Payload</label>
                    <textarea
                      rows="3"
                      value={contactForm.queryPayload}
                      onChange={(e) => setContactForm({...contactForm, queryPayload: e.target.value})}
                      placeholder="Describe your system data clusters scope..."
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500/60 transition-colors resize-none"
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3.5 rounded-xl text-sm transition-all shadow-md shadow-indigo-600/20 cursor-pointer active:scale-95"
                  >
                    Dispatch Connection Block
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="py-10 border-t border-slate-800/80 bg-slate-950 flex flex-col sm:flex-row items-center justify-between px-8 gap-4 text-xs font-mono text-slate-500">
        <div>&lt;/&gt; NexusAI Nodes Ltd. Continuous Deployment Active.</div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          <span>All Nodes Operational (99.99% Uptime)</span>
        </div>
      </footer>
    </div>
  );
}