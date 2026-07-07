import React, { createContext, useState } from 'react'
export const SearchContext=createContext()

function SearchContextShare({children}) {
  const [searchKey,setSearchKey]=useState('') //For SHaring data globally
  return (
    <SearchContext.Provider value={{searchKey,setSearchKey}}>
      {children}      
    </SearchContext.Provider>
  )
}

export default SearchContextShare