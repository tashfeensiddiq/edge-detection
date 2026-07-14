export default function blur(imageData) {

    const width = imageData.width;
    const height = imageData.height;

    const src = new Uint8ClampedArray(imageData.data);

    const dst = imageData.data;

    const kernel = [

        1,2,1,
        2,4,2,
        1,2,1

    ];

    const kernelSum = 16;

    for (let y = 1; y < height - 1; y++) {

        for (let x = 1; x < width - 1; x++) {

            let sum = 0;
            let k = 0;

            for (let ky = -1; ky <= 1; ky++) {

                for (let kx = -1; kx <= 1; kx++) {

                    const idx =
                        ((y + ky) * width + (x + kx)) * 4;

                    sum += src[idx] * kernel[k];

                    k++;

                }

            }

            const value = sum / kernelSum;

            const i = (y * width + x) * 4;

            dst[i] = value;
            dst[i + 1] = value;
            dst[i + 2] = value;

        }

    }

    return imageData;

}