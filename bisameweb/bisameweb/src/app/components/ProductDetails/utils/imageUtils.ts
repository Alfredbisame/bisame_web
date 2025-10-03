// Function to add width and height to image URL in the format /500/500
export const getImageUrl = (imageLink: string, width = 500, height = 500): string => {
  if (!imageLink) return '/f4.png';
  
  // Replace image. with images. as in the original code
  let url = imageLink.replaceAll("image.", "images.");
  
  // Add dimensions in the path format /width/height
  // First check if it already has dimensions
  if (!url.match(/\/\d+\/\d+$/)) {
    // Remove any trailing slash if present
    url = url.replace(/\/$/, '');
    // Append the dimensions
    url = `${url}/${width}/${height}`;
  }
  
  return url;
};
