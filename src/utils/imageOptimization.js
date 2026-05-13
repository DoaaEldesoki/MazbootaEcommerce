// Image optimization utility
export const optimizeImageUrl = (imageUrl, width = null, quality = 80) => {
  if (!imageUrl) return null;
  
  // For local assets, just return as is
  if (imageUrl.startsWith('/') || imageUrl.includes('assets')) {
    return imageUrl;
  }
  
  // If you're using an image CDN service in the future, you can implement it here
  return imageUrl;
};

// Lazy load images with intersection observer
export const useLazyLoadImage = (ref) => {
  if (!ref.current) return;

  const imageElements = ref.current.querySelectorAll('img[data-lazy]');
  
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-lazy');
          imageObserver.unobserve(img);
        }
      });
    });

    imageElements.forEach(img => imageObserver.observe(img));
  }
};

// Preload critical images
export const preloadImage = (src) => {
  const img = new Image();
  img.src = src;
};

// Generate srcset for responsive images
export const generateSrcSet = (basePath, filename) => {
  return `${basePath}/${filename} 1x, ${basePath}/${filename} 2x`;
};
