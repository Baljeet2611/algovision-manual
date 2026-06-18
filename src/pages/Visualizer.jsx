
import { useParams } from 'react-router-dom'

import { ALGORITHM_REGISTRY } from '../lib/algorithmRegistry.js'
import useAlgorithmPlayer from '../hooks/useAlgorithmPlayer.js'

import Card from '../components/ui/Card.jsx'
import Badge from '../components/ui/Badge.jsx'
import Button from '../components/ui/Button.jsx'
import VisualizerCanvas from '../components/visualizer/VisualizerCanvas.jsx'

export default function Visualizer() {
  const { id } = useParams()

  const algorithm = ALGORITHM_REGISTRY[id]

  const steps = algorithm
    ? algorithm.generateSteps([42, 17, 8, 31])
    : []

  const {
    stepIndex,
    currentStep,
    isFirstStep,
    isLastStep,
    isPlaying,
    speed,
    previousStep,
    nextStep,
    togglePlayback,
    resetSteps,
    changeSpeed,
  } = useAlgorithmPlayer(steps)

  if (!algorithm) {
    return (
      <main className="min-h-screen bg-background text-text-primary">
        <div className="max-w-5xl mx-auto px-md py-xl">
          <h1 className="text-headline-lg">
            Algorithm not found
          </h1>

          <p className="text-body-lg text-text-body mt-sm">
            The algorithm "{id}" does not exist.
          </p>
        </div>
      </main>
    )
  }

  if (!currentStep) {
    return (
      <main className="min-h-screen bg-background text-text-primary">
        <div className="max-w-5xl mx-auto px-md py-xl">
          <h1 className="text-headline-lg">
            No visualizer steps found
          </h1>

          <p className="text-body-lg text-text-body mt-sm">
            This algorithm did not generate any visualization steps.
          </p>
        </div>
      </main>
    )
  }

  const comparingIndexes = currentStep.comparing ?? []
  const swappingIndexes = currentStep.swapping ?? []
  const sortedIndexes = currentStep.sorted ?? []

  return (
    <main className="min-h-screen bg-background text-text-primary">
      <div className="max-w-5xl mx-auto px-md py-xl">
        {/* Algorithm information */}
        <Card className="p-lg">
          <Badge variant="secondary">
            {algorithm.category}
          </Badge>

          <h1 className="text-headline-lg mt-md">
            {algorithm.name}
          </h1>

          <p className="text-body-lg text-text-body mt-sm">
            {algorithm.description}
          </p>

          <p className="text-label-caps text-primary uppercase tracking-widest mt-lg">
            Difficulty: {algorithm.difficulty}
          </p>
        </Card>

        {/* Visualizer */}
        <section className="mt-lg">
          <div className="flex items-center justify-between gap-md mb-sm">
            <h2 className="text-headline-sm text-text-primary">
              Visualizer State
            </h2>

            <span className="font-mono text-code-md text-secondary">
              Step {stepIndex + 1} of {steps.length}
            </span>
          </div>

          <Card className="p-md bg-code-surface">
            {/* Current step header */}
            <div className="flex items-center justify-between gap-md">
              <p className="text-label-caps text-secondary uppercase tracking-widest">
                Current Step
              </p>

              <p className="text-label-caps text-text-secondary uppercase tracking-widest">
                {currentStep.type}
              </p>
            </div>

            {/* Array bars */}
            <VisualizerCanvas step={currentStep} />

            {/* Step description */}
            <p className="text-body-md text-text-body mt-md">
              {currentStep.description}
            </p>

            {/* Temporary debugging information */}
            <div className="mt-sm flex flex-col gap-xs">
              <p className="font-mono text-code-md text-text-secondary">
                Comparing: [{comparingIndexes.join(', ')}]
              </p>

              <p className="font-mono text-code-md text-text-secondary">
                Swapping: [{swappingIndexes.join(', ')}]
              </p>

              <p className="font-mono text-code-md text-text-secondary">
                Sorted: [{sortedIndexes.join(', ')}]
              </p>
            </div>

            {/* Playback speed */}
            <div className="mt-lg">
              <p className="text-body-md text-text-body mb-sm">
                Playback Speed
              </p>

              <div className="flex flex-wrap gap-sm">
                <Button
                  variant={speed === 1200 ? 'secondary' : 'ghost'}
                  onClick={() => changeSpeed(1200)}
                >
                  Slow
                </Button>

                <Button
                  variant={speed === 700 ? 'secondary' : 'ghost'}
                  onClick={() => changeSpeed(700)}
                >
                  Normal
                </Button>

                <Button
                  variant={speed === 350 ? 'secondary' : 'ghost'}
                  onClick={() => changeSpeed(350)}
                >
                  Fast
                </Button>
              </div>
            </div>

            {/* Playback controls */}
            <div className="flex flex-wrap items-center justify-between gap-sm mt-lg">
              <Button
                variant="ghost"
                disabled={isFirstStep || isPlaying}
                onClick={previousStep}
              >
                Previous
              </Button>

              <Button
                variant="secondary"
                onClick={togglePlayback}
              >
                {isPlaying
                  ? 'Pause'
                  : isLastStep
                    ? 'Replay'
                    : 'Play'}
              </Button>

              <Button
                variant="ghost"
                disabled={isFirstStep}
                onClick={resetSteps}
              >
                Reset
              </Button>

              <Button
                disabled={isLastStep || isPlaying}
                onClick={nextStep}
              >
                Next
              </Button>
            </div>
          </Card>
        </section>
      </div>
    </main>
  )
}
