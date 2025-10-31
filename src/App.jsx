import React, { useState } from "react";
import arciumLogo from "./logo/arcium-logo.png";

const App = () => {
  const questions = [
    {
      question:
        "What is the core cryptographic technology that Arcium relies on to perform computations on encrypted data?",
      options: [
        "Fully Homomorphic Encryption (FHE) only",
        "Trusted Execution Environments (TEEs) only",
        "Multi-Party Computation (MPC)",
        "Zero-Knowledge Proofs (ZKPs)",
      ],
      correct: "Multi-Party Computation (MPC)",
    },
    {
      question:
        "Which of the following best describes the trust model used by Arcium’s network of nodes?",
      options: [
        "Honest-majority model (majority nodes must be honest)",
        "Dishonest-majority model (only one honest node needed)",
        "Centralised model (single authority)",
        "Fully trusted model (all nodes are trusted)",
      ],
      correct: "Dishonest-majority model (only one honest node needed)",
    },
    {
      question: "What are MXEs in the context of Arcium’s architecture?",
      options: [
        "Nodes that perform encryption only",
        "Virtual machines / execution environments for secure computations",
        "Token staking pools",
        "Storage-only clusters",
      ],
      correct:
        "Virtual machines / execution environments for secure computations",
    },
    {
      question:
        "Which ecosystem is Arcium initially launching on (i.e., first chain integration)?",
      options: ["Ethereum", "Solana", "Bitcoin", "Polkadot"],
      correct: "Solana",
    },
    {
      question:
        "Which of the following is not listed among the major use-cases that Arcium targets?",
      options: [
        "Private DeFi (e.g., dark pools)",
        "Private AI inference & training",
        "Hidden-information gaming (e.g., private state games)",
        "Decentralised file-sharing via public transparency",
      ],
      correct: "Decentralised file-sharing via public transparency",
    },
  ];

  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [started, setStarted] = useState(false);

  const handleAnswer = (option) => {
    setSelected(option);
    if (option === questions[current].correct) {
      setScore(score + 1);
    }
    setTimeout(() => {
      if (current + 1 < questions.length) {
        setCurrent(current + 1);
        setSelected(null);
      } else {
        setShowResult(true);
      }
    }, 800);
  };

  const containerStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #4f46e5, #9333ea, #2563eb)",
    color: "white",
    padding: "20px",
  };

  const cardStyle = {
    background: "white",
    color: "#1f2937",
    borderRadius: "16px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
    padding: "30px",
    width: "100%",
    maxWidth: "450px",
    textAlign: "center",
  };

  const buttonStyle = {
    background: "#4f46e5",
    color: "white",
    border: "none",
    borderRadius: "8px",
    padding: "10px 16px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "0.2s",
  };

  const optionStyle = (option) => ({
    background:
      selected === option
        ? option === questions[current].correct
          ? "#22c55e"
          : "#ef4444"
        : "#f3f4f6",
    color:
      selected === option
        ? "white"
        : "#1f2937",
    border: "none",
    borderRadius: "8px",
    padding: "10px",
    cursor: "pointer",
    width: "100%",
    marginTop: "10px",
    transition: "0.3s",
  });

  return (
    <div style={containerStyle}>
      {!started ? (
        <div style={cardStyle}>
          <img
            src={arciumLogo}
            alt="Arcium Logo"
            style={{
              width: "90px",
              height: "90px",
              objectFit: "contain",
              marginBottom: "15px",
            }}
          />
          <h1 style={{ fontSize: "24px", fontWeight: "700", marginBottom: "8px" }}>
            Welcome to Arcium Quiz 🚀
          </h1>
          <p style={{ marginBottom: "20px" }}>Test your knowledge about Arcium</p>
          <button onClick={() => setStarted(true)} style={buttonStyle}>
            Start Quiz
          </button>
        </div>
      ) : showResult ? (
        <div style={cardStyle}>
          <h2 style={{ fontSize: "22px", fontWeight: "700", marginBottom: "15px" }}>
            Quiz Completed 🎉
          </h2>
          <p>
            You scored{" "}
            <span style={{ color: "#4f46e5", fontWeight: "700" }}>{score}</span> out
            of {questions.length}
          </p>
          <button
            onClick={() => {
              setCurrent(0);
              setScore(0);
              setShowResult(false);
              setStarted(false);
            }}
            style={{ ...buttonStyle, marginTop: "20px" }}
          >
            Restart
          </button>
        </div>
      ) : (
        <div style={cardStyle}>
          <h2 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "10px" }}>
            Question {current + 1} of {questions.length}
          </h2>
          <p style={{ marginBottom: "20px" }}>{questions[current].question}</p>
          {questions[current].options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => handleAnswer(option)}
              style={optionStyle(option)}
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default App;