import React, { useContext } from 'react'
import { LanguageContext } from '../context/LanguageContext'

function Lang3() {
    const language = useContext(LanguageContext)
    // console.log(language);
    

  return (
    <>
    <p>{language.tamilnadu}</p>
    <p>{language.keralam}</p>
    <p>{language.andra}</p>
    </>
  )
}

export default Lang3