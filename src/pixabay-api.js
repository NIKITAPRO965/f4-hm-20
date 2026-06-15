const API_KEY = '55396799-af467bce3dc1f029cc7ffe916';

export async function fetchImages(query, page) {
  try {
    const response = await fetch(
      `https://pixabay.com/api/?key=${API_KEY}&q=${query}&image_type=photo&orientation=horizontal&page=${page}&per_page=12`
    );

    if (!response.ok) {
      throw new Error('Error fetching images');
    }

    return await response.json();
  } catch (error) {
    console.error(error);
    throw error;
  }
}