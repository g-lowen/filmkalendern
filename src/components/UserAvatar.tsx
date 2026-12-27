import Avatar from '@mui/material/Avatar'

// Light enough for dark text. Neighbours in the list are easy to tell apart.
const colors = [
  '#f2b84b', // gold
  '#6cc3dc', // sky blue
  '#ef8a6f', // coral
  '#9ccb6b', // green
  '#b79ce6', // lilac
  '#e58fb1', // pink
  '#5fc4a6', // teal
  '#d0b090', // sand
  '#8fb0f0', // blue
  '#d3cf5c', // lime
  '#e8636f', // red
  '#a8e0f0', // ice blue
  '#c98a4b', // bronze
  '#d67ad2', // orchid
  '#c5e8a5', // pale green
  '#7d93e8', // indigo
  '#f7dc9a', // cream
  '#4fae63', // emerald
  '#f7bfa8', // peach
  '#c9c5d6', // silver
]

/** The same person always gets the same color. User ids look like "user-1". */
function getColor(userId: string): string {
  const userNumber = Number(userId.replace('user-', ''))
  return colors[(userNumber - 1) % colors.length]
}

interface Props {
  userId: string
  initials: string
  /** Diameter in pixels. */
  size?: number
}

/** Up to four initials, with smaller text the more there are. */
export default function UserAvatar({ userId, initials, size = 40 }: Props) {
  const textScale = initials.length <= 2 ? 0.4 : initials.length === 3 ? 0.35 : 0.3

  return (
    <Avatar
      aria-hidden
      sx={{
        width: size,
        height: size,
        bgcolor: getColor(userId),
        fontSize: size * textScale,
        fontWeight: 500,
      }}
    >
      {initials}
    </Avatar>
  )
}
