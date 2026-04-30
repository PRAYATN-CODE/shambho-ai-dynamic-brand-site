export function getBrandName(domain: string | null | undefined): string {
    if (!domain) return "Our Brand";
    
    // remove port if exists
    let host = domain.split(':')[0];
    
    // remove subdomains like www.
    host = host.replace(/^www\./, '');
    
    if (host === 'localhost') return "Localhost";
    
    const parts = host.split('.');
    if (parts.length >= 2) {
        // take the string before the last dot (e.g., brand from brand.com)
        const brandPart = parts[parts.length - 2];
        return brandPart.charAt(0).toUpperCase() + brandPart.slice(1);
    }
    
    return host.charAt(0).toUpperCase() + host.slice(1);
}
