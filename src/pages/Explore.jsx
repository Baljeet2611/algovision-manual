import { useNavigate } from 'react-router-dom'

import { ALGORITHM_REGISTRY } from '../lib/algorithmRegistry.js'

import Card from '../components/ui/Card.jsx'
import Badge from '../components/ui/Badge.jsx'
import Button from '../components/ui/Button.jsx'

export default function Explore() {
  const navigate = useNavigate()

  const algorithms = Object.values(ALGORITHM_REGISTRY)

  return (
    <main className="min-h-screen bg-background text-text-primary">
      <div className="max-w-5xl mx-auto px-md py-xl">
        <h1 className="text-headline-lg">
          Explore Algorithms
        </h1>

        <p className="text-body-lg text-text-body mt-sm">
          Choose an algorithm to learn and visualise.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-md mt-xl">
          {algorithms.map((algorithm) => (
            <Card
              key={algorithm.id}
              className="p-lg"
              hoverable
            >
              <Badge variant="secondary">
                {algorithm.category}
              </Badge>

              <h2 className="text-headline-sm mt-md">
                {algorithm.name}
              </h2>

              <p className="text-body-md text-text-body mt-sm">
                {algorithm.description}
              </p>

              <p className="text-label-caps text-primary uppercase tracking-widest mt-md">
                Difficulty: {algorithm.difficulty}
              </p>

              <Button
                className="mt-lg"
                onClick={() =>
                  navigate(`/visualizer/${algorithm.id}`)
                }
              >
                Visualise
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </main>
  )
}