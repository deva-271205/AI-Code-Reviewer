import { useState } from "react";
import "./App.css";

import Header from "./components/Header";
import CodeEditor from "./components/CodeEditor";
import ReviewBox from "./components/ReviewBox";

import { reviewCode } from "./services/reviewService";

function App() {
  const [code, setCode] = useState("");
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);

  const handleReview = async () => {
    if (!code.trim()) {
      setReview("⚠️ Please enter some code first.");
      return;
    }

    try {
      setLoading(true);
      setReview("");

      const result = await reviewCode(code);

      setReview(result);
    } catch (error) {
      console.error(error);
      setReview("❌ Error connecting to backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <Header />

      <CodeEditor
        code={code}
        setCode={setCode}
      />

      <button
        onClick={handleReview}
        disabled={loading}
      >
        {loading ? "🤖 Reviewing..." : "🚀 Review Code"}
      </button>

      <ReviewBox review={review} />
    </div>
  );
}

export default App;