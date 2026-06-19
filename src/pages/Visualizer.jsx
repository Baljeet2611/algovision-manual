
import { useState } from 'react'
import { useParams } from 'react-router-dom'

import { ALGORITHM_REGISTRY } from '../lib/algorithmRegistry.js'
import useAlgorithmPlayer from '../hooks/useAlgorithmPlayer.js'

import Card from '../components/ui/Card.jsx'
import Badge from '../components/ui/Badge.jsx'
import Button from '../components/ui/Button.jsx'

import ArrayControls from '../components/visualizer/ArrayControls.jsx'
import VisualizerCanvas from '../components/visualizer/VisualizerCanvas.jsx'
import VisualizerLegend from '../components/visualizer/VisualizerLegend.jsx'
import PseudocodePanel from '../components/visualizer/PseudocodePanel.jsx'

export default function Visualizer() {
  const { id } = useParams()

  const [inputArray, setInputArray] = useState([
    42,
    17,
    8,
    31,
  ])

  const algorithm = ALGORITHM_REGISTRY[id]

  const steps = algorithm
    ? algorithm.generateSteps(inputArray)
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

  function handleApplyArray(newArray) {
    setInputArray(newArray)
    resetSteps()
  }

  if (!algorithm) {
    return (
      <main className="min-h-screen bg-background text-text-primary">
        <div className="max-w-5xl mx-auto px-md py-xl">
          <h1 className="text-headline-lg">
            Algorithm not found
          </h1>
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
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background text-text-primary">
      <div className="max-w-5xl mx-auto px-md py-xl">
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

        <Card className="p-lg mt-lg">
          <ArrayControls
            initialValue={inputArray}
            onApply={handleApplyArray}
            disabled={isPlaying}
          />
        </Card>

        <section className="mt-lg">
          <div className="flex items-center justify-between gap-md mb-sm">
            <h2 className="text-headline-sm">
              Visualizer State
            </h2>

            <span className="font-mono text-code-md text-secondary">
              Step {stepIndex + 1} of {steps.length}
            </span>
          </div>

          <Card className="p-md bg-code-surface">
            <div className="flex items-center justify-between gap-md">
              <p className="text-label-caps text-secondary uppercase tracking-widest">
                Current Step
              </p>

              <p className="text-label-caps text-text-secondary uppercase tracking-widest">
                {currentStep.type}
              </p>
            </div>

            <VisualizerCanvas step={currentStep} />

            <div className="mt-md">
              <VisualizerLegend />
            </div>

            <p className="text-body-md text-text-body mt-md">
              {currentStep.description}
            </p>

            <PseudocodePanel
              lines={algorithm.pseudocode}
              activeLine={currentStep.pseudocodeLine}
            />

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
