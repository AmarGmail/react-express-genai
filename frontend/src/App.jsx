import { useState } from "react";

function App() {

  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const askGemini = async () => {

    if (!prompt.trim()) {
    alert("Please enter a prompt.");
    return;
    }

    try {

      setLoading(true);
      //const apiResponse = await fetch(`${import.meta.env.VITE_API_URL}/generate`, {
      const apiResponse = await fetch("/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ 
          prompt: prompt
        })
        
      });

      const data = await apiResponse.json();
      if (!apiResponse.ok) {
        setResponse(data.error || "Error contacting backend");
      } else {
        setResponse(data.answer);
      }

    } catch (err) {
      console.error("Error:", err);
      setResponse("Error contacting backend");
    } finally {
      setLoading(false);
    }

  };


  return (
    <div style={{ width: "700px", margin: "40px auto" }}>

      <h1>Gemini AI Assistant</h1>
      <textarea
        rows="8"
        cols="80"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Enter your prompt here..."
      />
      <br /><br />

      <button
        onClick={askGemini}
        disabled={loading}
      >
      
      {loading ? "Loading..." : "Ask Gemini"}
      </button>

      <hr />

      <h3>Response:</h3>

      <div>
        {response}
      </div>

    </ div>

  );

}

export default App;
