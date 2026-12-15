
document.addEventListener("DOMContentLoaded", async () => {
    const includes = document.querySelectorAll("[data-include]");

    await Promise.all(
        [...includes].map(async (element) => {
            const file = element.dataset.include;

            try {
                const response = await fetch(file);

                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}: ${file}`);
                }

                const html = await response.text();
                element.innerHTML = html;

                // Tự động active menu
                if (element.querySelector("aside nav")) {
                    const currentPage =
                        element.dataset.current ||
                        window.location.pathname.split("/").pop();

                    element.querySelectorAll("aside nav a").forEach((link) => {
                        const linkPage = link.getAttribute("href")
                            .split("/")
                            .pop()
                            .toLowerCase();

                        if (linkPage === currentPage.toLowerCase()) {
                            link.setAttribute("aria-current", "page");
                        } else {
                            link.removeAttribute("aria-current");
                        }
                    });
                }
            } catch (error) {
                console.error("Include error:", error);
            }
        })
    );
});
