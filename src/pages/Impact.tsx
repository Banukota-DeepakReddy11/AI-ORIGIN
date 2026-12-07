
import FeatureCard from '../components/FeatureCard'

function Impact() {
  return (
    <main className="content-section">
      <p className="small-heading">AI AND OUR FUTURE</p>

      <h1>
        HOW AI CHANGES <span>OUR WORLD</span>
      </h1>

      <p className="description">
        Artificial Intelligence is becoming part of our
        daily lives. It helps people work faster, learn
        new things, and solve difficult problems.
      </p>

      <div className="impact-grid">
        <div className="impact-card">
          <img src="/images/ai-education.jpg" alt="AI in education" />
          <FeatureCard
            title="Education"
            description="AI helps students learn new topics, practice skills, and understand difficult subjects."
          />
        </div>

        <div className="impact-card">
          <img src="/images/ai-healthcare.jpg" alt="AI in healthcare" />
          <FeatureCard
            title="Healthcare"
            description="AI helps doctors study medical information and support better healthcare decisions."
          />
        </div>

        <div className="impact-card">
          <img src="/images/ai-technology.jpg" alt="AI technology" />
          <FeatureCard
            title="Technology"
            description="AI powers smart assistants, recommendations, and many modern applications."
          />
        </div>

        <div className="impact-card">
          <img src="/images/ai-everyday.jpg" alt="AI in everyday life" />
          <FeatureCard
            title="Everyday Life"
            description="People use AI for translations, navigation, searching, and creative ideas."
          />
        </div>
      </div>
    </main>
  )
}

export default Impact
