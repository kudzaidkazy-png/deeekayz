window.tailwind = window.tailwind || {};
window.tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "on-error": "#690005",
                "on-secondary-fixed": "#001f26",
                "outline-variant": "#47464a",
                "on-primary-fixed": "#1c1b1d",
                "on-error-container": "#ffdad6",
                "inverse-primary": "#5f5e60",
                "surface-container-high": "#2a2a2d",
                "primary-fixed": "#e5e1e4",
                "primary-fixed-dim": "#c8c6c8",
                "outline": "#919095",
                "surface-bright": "#39393c",
                "tertiary-container": "#020036",
                "primary-container": "#09090b",
                "on-secondary-container": "#00424e",
                "surface-container-lowest": "#0e0e11",
                "secondary-container": "#03b5d3",
                "tertiary-fixed-dim": "#c0c1ff",
                "on-tertiary-fixed-variant": "#2f2ebe",
                "background": "#131316",
                "primary": "#c8c6c8",
                "secondary-fixed": "#acedff",
                "surface-variant": "#353438",
                "surface-container-highest": "#353438",
                "surface-dim": "#131316",
                "surface-container-low": "#1b1b1e",
                "tertiary": "#c0c1ff",
                "on-primary": "#313032",
                "on-surface": "#e4e1e6",
                "surface-tint": "#c8c6c8",
                "secondary-fixed-dim": "#4cd7f6",
                "on-tertiary": "#1000a9",
                "on-secondary": "#003640",
                "on-surface-variant": "#c8c5ca",
                "on-background": "#e4e1e6",
                "inverse-surface": "#e4e1e6",
                "on-tertiary-container": "#6568f3",
                "error": "#ffb4ab",
                "on-primary-fixed-variant": "#474649",
                "error-container": "#93000a",
                "on-primary-container": "#7a787b",
                "secondary": "#4cd7f6",
                "surface-container": "#1f1f22",
                "on-tertiary-fixed": "#07006c",
                "tertiary-fixed": "#e1e0ff",
                "surface": "#131316",
                "inverse-on-surface": "#303033",
                "on-secondary-fixed-variant": "#004e5c"
            },
            borderRadius: {
                DEFAULT: "0.125rem",
                lg: "0.25rem",
                xl: "0.5rem",
                full: "0.75rem"
            },
            spacing: {
                gutter: "24px",
                unit: "4px",
                "margin-mobile": "16px",
                "margin-desktop": "64px",
                "container-max": "1200px"
            },
            fontFamily: {
                "body-base": ["Inter"],
                "label-caps": ["JetBrains Mono"],
                "headline-md": ["Geist"],
                "code-sm": ["JetBrains Mono"],
                "display-lg": ["Geist"],
                "display-lg-mobile": ["Geist"]
            },
            fontSize: {
                "body-base": ["16px", { lineHeight: "1.6", fontWeight: "400" }],
                "label-caps": ["12px", { lineHeight: "1.0", letterSpacing: "0.1em", fontWeight: "600" }],
                "headline-md": ["24px", { lineHeight: "1.3", fontWeight: "600" }],
                "code-sm": ["14px", { lineHeight: "1.5", fontWeight: "400" }],
                "display-lg": ["48px", { lineHeight: "1.1", letterSpacing: "-0.05em", fontWeight: "700" }],
                "display-lg-mobile": ["32px", { lineHeight: "1.2", letterSpacing: "-0.02em", fontWeight: "700" }]
            }
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const mobileToggle = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileToggle && mobileMenu) {
        mobileToggle.addEventListener('click', () => {
            const isHidden = mobileMenu.classList.contains('hidden');
            mobileMenu.classList.toggle('hidden');
            mobileToggle.setAttribute('aria-expanded', String(!isHidden));
            mobileToggle.querySelector('span').textContent = isHidden ? 'close' : 'menu';
        });

        mobileMenu.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                mobileToggle.setAttribute('aria-expanded', 'false');
                mobileToggle.querySelector('span').textContent = 'menu';
            });
        });
    }
});
