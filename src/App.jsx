import './App.css'
import { Bookmark } from 'lucide-react'

const App = () => {

  return (
    <>
      <div className='parent'>
        <div className='card'>

          <div className='top'>
            <img 
              src='data:image/png;base64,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' 
              alt=''
            />

            <button>
              save <Bookmark size={18}/>
            </button>
          </div>

          <div className='center'>
            <h3> Amazon <span>5 days ago</span></h3>
            <h2>Senior UI/UX Designer</h2>
            <div>
              <h4> Part Time</h4>
              <h4> Senior Level</h4>
            </div>
          </div>

          <div className='bottom'>
            <div>
              <h3>$120/hr</h3>
              <p>Mumbai,India</p>
            </div>
            <button>Apply Now</button>
          </div>

        </div>
      </div>
    </>
  )
}

export default App
