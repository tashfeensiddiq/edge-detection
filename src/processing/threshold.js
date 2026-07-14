export default function threshold(imageData, thresholdValue = 180) {

    const data = imageData.data;

    for (let i = 0; i < data.length; i += 4) {

        const value = data[i] > thresholdValue
            ? 255
            : 0;

        data[i] = value;
        data[i + 1] = value;
        data[i + 2] = value;

    }

    return imageData;

}