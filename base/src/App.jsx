import './App.css'
import Menu from './Components/Menu'
import bgImg from "./assets/resturant.jpg"; 


function App() {
 

  return (
   <>
  <div
    className="relative w-full min-h-screen bg-cover bg-center bg-no-repeat"
    style={{ backgroundImage: `url(${bgImg})` }}
  >
    {/* Black overlay */}
    <div className="absolute inset-0 bg-black/30"></div>

    {/* Actual page content */}
    <div className="relative z-10 p-4">
      <div className="border-8 border-stone-900 rounded-lg bg-white/20 backdrop-blur-sm">
        <h1 className="text-3xl font-bold font-sans p-3 text-2xl text-center text-white">
          Menu
        </h1>

        <Menu />
      </div>
    </div>
  </div>
</>
  )
}

export default App
