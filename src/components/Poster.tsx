import Box from '@mui/material/Box'
import Skeleton from '@mui/material/Skeleton'
import { useState } from 'react'

interface Props {
  url: string
  /** Sizes the poster. Set only the width or the height, the other one follows. */
  sx: object
}

/** Always 2:3, with a skeleton until the image has loaded, so the layout never jumps. */
export default function Poster({ url, sx }: Props) {
  // The address rather than a boolean, so a new poster starts over with the skeleton.
  const [loadedUrl, setLoadedUrl] = useState<string>()

  return (
    <Box
      sx={{
        position: 'relative',
        aspectRatio: '2 / 3',
        overflow: 'hidden',
        borderRadius: 1,
        boxShadow: 8,
        ...sx,
      }}
    >
      {loadedUrl !== url && (
        <Skeleton
          variant="rectangular"
          sx={{ position: 'absolute', inset: 0, height: 'auto', bgcolor: 'action.selected' }}
        />
      )}
      <Box
        component="img"
        // A new element per film, so the previous poster never lingers while loading.
        key={url}
        src={url}
        alt=""
        onLoad={() => setLoadedUrl(url)}
        sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
      />
    </Box>
  )
}
