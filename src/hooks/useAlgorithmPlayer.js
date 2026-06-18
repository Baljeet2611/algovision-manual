
import { useEffect, useState } from 'react'

export default function useAlgorithmPlayer(steps) {
  const [stepIndex, setStepIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [speed, setSpeed] = useState(700)

  const lastStepIndex = Math.max(steps.length - 1, 0)
  const currentStep = steps[stepIndex] ?? null

  const isFirstStep = stepIndex === 0
  const isLastStep = stepIndex === lastStepIndex

  useEffect(() => {
    if (!isPlaying) {
      return
    }

    if (isLastStep) {
      setIsPlaying(false)
      return
    }

    const timerId = setTimeout(() => {
      setStepIndex((previousIndex) =>
        Math.min(previousIndex + 1, lastStepIndex),
      )
    }, speed)

    return () => {
      clearTimeout(timerId)
    }
  }, [
    isPlaying,
    isLastStep,
    lastStepIndex,
    stepIndex,
    speed,
  ])

  function previousStep() {
    setIsPlaying(false)

    setStepIndex((previousIndex) =>
      Math.max(previousIndex - 1, 0),
    )
  }

  function nextStep() {
    setIsPlaying(false)

    setStepIndex((previousIndex) =>
      Math.min(previousIndex + 1, lastStepIndex),
    )
  }

  function togglePlayback() {
    if (isLastStep) {
      setStepIndex(0)
      setIsPlaying(true)
      return
    }

    setIsPlaying((previousPlayingState) =>
      !previousPlayingState,
    )
  }

  function resetSteps() {
    setIsPlaying(false)
    setStepIndex(0)
  }

  function changeSpeed(newSpeed) {
    setSpeed(newSpeed)
  }

  return {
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
  }
}
