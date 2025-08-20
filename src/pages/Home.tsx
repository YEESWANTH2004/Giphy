// import GifGrid from "@/components/GifGrid"
// import SearchBar from "@/components/SearchBar"
// import React from 'react'

// const Home = () => {

//   const [query, setQuery] = React.useState("happy");


  
//   return (
//     <div className="w-full max-w-2xl mx-auto text-center p-4 space-y-4">
//       <h1 className="text-3xl font-bold">Gif Quest</h1>
//       <SearchBar query = {query} setQuery = {setQuery}/>
//       <GifGrid query={query}/>
//     </div>
//   )
// }

// export default Home



import GifGrid from "@/components/GifGrid"
import SearchBar from "@/components/SearchBar"
import React from 'react'

const Home = () => {
  const [query, setQuery] = React.useState("happy");

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-pink-400 to-yellow-300 flex flex-col items-center justify-start py-10 px-4">
      <div className="w-full max-w-2xl mx-auto text-center space-y-6 bg-white/80 rounded-2xl shadow-xl p-8">
        <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-yellow-500 mb-2 drop-shadow-lg">
          Gif Quest
        </h1>
        <p className="text-lg text-gray-700 mb-4 font-medium">
          Find the perfect GIF for any mood!
        </p>
        <div className="mb-6">
          <SearchBar query={query} setQuery={setQuery} />
        </div>
        <GifGrid query={query} />
      </div>
    </div>
  )
}

export default Home