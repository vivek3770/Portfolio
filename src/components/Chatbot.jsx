import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, X } from './Icons';

const respond = (input) => {
  const q = input.toLowerCase().trim();
  if (!q) return null;

  if (/^(hi|hello|hey|hola|namaste|sup)/.test(q)) {
    return "Hey there! 👋 I'm Vivek's AI assistant. Ask me about his **CodeMind paper**, **projects** (CodeMind, SafeOps AI, AgentDebate), **experience**, **skills**, or how to contact him!";
  }
  if (/who (are you|is this|is vivek)/.test(q) || q === 'about') {
    return "Vivek Kumar is a B.Tech CSE student (2023–2027) at AKGEC, Ghaziabad specializing in **AI/ML, Generative AI, Agentic AI Workflows, and Backend Development**. He's the first author of an accepted conference paper on CodeMind, Top 20% in the Amazon ML Challenge 2025 (80,000+ participants), and has solved 400+ DSA problems.";
  }
  if (/paper|publish|publication|research|devign|roc|auc|leakage/.test(q)) {
    return "**CodeMind Research Paper** (First Author, accepted for presentation on 12 Dec 2026):\n• Co-authors: S. Jaiswal, S. Pandey, V. K. Shukla & A. Kumar.\n• Built a leakage-free CodeBERT + RAG engine (21,984 functions, 768-d embeddings) achieving **61.44% ROC-AUC** across 6 detectors at **7.9 ms/function** on a Tesla T4.\n• Cleaned Devign to **27,163 functions** with commit-grouped splits, revealing TF-IDF leakage (accuracy dropped from 61.06% to 51.32%).";
  }
  if (/experience|intern|training|campus|codesoft|inamigos|work history/.test(q)) {
    return "Vivek's experience includes:\n• **Campus Sutras** — Generative AI Training (Jun–Jul 2026): 40-hr ML/DL/NLP/LLM/RAG/Agentic AI program using PyTorch, TensorFlow, LangChain & LangGraph.\n• **InAmigos Foundation** — AI Web Development Intern (Jun 2026): Built healthcare & NGO websites with Lovable, Wix & Figma Sites.\n• **CodeSoft** — Data Science Intern (Jul–Aug 2025): Built Pandas/scikit-learn ML pipelines and evaluated Random Forest & XGBoost models.";
  }
  if (/skill|tech|stack|language|tool|framework|know/.test(q)) {
    return "Vivek's stack spans:\n• **AI/ML**: PyTorch, Scikit-learn, TensorFlow, CodeBERT, XGBoost, LightGBM, Hugging Face Transformers, NLP, YOLOv8, OpenCV, NetworkX\n• **GenAI & Agents**: LLMs, RAG, LangGraph, LangChain, ChromaDB, Gemini API, Embeddings, Prompt Engineering, Model Evaluation\n• **Languages**: Python, Java, C, SQL, JavaScript\n• **Backend & DB**: FastAPI, REST APIs, WebSockets, React, PostgreSQL, MongoDB, MySQL, SQLite, Postman\n• **Cloud & DevOps**: AWS (Lambda, S3), Docker, Git, GitHub, HF Spaces, Render, Vercel\n• **Core CS**: DSA (400+ solved), OOP, DBMS, Operating Systems, Computer Networks";
  }
  if (/project|build|creat/.test(q)) {
    return "Vivek's 4 flagship projects:\n1. **CodeMind** — Full Stack Agentic IDE + CodeBERT/RAG vulnerability detector & Docker sandbox\n2. **SafeOps AI** — Multi-Agent Industrial Safety Platform (5 LangGraph agents, YOLOv8, LSTM, NetworkX, OISD/OSHA RAG)\n3. **AgentDebate** — Real-time Multi-Agent LLM Debate & 5-dim Gemini Judge via WebSockets\n4. **Multimodal Price Predictor** — Amazon ML Challenge Top 20% (BERT + ResNet + LightGBM)";
  }
  if (/codemind|ide/.test(q)) {
    return "**CodeMind** (`github.com/vivek3770/CodeMind`) is an AI-powered web IDE built with FastAPI, React, Gemini 2.5 Flash, CodeBERT + RAG, SQLite, and Docker. It features code review, vulnerability analysis, cyclomatic/Halstead complexity metrics, Docker-isolated execution, a line-by-line Python tracer, and 14 algorithm visualizers.";
  }
  if (/safeops|safety|industrial|hazard|osha|oisd/.test(q)) {
    return "**SafeOps AI** (`github.com/SafeOps-AI-Org`) is a multi-agent industrial safety copilot orchestrating 5 LangGraph agents. It integrates YOLOv8 visual hazard detection, a PyTorch LSTM autoencoder for anomaly forecasting, a NetworkX operational conflict graph, and sub-second FastAPI RAG protocols grounded in OISD & OSHA standards.";
  }
  if (/debate|agentdebate|judge|websocket/.test(q)) {
    return "**AgentDebate** orchestrates two LLM-based Pro/Con debaters and an independent Gemini judge across configurable opening, rebuttal, and closing phases with real-time WebSocket token streaming, multi-provider retry/fallback, and 5-dimensional scoring (logic, evidence, rhetoric, rebuttal strength, clarity).";
  }
  if (/amazon|price|predict|ml challenge|multimodal/.test(q)) {
    return "**Multimodal Price Predictor** (`github.com/vivek3770/Amazon_ML_Challenge`) placed **Top 20% among 80,000+ participants** in the Amazon ML Challenge 2025 using a dual-tower BERT + ResNet architecture fused with a LightGBM ensemble.";
  }
  if (/cert|certif|oracle|infosys|simplilearn/.test(q)) {
    return "Vivek's verified certifications:\n• **Oracle Cloud Infrastructure Certified AI Foundations Associate** (Jun 2026)\n• **Learn AI with TensorFlow** — Infosys Springboard (Apr 2026)\n• **Mastering OOPs with Python** — Infosys Springboard (Apr 2026)\n• **Machine Learning Using Python** — Simplilearn (Jan 2026)";
  }
  if (/educat|college|university|akgec|degree|cgpa|gpa/.test(q)) {
    return "Vivek is pursuing a **B.Tech in Computer Science & Engineering** at Ajay Kumar Garg Engineering College (AKGEC), Ghaziabad (2023–2027) with a **7.75 / 10.0 CGPA**.";
  }
  if (/leetcode|dsa|compet|problem|algo|codechef/.test(q)) {
    return "Vivek has solved **400+ DSA problems** across **LeetCode** (`leetcode.com/u/Vivekk_01`) and **CodeChef** (`codechef.com/users/tower_resin_11`), with strong command over graphs, dynamic programming, trees, and OOP.";
  }
  if (/drdo|nit delhi|residency|defense/.test(q)) {
    return "Vivek completed a **5-day residency with DRDO & NIT Delhi** focused on Agentic AI and MLOps architectures for Defense Computing.";
  }
  if (/contact|email|phone|reach|hire|work with|freelanc/.test(q)) {
    return "You can reach Vivek directly:\n📧 **vivekku9873@gmail.com**\n📱 **+91 7982491558**\n🐙 **github.com/vivek3770**\n💼 **linkedin.com/in/vivek-kumar-aieng**\n📍 Delhi NCR, India";
  }
  return "I can tell you about Vivek's **CodeMind paper**, **projects** (CodeMind, SafeOps AI, AgentDebate), **experience**, **skills**, **certifications**, or **contact info**. What would you like to explore?";
};

const SUGGESTIONS = ['CodeMind Paper', 'Projects', 'Experience', 'Skills', 'Certifications', 'Contact'];

const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'bot',
      text: "Hi! I'm Vivek's AI assistant.\nAsk me about his **research paper**, **multi-agent projects**, **internships**, or **tech stack**!",
    },
  ]);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const [showBadge, setShowBadge] = useState(true);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setShowBadge(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, thinking]);

  const sendMessage = (text) => {
    const msg = (text || input).trim();
    if (!msg || thinking) return;

    setInput('');
    setMessages((prev) => [...prev, { id: Date.now(), role: 'user', text: msg }]);
    setThinking(true);

    setTimeout(() => {
      const reply = respond(msg);
      setThinking(false);
      if (reply) {
        setMessages((prev) => [...prev, { id: Date.now() + 1, role: 'bot', text: reply }]);
      }
    }, 450 + Math.random() * 300);
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const renderText = (text) => {
    const parts = text.split(/\*\*(.+?)\*\*/g);
    return parts.map((part, i) =>
      i % 2 === 1 ? (
        <strong key={i}>{part}</strong>
      ) : (
        part.split('\n').map((line, j, arr) => (
          <React.Fragment key={j}>
            {line}
            {j < arr.length - 1 && <br />}
          </React.Fragment>
        ))
      )
    );
  };

  return (
    <>
      <button
        className="chatbot-fab"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close AI assistant' : 'Open AI assistant'}
      >
        {showBadge && !open && <span className="chatbot-badge">1</span>}
        {open ? <X size={22} /> : <Bot size={24} />}
      </button>

      {open && (
        <div className="chatbot-window" role="dialog" aria-label="Vivek AI Assistant">
          <div className="chatbot-header">
            <div className="chatbot-header-info">
              <div className="chatbot-avatar">AI</div>
              <div>
                <div className="chatbot-name">Vivek's Portfolio Copilot</div>
                <div className="chatbot-status">
                  <span className="chatbot-status-dot" /> Synced with Resume
                </div>
              </div>
            </div>
            <button className="chatbot-close-btn" onClick={() => setOpen(false)} aria-label="Close chat">
              <X size={16} />
            </button>
          </div>

          <div className="chatbot-messages">
            {messages.map((msg) => (
              <div key={msg.id} className={`chat-msg chat-msg-${msg.role}`}>
                <div className="chat-bubble">{renderText(msg.text)}</div>
              </div>
            ))}
            {thinking && (
              <div className="chat-msg chat-msg-bot">
                <div className="chat-bubble chat-thinking">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="chatbot-suggestions">
            {SUGGESTIONS.map((s) => (
              <button key={s} className="chat-suggestion" onClick={() => sendMessage(s)}>
                {s}
              </button>
            ))}
          </div>

          <div className="chatbot-input-area">
            <input
              ref={inputRef}
              className="chatbot-input"
              placeholder="Ask about CodeMind, SafeOps, skills..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
            />
            <button
              className="chatbot-send"
              onClick={() => sendMessage()}
              disabled={!input.trim() || thinking}
              aria-label="Send message"
            >
              <Send size={15} />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;
