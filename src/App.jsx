import { Outlet } from 'react-router'
import { useState } from 'react'
import Footer from './components/footer.jsx'
import Header from './components/header.jsx'
import Nav from './components/nav.jsx'

function App() {
  const [title, setTitle] = useState("Home");

  return (
    <>
      <Header title={title} />
      <Nav />
      <Outlet context={setTitle} />
      <Footer />
    </>
  )
}

export default App
