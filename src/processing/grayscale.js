// ============================================
// Convert ImageData to Grayscale
// ============================================

export default function grayscale(imageData) {

    const data = imageData.data;

    for (let i = 0; i < data.length; i += 4) {

        const gray = Math.round(
            0.299 * data[i] +
            0.587 * data[i + 1] +
            0.114 * data[i + 2]
        );

        data[i] = gray;
        data[i + 1] = gray;
        data[i + 2] = gray;
    }

    return imageData;
}