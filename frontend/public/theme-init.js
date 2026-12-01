// Apply the preference before styles load to avoid a flash of the wrong theme.
(() => {
    let preference = 'system';
    try {
        const saved = localStorage.getItem('portfolio-theme');
        if (saved === 'light' || saved === 'dark') preference = saved;
    } catch { /* Browsing with storage disabled still supports system colors. */ }
    document.documentElement.dataset.themePreference = preference;
    document.documentElement.dataset.bsTheme = preference === 'system'
        ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
        : preference;
})();
