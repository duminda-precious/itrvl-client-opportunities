import { useId } from 'react'
import './Dialog.css'

export type Choice = {
  id: string
  /** The first line, for example the itinerary's name. */
  title: string
  /** A second line, for example its dates and Sell Price. */
  detail?: string
}

export type ChoiceListProps = {
  /** What is being chosen, for example "New lead". */
  legend: string
  choices: Choice[]
  /** The id of the chosen one. One is always chosen. */
  value: string
  onChange: (id: string) => void
  /** Puts focus on the chosen one when the dialog opens. */
  autoFocus?: boolean
}

/** Pick one of a few. A part of the Dialog, used by Dialog/ChooseLead. */
export function ChoiceList({ legend, choices, value, onChange, autoFocus = false }: ChoiceListProps) {
  const name = useId()
  return (
    <fieldset className="ds-choice-list">
      <legend className="ds-choice-list__legend">{legend}</legend>
      {choices.map((choice) => (
        <label className="ds-choice-list__option" key={choice.id}>
          <input
            className="ds-choice-list__input"
            type="radio"
            name={name}
            value={choice.id}
            checked={choice.id === value}
            autoFocus={autoFocus && choice.id === value}
            data-autofocus={autoFocus && choice.id === value ? '' : undefined}
            onChange={() => onChange(choice.id)}
          />
          <span className="ds-choice-list__text">
            <span className="ds-choice-list__title">{choice.title}</span>
            {choice.detail ? <span className="ds-choice-list__detail">{choice.detail}</span> : null}
          </span>
        </label>
      ))}
    </fieldset>
  )
}
