import React from 'react'

function SearchBar({search,handleSearch}) {
  console.log("SeachBar Rendered");
  return (
    <input
      type="text"
      placeholder="Search Patient..."
      value={search}
      onChange={handleSearch}
      className="search"
    />
  )
}

export default React.memo(SearchBar);