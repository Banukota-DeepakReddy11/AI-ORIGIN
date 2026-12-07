
function Home() {
  return (
    <main className="hero-section">
      <p className="small-heading">DISCOVER THE FUTURE</p>

      <h1>
        THE WORLD OF
        <br />
        <span>ARTIFICIAL INTELLIGENCE</span>
      </h1>

      <p className="description">
        From a simple idea to a powerful invention,
        artificial intelligence is changing the way we
        learn, work, and experience the world.
      </p>

      <a href="/origins" className="explore-button">
        EXPLORE AI →
      </a>

      <img
        src="/images/ai-home.jpg"
        alt="Futuristic artificial intelligence technology"
        className="home-image"
      />

      <div className="hero-info">
        <div>
          <h3>1956</h3>
          <p>AI was officially introduced</p>
        </div>

        <div>
          <h3>∞</h3>
          <p>Possibilities for the future</p>
        </div>
      </div>
    </main>
  )
}

export default Home
