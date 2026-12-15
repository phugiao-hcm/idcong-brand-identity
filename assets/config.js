
(function () {
    const isGitHubPages = location.hostname.endsWith("github.io");

    window.APP_CONFIG = {
        BASE_PATH: isGitHubPages
            ? "/idcong-brand-identity/"
            : "/"
    };
})();
