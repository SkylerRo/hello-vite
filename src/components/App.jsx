import './App.css'
import Main from './Main.jsx'
import Header from './Header.jsx'
import Animals from './Animals.jsx'

function App() {

  return (
    <div>
      <Header />
      <Main />
      <Animals selectedAnimal="cat" />
      <Animals selectedAnimal="dog" />
      <Animals selectedAnimal="zebra" />
    </div>
  )
}

export default App
