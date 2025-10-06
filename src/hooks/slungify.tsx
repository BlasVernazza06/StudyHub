export const deslugify = (slug: string): string => {
    if (!slug) return "";
  
    const decoded = decodeURIComponent(slug);
  
    return decoded
      .replace(/-/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .split(" ")
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(" ");
};
  