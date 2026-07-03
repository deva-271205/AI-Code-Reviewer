import axios from "axios";

const API_URL = "https://ai-code-reviewer-uvyv.onrender.com/review";

export const reviewCode = async (code) => {
  const response = await axios.post(API_URL, {
    code: code,
  });

  return response.data.review;
};