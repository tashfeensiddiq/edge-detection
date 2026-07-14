import React, { useRef } from "react";
import * as pdfjsLib from "pdfjs-dist";

pdfjsLib.GlobalWorkerOptions.workerSrc =
  `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;

function App() {

  const originalCanvas = useRef(null);
  const edgeCanvas = useRef(null);

  return (
    <div style={{ padding: 20 }}>

      <h1>GA Drawing Edge Detection</h1>

      <input type="file" />

      <br /><br />

      <div
        style={{
          display: "flex",
          gap: "20px"
        }}
      >

        <div>

          <h3>Original</h3>

          <canvas
            ref={originalCanvas}
            style={{
              border: "1px solid black"
            }}
          />

        </div>

        <div>

          <h3>Edges</h3>

          <canvas
            ref={edgeCanvas}
            style={{
              border: "1px solid red"
            }}
          />

        </div>

      </div>

    </div>
  );

}

export default App;