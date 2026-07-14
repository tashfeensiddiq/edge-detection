import * as pdfjsLib from "pdfjs-dist";

// Use the worker that matches the installed version
pdfjsLib.GlobalWorkerOptions.workerSrc =
  `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;

export async function renderPDF(file, canvas) {
  try {
    if (!file) {
      alert("No PDF selected.");
      return;
    }

    if (!canvas) {
      alert("Canvas not found.");
      return;
    }

    // Read the uploaded PDF
    const pdfData = await file.arrayBuffer();

    // Load the PDF
    const loadingTask = pdfjsLib.getDocument({
      data: pdfData,
    });

    const pdf = await loadingTask.promise;

    console.log("PDF Loaded Successfully");
    console.log("Total Pages:", pdf.numPages);

    // Get the first page
    const page = await pdf.getPage(1);

    // Original page size
    const originalViewport = page.getViewport({
      scale: 1,
    });

    console.log("Original Width:", originalViewport.width);
    console.log("Original Height:", originalViewport.height);

    // We want the canvas to be about 2000px wide
    const TARGET_WIDTH = 2000;

    const scale = TARGET_WIDTH / originalViewport.width;

    const viewport = page.getViewport({
      scale,
    });

    // Resize the canvas
    canvas.width = viewport.width;
    canvas.height = viewport.height;

    const ctx = canvas.getContext("2d");

    // White background
    ctx.save();
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.restore();

    // Better rendering options
    const renderContext = {
      canvasContext: ctx,
      viewport: viewport,
      intent: "display",
    };

    await page.render(renderContext).promise;

    console.log("Canvas Width:", canvas.width);
    console.log("Canvas Height:", canvas.height);

    // Draw a small red square in the corner so we know
    // the canvas is definitely visible.
    ctx.fillStyle = "red";
    ctx.fillRect(10, 10, 30, 30);

    console.log("PDF rendered successfully.");
  } catch (err) {
    console.error("PDF Render Error");
    console.error(err);
  }
}