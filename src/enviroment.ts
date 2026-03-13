
const env = import.meta.env.VITE_ENVIRONMENT || 'development';
const baseDomain = import.meta.env.VITE_BASE_DOMAIN_URL || 'example.com';
function getBackendUrl() {
    switch (env) {
        case 'production':
            return `https://api.${baseDomain}`;
        case 'staging':
            return `https://api.nonprod.${baseDomain}`;
        case 'development':
        default:
            return `https://localhost:8444`;
    }
}
export const baseLogoUrl = `https://auidoplayer.${baseDomain}/exclude/logos/`;
export const defaultLogoUrl = `${baseLogoUrl}/default.png`;
export const backendBaseUrl = getBackendUrl();