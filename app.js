// Odtwarzacz Google Drive - Logika aplikacji

function extractFileId(url) {
    // Format: https://drive.google.com/file/d/FILE_ID/view
    let match = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (match) return match[1];

    // Format: https://drive.google.com/open?id=FILE_ID
    match = url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    if (match) return match[1];

    // Format: https://drive.google.com/uc?id=FILE_ID
    match = url.match(/\/uc\?.*id=([a-zA-Z0-9_-]+)/);
    if (match) return match[1];

    // Maybe it's just the file ID directly
    if (/^[a-zA-Z0-9_-]{20,}$/.test(url.trim())) {
        return url.trim();
    }

    return null;
}

function showError(message) {
    const errorEl = document.getElementById('errorMsg');
    errorEl.textContent = message;
    errorEl.style.display = 'block';

    setTimeout(() => {
        errorEl.style.display = 'none';
    }, 5000);
}

function loadVideo() {
    const input = document.getElementById('driveLink');
    const container = document.getElementById('videoContainer');
    const url = input.value.trim();

    if (!url) {
        showError('Proszę wkleić link do Google Drive');
        return;
    }

    const fileId = extractFileId(url);

    if (!fileId) {
        showError('Nieprawidłowy format linku Google Drive. Sprawdź instrukcje poniżej.');
        return;
    }

    // Create embed URL for Google Drive preview
    const embedUrl = `https://drive.google.com/file/d/${fileId}/preview`;

    container.innerHTML = `
        <iframe 
            src="${embedUrl}" 
            allow="autoplay; encrypted-media; fullscreen" 
            allowfullscreen>
        </iframe>
    `;
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('driveLink');

    // Allow pressing Enter to load video
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            loadVideo();
        }
    });

    // Auto-focus input on page load
    input.focus();

    // Check if URL contains a link parameter
    const urlParams = new URLSearchParams(window.location.search);
    const linkParam = urlParams.get('link');

    if (linkParam) {
        input.value = decodeURIComponent(linkParam);
        loadVideo();
    }
});
