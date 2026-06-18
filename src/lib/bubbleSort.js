
export function generateBubbleSortSteps(inputArray) {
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
  }) {
    return {
      array: [...array],
      comparing,
      swapping,
      sorted: [...sortedIndexes],
      description,
      pseudocodeLine: 0,
      codeLine: 0,
      type,
    }
  }

  steps.push(
    createStep({
      description: 'Bubble Sort is ready to begin.',
      type: 'initial',
    }),
  )

  for (let i = 0; i < array.length - 1; i++) {
    let swapped = false

    for (let j = 0; j < array.length - i - 1; j++) {
      const leftValue = array[j]
      const rightValue = array[j + 1]

      steps.push(
        createStep({
          comparing: [j, j + 1],
          description: `Comparing ${leftValue} and ${rightValue}.`,
          type: 'comparing',
        }),
      )

      if (leftValue > rightValue) {
        array[j] = rightValue
        array[j + 1] = leftValue
        swapped = true

        steps.push(
          createStep({
            swapping: [j, j + 1],
            description: `${leftValue} is greater than ${rightValue}, so swap them.`,
            type: 'swapping',
          }),
        )
      }
    }

    const sortedIndex = array.length - 1 - i
    sortedIndexes.add(sortedIndex)

    steps.push(
      createStep({
        description: `${array[sortedIndex]} is now in its final position.`,
        type: 'sorted',
      }),
    )

    if (!swapped) {
      break;
    }
  }

  for (let index = 0; index < array.length; index++) {
    sortedIndexes.add(index)
  }

  steps.push(
    createStep({
      description: 'Bubble Sort is complete.',
      type: 'completed',
    }),
  )

  return steps
}

