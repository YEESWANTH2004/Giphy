export const fetchGifs = async (query: string) => { 
  const apiKey = import.meta.env.VITE_GIPHY_API_KEY;

  const url = `https://api.giphy.com/v1/gifs/search?api_key=${apiKey}&q=${query}&limit=12&offset=0&rating=g&lang=en`;

  const res = await fetch(url);
  const data = await res.json();
  
  return data.data
}