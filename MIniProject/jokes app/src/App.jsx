import { useEffect, useState } from 'react'

const JOKE_API = 'https://v2.jokeapi.dev/joke/Any?type=twopart&safe-mode'

function App() {
  const [joke, setJoke] = useState(null)
  const [refreshKey, setRefreshKey] = useState(0)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    const controller = new AbortController()

    async function getJoke() {
      setStatus('loading')

      try {
        const response = await fetch(JOKE_API, {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error('Could not load a joke.')
        }

        const data = await response.json()

        if (!data.setup || !data.delivery) {
          throw new Error('The joke response was incomplete.')
        }

        setJoke(data)
        setStatus('success')
      } catch (error) {
        if (error.name !== 'AbortError') {
          setStatus('error')
        }
      }
    }

    getJoke()

    return () => controller.abort()
  }, [refreshKey])

  function getNewJoke() {
    setRefreshKey((key) => key + 1)
  }

  return (
    <div className="app">
      <header className="navbar">
        <span className="brand">Find Jokes</span>
      </header>

      <main>
        <section className="joke-card" aria-live="polite">
          {status === 'loading' && (
            <p className="message">Finding a good joke...</p>
          )}

          {status === 'error' && (
            <p className="message error">
              Could not load a joke. Please try again.
            </p>
          )}

          {status === 'success' && joke && (
            <>
              <p id="setup" className="setup">
                {joke.setup}
              </p>
              <p id="delivery" className="delivery">
                {joke.delivery}
              </p>
            </>
          )}

          <hr />
          <button
            type="button"
            className="refresh-button"
            onClick={getNewJoke}
            disabled={status === 'loading'}
          >
            {status === 'loading' ? 'Loading...' : 'Refresh'}
          </button>
        </section>
      </main>
    </div>
  )
}

export default App
