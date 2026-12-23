(function () {
    // config.js nằm ở <gốc>/assets/config.js, nên "../" chính là gốc của site
    window.APP_CONFIG = {
        BASE_PATH: new URL("../", document.currentScript.src).pathname
    };
})();