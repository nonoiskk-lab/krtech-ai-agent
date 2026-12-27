"use client";

import { FormEvent, useState } from "react";

type Message = { role: "user" | "assistant"; content: string };

const starters = ["What services does KRTECH offer?", "I need a website for my business", "Tell me about AI automation"];

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hi! 👋 Welcome to KRTECH. I’m your AI business assistant. I can help you explore our services, understand solutions, and connect with our team. What are you looking to achieve?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage(value = input) {
    const text = value.trim();
    if (!text || loading) return;
    const next = [...messages, { role: "user" as const, content: text }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(-12) })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to get a response.");
      setMessages([...next, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages([...next, { role: "assistant", content: "I’m sorry, I’m having trouble connecting right now. Please try again or contact the KRTECH team directly." }]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage();
  }

  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark">K</span><span>KRTECH<span className="brand-dot">.</span></span></a>
        <span className="availability"><i /> AI ASSISTANT ONLINE</span>
      </header>
      <section className="hero">
        <div className="eyebrow"><span /> YOUR BUSINESS, ALWAYS CONNECTED</div>
        <h1>Meet your new<br /><em>AI business assistant.</em></h1>
        <p>Get instant answers, explore smarter business solutions, and take the next step with KRTECH.</p>
      </section>
      <section className="workspace">
        <aside className="intro-panel">
          <div className="panel-icon">✳</div>
          <h2>How can we help you grow?</h2>
          <p>Ask about our services, share a challenge, or tell us what you want to build. We’ll help you find the right direction.</p>
          <div className="service-tags"><span>AI Automation</span><span>Web Development</span><span>CRM Solutions</span><span>Digital Marketing</span></div>
          <div className="trust-note"><span>↗</span> Built for better customer conversations.</div>
        </aside>
        <section className="chat-card" aria-label="Chat with KRTECH AI">
          <div className="chat-head"><div className="agent-avatar">K</div><div><strong>KRTECH Assistant</strong><small><i /> Typically replies instantly</small></div><span className="secure">● Secure chat</span></div>
          <div className="messages">
            {messages.map((message, index) => <div key={index} className={`message-row ${message.role}`}><div className="bubble">{message.content}</div></div>)}
            {loading && <div className="message-row assistant"><div className="bubble typing">Thinking<span>.</span><span>.</span><span>.</span></div></div>}
          </div>
          {messages.length === 1 && <div className="suggestions">{starters.map(item => <button key={item} onClick={() => void sendMessage(item)}>{item} <span>↗</span></button>)}</div>}
          <form className="composer" onSubmit={handleSubmit}><input value={input} onChange={e => setInput(e.target.value)} placeholder="Type your message..." aria-label="Your message" /><button disabled={!input.trim() || loading} aria-label="Send message">↑</button></form>
          <div className="chat-foot">KRTECH AI can make mistakes. Please verify important details.</div>
        </section>
      </section>
      <footer><span>© {new Date().getFullYear()} KRTECH</span><span>AI-powered customer experience</span></footer>
    </main>
  );
}