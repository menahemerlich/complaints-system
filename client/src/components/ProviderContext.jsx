import { useState } from 'react'
import { createContext } from 'react'

const UseProvider = createContext()

function ProviderContext({ children }) {
    const [connected, setConnected] = useState(true)
    
    return (
        <UseProvider value={{ connected, setConnected }}>
            {children}
        </UseProvider>
    )
}

export { ProviderContext, UseProvider }