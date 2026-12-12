import { useState } from 'react'
import Buttons from './Components/buttons.jsx'
import Information from './Components/information.jsx'
import Submit from './Components/submit.jsx'
import Thankyou from './Components/Thankyou.jsx'

function App() {
  const [rating, setRating] = useState(null)
  const [isSubmitted, setIsSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    if (rating !== null) setIsSubmitted(true)
  }

  return (
    <main className="flex min-h-svh items-center justify-center p-6">
      {isSubmitted ? (
        <Thankyou rating={rating} />
      ) : (
        <Information>
          <form onSubmit={handleSubmit}>
            <Buttons rating={rating} setRating={setRating} />
            <Submit disabled={rating === null} />
          </form>
        </Information>
      )}
    </main>
  )
}

export default App
