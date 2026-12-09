import { useAppointment } from './AppointmentContext'
import Button from '../Button'

/** Any “Book appointment” trigger. `prefill` may preset speciality / treatment. */
export default function AppointmentButton({ prefill, children = 'Book appointment', onClick, ...props }) {
  const { openAppointment } = useAppointment()
  return (
    <Button
      aria-haspopup="dialog"
      onClick={(e) => {
        onClick?.(e)
        openAppointment(prefill)
      }}
      {...props}
    >
      {children}
    </Button>
  )
}
