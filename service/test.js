import axios from "axios";
 
const GITHUB_PAT = process.env.GITHUB_ACCESS_TOKEN; // Store token safely in env var
 
async function run() {
  try {
    const response = await axios.post(
      "https://api.github.com/models/openai/gpt-5-mini/chat/completions",
      {
        model: "openai/gpt-5-mini",
        messages: [
          { role: "system", content: "You are a helpful assistant." },
          { role: "user", content: "Write a haiku about Node.js" }
        ]
      },
      {
        headers: {
          "Authorization": `Bearer ${GITHUB_PAT}`,
          "Content-Type": "application/json",
          "Accept": "application/json"
        }
      }
    );
 
    console.log(response.data.choices[0].message.content);
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
  }
}
 
export default run;