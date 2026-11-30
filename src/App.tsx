import { useEffect, useState } from 'react'
import "bootstrap/dist/css/bootstrap.min.css"
import type { Konyv } from './types/types'

function App() {
  const [konyvek, setKonyvek] = useState<Konyv[]>([])

  useEffect(() => {
    async function betolt(){
      try{
        const response = await fetch("http://localhost:3000/books")
        const data:Konyv[] = await response.json()
        setKonyvek(data)
      }catch(err){
        console.error(err)
      }
    }
    betolt()
  }, [])
  

  return (
    <>
      <h1>Könyvtári könyvek</h1>

      {konyvek.map((k) => (
        <div key={k.id} className='card'>
          <div className="card-body">
            <div className="card-title">
              <input type="text"  value={k.title}/>
            </div>
            <div className="card-text">
              <input type="text"  value={k.author}/>
            </div>
            <div className="card-text">
              <input type="text"  value={k.category}/>
            </div>
            <div className="card-text">
              <input type="number"  value={k.rating}/>
            </div>
            <div className="card-text">
              <input type="number"  value={k.year}/>
            </div>
            
            <p className='card-text'>Elérhető: {k.isAvailable ? "igen" : "nem"}</p>
            <button>Mentés</button>
          </div>
        </div>
      ))}
    </>
  )
}

export default App
