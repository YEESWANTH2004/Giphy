import React from 'react'
import { fetchGifs } from '../lib/giphy'


interface Props {
  query: string;
}

const GifGrid: React.FC<Props> = ({query}) => {


  const [gifs, setGifs] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState<boolean>(true);

  React.useEffect(() => {

    const getGifs = async () => {
      setLoading(true);
      try{
        const res = await fetchGifs(query);
        setGifs(res);
        console.log(res);
      }
      catch (error) {
        console.error("Error fetching gifs:", error);
      } finally {
        setLoading(false);
      }
    };

    getGifs();
  } , [query]);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {gifs.map((gif) => (
          <div key={gif.id} className="p-2">
            <img src={gif.images.fixed_height.url} alt={gif.title} className="w-full h-auto rounded-lg" />
          </div>
        ))}
      </div>
      {gifs.length === 0 && <p>No results found for "{query}"</p>}
    </div>
  )
}

export default GifGrid
