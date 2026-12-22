import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import "katex/dist/katex.min.css";
import { useState } from "react";
import "./App.css";

const performance = [
  { label: "Concepts", value: 85 },
  { label: "Accuracy", value: 72 },
  { label: "Speed", value: 65 },
  { label: "Problem Solving", value: 90 },
  { label: "Consistency", value: 75 },
  { label: "Retention", value: 80 },
];

const testHistory = [
  { name: "Test 1", score: 48 },
  { name: "Test 2", score: 56 },
  { name: "Test 3", score: 53 },
  { name: "Test 4", score: 68 },
  { name: "Test 5", score: 78 },
];

function RadarChart() {
  const center = 150;
  const radius = 105;

  const getPoint = (index, value) => {
    const angle = (Math.PI * 2 * index) / 6 - Math.PI / 2;
    const distance = radius * (value / 100);

    return {
      x: center + distance * Math.cos(angle),
      y: center + distance * Math.sin(angle),
    };
  };

  const polygon = performance
    .map((item, index) => {
      const point = getPoint(index, item.value);
      return `${point.x},${point.y}`;
    })
    .join(" ");

  return (
    <svg viewBox="0 0 300 300" className="radar-chart">
      {[25, 50, 75, 100].map((level) => {
        const points = performance
          .map((_, index) => {
            const point = getPoint(index, level);
            return `${point.x},${point.y}`;
          })
          .join(" ");

        return (
          <polygon
            key={level}
            points={points}
            className="radar-grid"
          />
        );
      })}

      {performance.map((item, index) => {
        const point = getPoint(index, 100);
        const labelPoint = getPoint(index, 125);

        return (
          <g key={item.label}>
            <line
              x1={center}
              y1={center}
              x2={point.x}
              y2={point.y}
              className="radar-axis"
            />
            <text
              x={labelPoint.x}
              y={labelPoint.y}
              textAnchor="middle"
              dominantBaseline="middle"
              className="radar-label"
            >
              {item.label}
            </text>
          </g>
        );
      })}

      <polygon points={polygon} className="radar-area" />

      {performance.map((item, index) => {
        const point = getPoint(index, item.value);

        return (
          <circle
            key={item.label}
            cx={point.x}
            cy={point.y}
            r="4"
            className="radar-point"
          />
        );
      })}
    </svg>
  );
}

function TrendChart() {
  const width = 500;
  const height = 190;
  const padding = 35;

  const points = testHistory.map((test, index) => ({
    x:
      padding +
      (index * (width - padding * 2)) /
        (testHistory.length - 1),
    y:
      height -
      padding -
      (test.score / 100) * (height - padding * 2),
  }));

  const line = points
    .map((point) => `${point.x},${point.y}`)
    .join(" ");

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="trend-chart">
      {[0, 25, 50, 75, 100].map((value) => {
        const y =
          height -
          padding -
          (value / 100) * (height - padding * 2);

        return (
          <g key={value}>
            <line
              x1={padding}
              y1={y}
              x2={width - padding}
              y2={y}
              className="trend-grid"
            />
            <text x="5" y={y + 4} className="trend-label">
              {value}
            </text>
          </g>
        );
      })}

      <polyline points={line} className="trend-line" />

      {points.map((point, index) => (
        <g key={index}>
          <circle
            cx={point.x}
            cy={point.y}
            r="5"
            className="trend-point"
          />
          <text
            x={point.x}
            y={height - 8}
            textAnchor="middle"
            className="trend-label"
          >
            {testHistory[index].name}
          </text>
        </g>
      ))}
    </svg>
  );
}

function App() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const askTutor = async (event) => {
    event.preventDefault();

    if (!question.trim()) {
      setError("Please enter a question first.");
      return;
    }

    setLoading(true);
    setError("");
    setAnswer("");

    try {
      const response = await fetch(
        "http://localhost:5000/api/tutor/ask",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ question: question.trim() }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to get an answer.");
      }

      setAnswer(data.answer);
    } catch (err) {
      setError(err.message || "Could not connect to the tutor.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <h2 className="brand">StudyMate<span> AI.</span></h2>

        <p className="menu-heading">LEARNING SPACE</p>

        <nav>
          <a className="nav-link active" href="#dashboard">⌂ Dashboard</a>
          <a className="nav-link" href="#tutor">✦ AI Tutor</a>
          <a className="nav-link" href="#analytics">◈ My Progress</a>
          <a className="nav-link" href="#tests">▤ Test History</a>
        </nav>

        <div className="sidebar-bottom">
          <p>YOUR LEARNING JOURNEY</p>
          <span>Small steps. Big progress.</span>
        </div>
      </aside>

      <main className="main-content" id="dashboard">
        <header className="topbar">
          <div>
            <p className="eyebrow">YOUR PERSONAL LEARNING SPACE</p>
            <h1>Welcome back, Student!</h1>
            <p className="subtitle">
              Every concept you learn brings you closer to your goal.
            </p>
          </div>

          <div className="profile-circle"></div>
        </header>

        <section className="stats-grid">
          <article className="stat-card">
            <span>Latest test score</span>
            <strong>78%</strong>
            <small>Test 5 · Sample data</small>
          </article>

          <article className="stat-card">
            <span>Score improvement</span>
            <strong>+30%</strong>
            <small>Since Test 1 · Sample data</small>
          </article>

          <article className="stat-card">
            <span>Learning dimensions</span>
            <strong>06</strong>
            <small>Performance indicators</small>
          </article>
        </section>

        <section className="analytics-section" id="analytics">
          <div className="section-heading">
            <div>
              <p className="eyebrow">UNDERSTAND YOURSELF</p>
              <h2>Your learning performance</h2>
            </div>
            <span className="sample-tag">Illustrative data</span>
          </div>

          <div className="analytics-grid">
            <article className="panel radar-panel">
              <h3>Learning strengths</h3>
              <p>Explore your six learning dimensions.</p>

              <RadarChart />

              <div className="legend">
                <span className="legend-dot"></span>
                Performance score
              </div>
            </article>

            <article className="panel trend-panel" id="tests">
              <h3>Previous test trends</h3>
              <p>Track your scores across recent tests.</p>

              <TrendChart />

              <div className="trend-summary">
                <strong>Keep going!</strong>
                <span>Your sample scores show an upward trend.</span>
              </div>
            </article>
          </div>
        </section>


<section className="tutor-section" id="tutor">
  <div className="tutor-heading">
    <p className="eyebrow">YOUR PERSONAL AI TUTOR</p>
    <h2>What would you like to learn today?</h2>
    <p className="subtitle">
      Ask a question and get a step-by-step explanation.
    </p>
  </div>

  <form className="tutor-form" onSubmit={askTutor}>
    <textarea
      value={question}
      onChange={(event) => setQuestion(event.target.value)}
      placeholder="For example: Explain Newton's laws of motion..."
      maxLength={1000}
      rows={4}
      required
    />

    <div className="form-footer">
      <span>{question.length}/1000 characters</span>

      <button
        type="submit"
        disabled={loading || !question.trim()}
      >
        {loading ? "Thinking..." : "Ask my tutor →"}
      </button>
    </div>
  </form>

  {error && <p className="tutor-error">{error}</p>}

  {answer && (
    <article className="tutor-answer">
      <h3>Your tutor's explanation</h3>
      <div className="answer-content">
        <ReactMarkdown
          remarkPlugins={[remarkMath]}
          rehypePlugins={[rehypeKatex]}
        >
          {answer}
        </ReactMarkdown>
      </div>
    </article>
  )}
</section>

        <footer>
          StudyMate AI · Learn at your own pace.
        </footer>
      </main>
    </div>
  );
}

export default App;
