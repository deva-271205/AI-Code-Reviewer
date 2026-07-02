import os
from dotenv import load_dotenv
import google.generativeai as genai

# Load environment variables
load_dotenv()

# Configure Gemini
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

# Create model
model = genai.GenerativeModel("gemini-2.5-flash")

def review_code(code: str):

    prompt = f"""
You are a Senior Software Engineer.

Review the following code.

Return the review in this format:

Code Quality Score:
Bugs:
Performance:
Security:
Best Practices:
Improved Code:

Code:
{code}
"""

    response = model.generate_content(prompt)

    return response.text