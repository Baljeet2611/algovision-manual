
import { generateBubbleSortSteps } from './bubbleSort.js'
import { generateSelectionSortSteps } from './selectionSort.js'

export const ALGORITHM_REGISTRY = {
  'bubble-sort': {
    id: 'bubble-sort',
    name: 'Bubble Sort',
    category: 'Sorting',
    difficulty: 'Easy',
    description:
      'Repeatedly compare adjacent elements and swap them when they are in the wrong order.',
    pseudocode: [
      'Start Bubble Sort',
      'Repeat passes through the array',
      'Compare adjacent values',
      'Check whether left value is greater',
      'Swap the two values',
      'Mark the final position as sorted',
      'Sorting complete',
    ],
    generateSteps: generateBubbleSortSteps,
  },

  'selection-sort': {
    id: 'selection-sort',
    name: 'Selection Sort',
    category: 'Sorting',
    difficulty: 'Easy',
    description:
      'Find the smallest value in the unsorted section and place it in its correct position.',
    pseudocode: [
      'Start Selection Sort',
      'Choose the current boundary value',
      'Search for the smallest remaining value',
      'Remember the new minimum index',
      'Swap minimum with the boundary value',
      'Mark the boundary as sorted',
      'Sorting complete',
    ],
    generateSteps: generateSelectionSortSteps,
  },
}

