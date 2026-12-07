
type FeatureCardProps = {
  title: string
  description: string
}

// Displays one AI feature card
function FeatureCard({ title, description }: FeatureCardProps) {
  return (
    <div className="info-card">
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  )
}

export default FeatureCard
