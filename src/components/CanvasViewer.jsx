import React, { useState } from "react";

function CanvasViewer({ title, canvasRef }) {

    const [zoom, setZoom] = useState(1);

    return (
        <div className="canvas-box">

            <div className="canvas-title">
                {title}
            </div>

            <div className="zoom-toolbar">

                <button
                    className="zoom-btn"
                    onClick={() => setZoom(z => z * 1.25)}
                >
                    +
                </button>

                <button
                    className="zoom-btn"
                    onClick={() => setZoom(z => z / 1.25)}
                >
                    -
                </button>

                <button
                    className="zoom-btn"
                    onClick={() => setZoom(1)}
                >
                    Reset
                </button>

                <span className="zoom-text">
                    {(zoom * 100).toFixed(0)}%
                </span>

            </div>

            <div className="canvas-wrapper">

                <canvas
                    ref={canvasRef}
                    style={{
                        transform: `scale(${zoom})`,
                        transformOrigin: "top left",
                        display: "block"
                    }}
                />

            </div>

        </div>
    );

}

export default CanvasViewer;