import { generateBubbleSortSteps } from './bubbleSort.js'

export const ALGORITHM_REGISTRY = {
  'bubble-sort': {
    id: 'bubble-sort',
    name: 'Bubble Sort',
    category: 'Sorting',
    difficulty: 'Easy',
    description:
      'Repeatedly compare adjacent elements and swap them when they are in the wrong order.',
    generateSteps: generateBubbleSortSteps,
  },
}