
import { useState } from 'react'

import Button from '../ui/Button.jsx'

export default function ArrayControls({
  initialValue,
  onApply,
  disabled = false,
}) {
  const [inputValue, setInputValue] = useState(
    initialValue.join(', '),
  )

  const [error, setError] = useState('')

  function handleApply() {
    const parsedArray = inputValue
      .split(',')
      .map((value) => Number(value.trim()))

    const containsInvalidValue = parsedArray.some(
      (value) => Number.isNaN(value),
    )

    if (containsInvalidValue) {
      setError('Enter only numbers separated by commas.')
      return
    }

    if (parsedArray.length < 2) {
      setError('Enter at least two numbers.')
      return
    }

    if (parsedArray.length > 12) {
      setError('Enter a maximum of 12 numbers.')
      return
    }

    setError('')
    onApply(parsedArray)
  }

  return (
    <div>
      <label
        htmlFor="array-input"
        className="text-body-md text-text-body"
      >
        Array values
      </label>

      <div className="flex flex-col sm:flex-row gap-sm mt-xs">
        <input
          id="array-input"
          type="text"
          value={inputValue}
          disabled={disabled}
          onChange={(event) =>
            setInputValue(event.target.value)
          }
          placeholder="42, 17, 8, 31"
          className="
            min-h-touch
            flex-1
            rounded
            border border-border
            bg-elevated
            px-md py-sm
            font-mono
            text-text-primary
            outline-none
            transition-colors
            focus:border-secondary
            disabled:cursor-not-allowed
            disabled:opacity-50
          "
        />

        <Button
          disabled={disabled}
          onClick={handleApply}
        >
          Apply Array
        </Button>
      </div>

      {error && (
        <p className="text-body-md text-error mt-xs">
          {error}
        </p>
      )}
    </div>
  )
}
