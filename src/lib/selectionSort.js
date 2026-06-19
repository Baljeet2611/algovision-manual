
export function generateSelectionSortSteps(inputArray) {
  if (!Array.isArray(inputArray) || inputArray.length < 2) {
    throw new Error('Input must contain at least two numbers.')
  }

  const array = [...inputArray]
  const steps = []
  const sortedIndexes = new Set()

  function createStep({
    comparing = [],
    swapping = [],
    description,
    type,
    pseudocodeLine = 0,
  }) {
    return {
      array: [...array],
      comparing,
      swapping,
      sorted: [...sortedIndexes],
      description,
      type,
      pseudocodeLine,
      codeLine: 0,
    }
  }

  steps.push(
    createStep({
      description: 'Selection Sort is ready to begin.',
      type: 'initial',
      pseudocodeLine: 0,
    }),
  )

  for (let i = 0; i < array.length - 1; i++) {
    let minimumIndex = i

    steps.push(
      createStep({
        comparing: [i],
        description: `${array[i]} is the current minimum value.`,
        type: 'selecting',
        pseudocodeLine: 1,
      }),
    )

    for (let j = i + 1; j < array.length; j++) {
      steps.push(
        createStep({
          comparing: [minimumIndex, j],
          description: `Comparing ${array[minimumIndex]} and ${array[j]}.`,
          type: 'comparing',
          pseudocodeLine: 2,
        }),
      )

      if (array[j] < array[minimumIndex]) {
        minimumIndex = j

        steps.push(
          createStep({
            comparing: [i, minimumIndex],
            description: `${array[minimumIndex]} is the new minimum value.`,
            type: 'minimum',
            pseudocodeLine: 3,
          }),
        )
      }
    }

    if (minimumIndex !== i) {
      const temporaryValue = array[i]
      array[i] = array[minimumIndex]
      array[minimumIndex] = temporaryValue

      steps.push(
        createStep({
          swapping: [i, minimumIndex],
          description: `Swapping ${array[minimumIndex]} and ${array[i]}.`,
          type: 'swapping',
          pseudocodeLine: 4,
        }),
      )
    }

    sortedIndexes.add(i)

    steps.push(
      createStep({
        description: `${array[i]} is now in its final position.`,
        type: 'sorted',
        pseudocodeLine: 5,
      }),
    )
  }

  sortedIndexes.add(array.length - 1)

  steps.push(
    createStep({
      description: 'Selection Sort is complete.',
      type: 'completed',
      pseudocodeLine: 6,
    }),
  )

  return steps
}

