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
      console.error("Full Error:", error);

      if (error.response) {
        console.error("Response Data:", error.response.data);
        console.error("Status:", error.response.status);

        setReview(
          `❌ Backend Error (${error.response.status})\n\n${JSON.stringify(
            error.response.data,
            null,
            2
          )}`
        );
      } else if (error.request) {
        console.error("No response received:", error.request);

        setReview(
          "❌ No response received from the backend.\n\nThe backend may be sleeping (Render Free Tier) or blocked by CORS."
        );
      } else {
        console.error("Error Message:", error.message);

        setReview(`❌ ${error.message}`);
      }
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