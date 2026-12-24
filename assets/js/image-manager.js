
(async function () {
  try {
    // Tự xác định đường dẫn từ file JS
    const script = document.currentScript;
    const jsonUrl = new URL('images.json', script.src);

    const response = await fetch(jsonUrl);

    if (!response.ok) {
      throw new Error('Không tải được images.json');
    }

    const images = await response.json();

    // Lấy ảnh theo đường dẫn dạng home.hero
    function getImage(path) {
      return path.split('.').reduce(
        (obj, key) => obj?.[key],
        images
      );
    }

    // Gắn ảnh cho tất cả phần tử
    document.querySelectorAll('[data-image]').forEach(el => {
      const image = getImage(el.dataset.image);

      if (!image || typeof image !== 'string') return;

      if (el.tagName === 'IMG') {
        el.src = image;
      } else {
        el.style.setProperty(
          '--img',
          `url("${image}")`
        );
      }
    });

    // Hiển thị gallery
    document.querySelectorAll('[data-gallery]').forEach(el => {
      const gallery = getImage(el.dataset.gallery);

      if (!Array.isArray(gallery)) return;

      el.innerHTML = gallery.map(src =>
        `<img src="${src}" loading="lazy" alt="">`
      ).join('');
    });

  } catch (error) {
    console.error('Image Manager:', error);
  }
})();
