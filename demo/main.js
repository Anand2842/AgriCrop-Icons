import allIcons from "../index.js";

const iconGrid = document.getElementById('icon-grid');
const searchInput = document.getElementById('search');

function renderIcons(filter = '') {
    iconGrid.innerHTML = '';
    const filteredEntries = Object.entries(allIcons).filter(([name]) => 
        name.toLowerCase().includes(filter.toLowerCase())
    );

    filteredEntries.forEach(([name, src]) => {
        const figure = document.createElement('figure');
        figure.className = 'icon-card';
        
        // Ensure standard file naming
        // "acorn_squash" -> "acorn-squash"
        const folderName = name.replace(/_/g, '-');
        const fileName = folderName;

        const img = document.createElement('img');
        img.src = src;
        img.alt = name;
        img.classList.add('icon-image');

        const figcaption = document.createElement('figcaption');
        figcaption.textContent = name.split('_').join(' ');

        // Create Download Actions Overlay
        const downloadOverlay = document.createElement('div');
        downloadOverlay.className = 'download-actions';

        const downloadTitle = document.createElement('span');
        downloadTitle.className = 'download-title';
        downloadTitle.textContent = 'Download';
        downloadOverlay.appendChild(downloadTitle);

        const formats = [
            { label: 'SVG', path: `/icons/${folderName}/${fileName}.svg` },
            { label: '32px PNG', path: `/icons/${folderName}/${fileName}-32px.png` },
            { label: '64px PNG', path: `/icons/${folderName}/${fileName}-64px.png` }
        ];

        formats.forEach(format => {
            const link = document.createElement('a');
            link.className = 'download-link';
            link.href = format.path;
            link.download = '';
            link.textContent = format.label;
            downloadOverlay.appendChild(link);
        });

        figure.appendChild(img);
        figure.appendChild(figcaption);
        figure.appendChild(downloadOverlay);
        iconGrid.appendChild(figure);
    });
}

searchInput.addEventListener('input', (e) => {
    renderIcons(e.target.value);
});

// Initial render
renderIcons();
