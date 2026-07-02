import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

function ReviewBox({ review }) {

  const copyReview = () => {
    navigator.clipboard.writeText(review);
    alert("✅ Review copied to clipboard!");
  };

  return (
    <div className="result">

      <div className="review-header">

        <h2>AI Review</h2>

        <button
          className="copy-btn"
          onClick={copyReview}
        >
          📋 Copy
        </button>

      </div>

      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {review}
      </ReactMarkdown>

    </div>
  );
}

export default ReviewBox;