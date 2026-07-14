const cache = {

    gray: null,

    blur: null,

    threshold: null,

    morphology: null,

    components: null

};

export function clearCache(){

    cache.gray = null;
    cache.blur = null;
    cache.threshold = null;
    cache.morphology = null;
    cache.components = null;

}

export default cache;