import React, {
    useRef,
    useState,
    useEffect
} from "react";

import "./styles/app.css";

import FileUploader from "./components/FileUploader";
import Toolbar from "./components/Toolbar";
import CanvasViewer from "./components/CanvasViewer";

import { renderPDF } from "./utils/pdfRenderer";
import { process } from "./hooks/useImageProcessor";
import { clearCache } from "./utils/imageCache";

function App() {

    const originalCanvas = useRef(null);
    const processedCanvas = useRef(null);

    const [loaded, setLoaded] = useState(false);
    const [mode, setMode] = useState("Gray");

    const handleFileSelect = async (file) => {

        if (!file) return;

        if (file.type !== "application/pdf") {

            alert("Please upload a PDF.");

            return;

        }

        try {

            // Clear all cached processing results
            clearCache();

            // Render the PDF
            await renderPDF(
                file,
                originalCanvas.current
            );

            // Tell React that the PDF is ready
            setLoaded(true);

        }
        catch (error) {

            console.error(error);

            alert("Failed to load PDF.");

        }

    };

    useEffect(() => {

        if (!loaded) return;

        if (!originalCanvas.current) return;

        if (!processedCanvas.current) return;

        const srcCanvas = originalCanvas.current;
        const dstCanvas = processedCanvas.current;

        dstCanvas.width = srcCanvas.width;
        dstCanvas.height = srcCanvas.height;

        const srcCtx = srcCanvas.getContext("2d");
        const dstCtx = dstCanvas.getContext("2d");

        let image = srcCtx.getImageData(
            0,
            0,
            srcCanvas.width,
            srcCanvas.height
        );

        image = process(
            image,
            mode
        );

        dstCtx.putImageData(
            image,
            0,
            0
        );

    }, [loaded, mode]);

    return (

        <div className="app">

            <h1 className="title">
                Ship GA Analyzer
            </h1>

            <div className="upload-container">

                <FileUploader
                    onFileSelect={handleFileSelect}
                />

            </div>

            <Toolbar
                currentMode={mode}
                setCurrentMode={setMode}
            />

            <div className="canvas-container">

                <CanvasViewer
                    title="Original PDF"
                    canvasRef={originalCanvas}
                />

                <CanvasViewer
                    title="Processed Image"
                    canvasRef={processedCanvas}
                />

            </div>

        </div>

    );

}

export default App;