// ======================================
// IMAGE PROCESSING ENGINE
// ======================================

export function processImage(sourceCanvas, targetCanvas, mode) {

    const srcCtx = sourceCanvas.getContext("2d");
    const dstCtx = targetCanvas.getContext("2d");

    targetCanvas.width = sourceCanvas.width;
    targetCanvas.height = sourceCanvas.height;

    let image = srcCtx.getImageData(
        0,
        0,
        sourceCanvas.width,
        sourceCanvas.height
    );

    image = grayscale(image);

    switch (mode) {

        case "Gray":
            break;

        case "Blur":
            image = gaussianBlur(image);
            break;

        case "Threshold":
            image = gaussianBlur(image);
            image = threshold(image);
            break;

        case "Morphology":
            image = gaussianBlur(image);
            image = threshold(image);
            image = morphology(image);
            break;

        default:
            break;
    }

    dstCtx.putImageData(image, 0, 0);

}

// ======================================
// GRAYSCALE
// ======================================

function grayscale(image) {

    const data = image.data;

    for (let i = 0; i < data.length; i += 4) {

        const gray =
            0.299 * data[i] +
            0.587 * data[i + 1] +
            0.114 * data[i + 2];

        data[i] = gray;
        data[i + 1] = gray;
        data[i + 2] = gray;

    }

    return image;

}

// ======================================
// GAUSSIAN BLUR
// ======================================

function gaussianBlur(image) {

    const width = image.width;
    const height = image.height;

    const src = new Uint8ClampedArray(image.data);

    const dst = image.data;

    const kernel = [

        1,2,1,
        2,4,2,
        1,2,1

    ];

    const kernelSum = 16;

    for(let y=1;y<height-1;y++){

        for(let x=1;x<width-1;x++){

            let sum=0;
            let k=0;

            for(let ky=-1;ky<=1;ky++){

                for(let kx=-1;kx<=1;kx++){

                    const idx=((y+ky)*width+(x+kx))*4;

                    sum+=src[idx]*kernel[k];

                    k++;

                }

            }

            const value=sum/kernelSum;

            const i=(y*width+x)*4;

            dst[i]=value;
            dst[i+1]=value;
            dst[i+2]=value;

        }

    }

    return image;

}

// ======================================
// THRESHOLD
// ======================================

function threshold(image){

    const data=image.data;

    const value=170;

    for(let i=0;i<data.length;i+=4){

        const pixel=data[i]>value?255:0;

        data[i]=pixel;
        data[i+1]=pixel;
        data[i+2]=pixel;

    }

    return image;

}

// ======================================
// MORPHOLOGY
// (Simple Closing)
// ======================================

function morphology(image){

    const width=image.width;
    const height=image.height;

    const src=new Uint8ClampedArray(image.data);

    const dst=image.data;

    for(let y=1;y<height-1;y++){

        for(let x=1;x<width-1;x++){

            let white=0;

            for(let ky=-1;ky<=1;ky++){

                for(let kx=-1;kx<=1;kx++){

                    const idx=((y+ky)*width+(x+kx))*4;

                    if(src[idx]===255)
                        white++;

                }

            }

            const i=(y*width+x)*4;

            const pixel=white>=5?255:0;

            dst[i]=pixel;
            dst[i+1]=pixel;
            dst[i+2]=pixel;

        }

    }

    return image;

}