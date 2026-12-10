import './App.css'
import Displaybar from './layout/displaybar/displaybar'
import Mail from './layout/mail/mail'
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
          <Mail />
        </div>
      </section>
    </div>
  )
}

export default App
