import './App.css'
import Displaybar from './layout/displaybar/displaybar'
import Navbar from './layout/navbar/navbar'
import Sidebar from './layout/sidebar/sidebar'

function App() {
  return (
    <div>
      <Navbar />
      <section>
        <Sidebar />
        <div>
          <Displaybar />
        </div>
      </section>
    </div>
  )
}

export default App
