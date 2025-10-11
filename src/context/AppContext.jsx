import { Children, createContext, useContext, useState } from "react";


export const AppContext = createContext();


export const AppContextProvider = ({Children}) =>{
    const [user , setUser] = useState(null);
    const contextValue = {
              user
    }

    return(
        <AppContext.Provider value={contextValue}>
            {Children}
        </AppContext.Provider>
    )
}

export const useAppContext = () => {
    return useContext(AppContext);  
}