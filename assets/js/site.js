// Where a row lists several images (data-images), show a random one each time the page loads.
document.querySelectorAll('[data-images]').forEach((img) => {
  try {
    const list = JSON.parse(img.dataset.images);
    if (Array.isArray(list) && list.length) img.src = list[Math.floor(Math.random() * list.length)];
  } catch (e) { /* keep the default image */ }
});
