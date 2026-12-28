import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import IconButton from '@mui/material/IconButton'

interface Props {
  direction: 'previous' | 'next'
  month: number
  goTo: (month: number) => void
}

/** Arrow to the month before or after the given one. Disabled at the ends of the year. */
export default function MonthButton({ direction, month, goTo }: Props) {
  const isPrevious = direction === 'previous'
  const target = isPrevious ? month - 1 : month + 1
  const Icon = isPrevious ? ChevronLeftIcon : ChevronRightIcon

  return (
    <IconButton
      size="large"
      aria-label={isPrevious ? 'Föregående månad' : 'Nästa månad'}
      disabled={target < 1 || target > 12}
      onClick={() => goTo(target)}
    >
      <Icon fontSize="large" />
    </IconButton>
  )
}
