import { buttonClass } from '../lib/buttonClass'

export default function Button({ as: Tag = 'button', variant, size, className, type, ...props }) {
  return (
    <Tag
      className={buttonClass({ variant, size, className })}
      type={Tag === 'button' ? (type ?? 'button') : undefined}
      {...props}
    />
  )
}
