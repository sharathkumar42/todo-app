import { createContext, useState } from "react"
import Content from "./components/Content"
import Footer from "./components/Footer"
import Header from "./components/Header"

export let UserContext = createContext()

function App() {

  let [user, setUser] = useState({
    name: "Sharath",
    age : 28,
    email: "sharathkumar@gmail.com",

  })

  return (
    <UserContext.Provider value={{user}}>
      <div className="app">
        <Header />
        <Content />
        <Footer />
      </div>
    </UserContext.Provider>
  )
}

export default App
