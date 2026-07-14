export function adaptiveThreshold(imageElement) {

    return new Promise((resolve) => {

        if (!window.cv) {
            console.error("OpenCV is not loaded");
            return;
        }

        const src = cv.imread(imageElement);

        const gray = new cv.Mat();
        const blurred = new cv.Mat();
        const threshold = new cv.Mat();


        // Convert image to grayscale
        cv.cvtColor(
            src,
            gray,
            cv.COLOR_RGBA2GRAY
        );


        // Remove small noise
        cv.GaussianBlur(
            gray,
            blurred,
            new cv.Size(5, 5),
            0
        );


        // Adaptive Thresholding
        cv.adaptiveThreshold(
            blurred,
            threshold,
            255,
            cv.ADAPTIVE_THRESH_GAUSSIAN_C,
            cv.THRESH_BINARY,
            11,
            2
        );


        // Clean memory
        src.delete();
        gray.delete();
        blurred.delete();


        resolve(threshold);
    });
}