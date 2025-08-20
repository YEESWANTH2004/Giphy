// import React from 'react'


// interface Props{
//   query: string;
//   setQuery: (value: string) => void;
// }

// const SearchBar:React.FC<Props> = ({query, setQuery}) => {

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setQuery(e.target.value);
//   }



//   return (
//     <input type="text"
//     value={query}
//     onChange={handleChange }
//     placeholder='Search for a mood (Eg: Happy)' 
//     className='w-full px-4 py-2 border rounded-md shadow-sm'/>
//   )
// }

// export default SearchBar


import React from 'react'

interface Props {
  query: string;
  setQuery: (value: string) => void;
}

const SearchBar: React.FC<Props> = ({ query, setQuery }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  }

  return (
    <div className="relative w-full">
      <span className="absolute inset-y-0 left-0 flex items-center pl-3">
        <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      </span>
      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder='Search for a mood (Eg: Happy)'
        className="w-full pl-10 pr-4 py-2 rounded-lg border border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-md transition"
      />
    </div>
  )
}

export default SearchBar