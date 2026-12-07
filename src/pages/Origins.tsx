
import FeatureCard from '../components/FeatureCard'

function Origins() {
  return (
    <main className="content-section">
      <p className="small-heading">THE BEGINNING OF AI</p>

      <h1>
        WHERE DID <span>AI BEGIN?</span>
      </h1>

      <p className="description">
        Artificial Intelligence started as an idea of
        creating machines that could think and solve
        problems like humans.
      </p>

      <div className="history-images">
        <div>
          <img
            src="/images/alan-turing.jpg"
            alt="Historical portrait of Alan Turing"
            className="history-image"
          />
          <p>Alan Turing – A pioneer of computer science</p>
        </div>

        <div>
          <img
            src="/images/ai-history.jpg"
            alt="Early computers from the history of AI"
            className="history-image"
          />
          <p>Early computers and the development of AI</p>
        </div>
      </div>

      <FeatureCard
        title="1950 – Alan Turing"
        description="Alan Turing introduced an important idea about whether machines could think. His work helped shape the future of computer science and AI."
      />

      <FeatureCard
        title="1956 – The Birth of AI"
        description="The term Artificial Intelligence was introduced at the Dartmouth workshop. John McCarthy was one of the important people behind this event."
      />

      <FeatureCard
        title="AI Today"
        description="AI has grown from an early research idea into technology used in education, business, healthcare, and everyday life."
      />
    </main>
  )
}

export default Origins
