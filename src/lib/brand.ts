export function getBrandName(domain: string | null | undefined): string {
    if (!domain) return "Our Brand";
    
    // 1. Remove protocol (http:// or https://) if it was passed by mistake
    let host = domain.replace(/^https?:\/\//, '');
    
    // 2. Remove any paths or trailing slashes (e.g., /about or /)
    host = host.split('/')[0];

    // 3. Remove port if exists (e.g., :3000)
    host = host.split(':')[0];
    
    // 4. Remove subdomains like www.
    host = host.replace(/^www\./, '');
    
    if (host === 'localhost') return "Localhost";
    
    // 5. Split by dot and ALWAYS take the FIRST part
    // 'simplagents.vercel.app' -> 'simplagents'
    // 'simplagents.com' -> 'simplagents'
    const parts = host.split('.');
    const brandPart = parts[0];
    
    if (!brandPart) return "Our Brand";

    // Capitalize the first letter
    return brandPart.charAt(0).toUpperCase() + brandPart.slice(1);
}