import React, { useRef, useEffect } from "react";
import { adaptiveThreshold } from "../utils/edgeDetection";

function ThresholdCanvas({ image }) {

    const canvasRef = useRef(null);

    useEffect(() => {

        if (!image) return;

        async function processImage() {

            const result = await adaptiveThreshold(image);

            const canvas = canvasRef.current;

            cv.imshow(canvas, result);

            result.delete();
        }

        processImage();

    }, [image]);


    return (
        <div>
            <h3>Adaptive Threshold Result</h3>
            <canvas ref={canvasRef}></canvas>
        </div>
    );
}

export default ThresholdCanvas;