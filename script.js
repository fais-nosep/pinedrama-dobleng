window.addEventListener('load', () => {
    const loader = document.getElementById('loading-screen');
    loader.style.opacity = '0';
    setTimeout(() => loader.style.display = 'none', 500);
});

document.getElementById('search').addEventListener('input', async (e) => {
    const query = e.target.value;
    if (query.length > 2) {
        const res = await fetch(`/api/search?q=${query}`);
        const data = await res.json();
        console.log(data); // Hasil scraping muncul di sini
    }
});
