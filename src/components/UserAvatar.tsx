import Avatar from '@mui/material/Avatar'

/** Up to four initials, with smaller text the more there are. */
export default function UserAvatar({ initials }: { initials: string }) {
  const fontSize = initials.length <= 2 ? '1rem' : initials.length === 3 ? '0.875rem' : '0.75rem'

  return (
    <Avatar aria-hidden sx={{ bgcolor: 'primary.main', fontSize, fontWeight: 500 }}>
      {initials}
    </Avatar>
  )
}
