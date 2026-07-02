import { useState } from "react";

function App() {

  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");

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

      <button>
        Ask Gemini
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