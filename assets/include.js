document.addEventListener("DOMContentLoaded", async () => {
    const base = window.APP_CONFIG?.BASE_PATH || "/";

    // Gắn BASE_PATH cho các phần tử có data-path
    const fixPaths = (root) => {
        root.querySelectorAll("[data-path]").forEach((el) => {
            const attr = el.tagName === "A" ? "href" : "src";
            el.setAttribute(attr, base + el.dataset.path);
        });

        // Ảnh nền: data-img="images/..." -> --img: url(...)
        root.querySelectorAll("[data-img]").forEach((el) => {
            el.style.setProperty("--img", `url("${base}${el.dataset.img}")`);
        });
    };

    // Đánh dấu menu của trang hiện tại
    const setActiveMenu = (element) => {
        const currentPage = (
            element.dataset.current ||
            window.location.pathname.split("/").pop() ||
            "index.html"
        ).toLowerCase();

        element.querySelectorAll("aside nav a").forEach((link) => {
            const linkPage = (link.getAttribute("href") || "")
                .split("/")
                .pop()
                .toLowerCase();

            if (linkPage === currentPage) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    };

    fixPaths(document);

    const includes = document.querySelectorAll("[data-include]");

    await Promise.all(
        [...includes].map(async (element) => {
            // Chuẩn hóa: "/layouts/x.html", "../layouts/x.html"... -> "layouts/x.html"
            const file = element.dataset.include
                .replace(/^(\.\.\/|\.\/|\/)+/, "")
                .replace(/^idcong-brand-identity\//, "");

            try {
                const response = await fetch(base + file);

                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}: ${base + file}`);
                }

                element.innerHTML = await response.text();
                fixPaths(element);
                setActiveMenu(element);
            } catch (error) {
                console.error("Include error:", error);
            }
        })
    );
});