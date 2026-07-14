import cache from "../utils/imageCache";

import grayscale from "../processing/grayscale";
import blur from "../processing/blur";
import threshold from "../processing/threshold";

function clone(image){

    return new ImageData(

        new Uint8ClampedArray(image.data),

        image.width,

        image.height

    );

}

export function process(imageData,mode){

    if(!cache.gray){

        cache.gray = grayscale(clone(imageData));

    }

    if(mode==="Gray"){

        return clone(cache.gray);

    }

    if(!cache.blur){

        cache.blur = blur(clone(cache.gray));

    }

    if(mode==="Blur"){

        return clone(cache.blur);

    }

    if(!cache.threshold){

        cache.threshold = threshold(clone(cache.blur));

    }

    return clone(cache.threshold);

}