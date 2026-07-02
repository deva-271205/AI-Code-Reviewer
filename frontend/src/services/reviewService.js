import axios from "axios";

const API_URL = "http://127.0.0.1:8000/review";

export const reviewCode = async (code) => {
  const response = await axios.post(API_URL, {
    code: code,
  });

  return response.data.review;
};