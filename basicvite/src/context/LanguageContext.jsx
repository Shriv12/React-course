import { createContext, useState } from "react";

export const LanguageContext = createContext();

export function LanguageProvider({children}){
    const [language] = useState({
        tamilnadu: 'tamil',
        keralam: 'malayalam',
        andra: 'telugu'
    })


    return (
        <LanguageContext.Provider value={language}>
            {children}
        </LanguageContext.Provider>
    )
}