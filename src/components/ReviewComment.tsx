import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { useEffect, useRef, useState } from 'react'

const collapsedLines = 4

/** A comment that is cut off after a few lines, with a button to show the rest. */
export default function ReviewComment({ text }: { text: string }) {
  const textRef = useRef<HTMLParagraphElement>(null)
  const [expanded, setExpanded] = useState(false)
  const [isLong, setIsLong] = useState(false)

  // How many lines the text needs depends on its width, so measure again when that changes.
  useEffect(() => {
    const element = textRef.current
    if (!element || expanded) return
    const observer = new ResizeObserver(() =>
      setIsLong(element.scrollHeight > element.clientHeight),
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [expanded])

  return (
    <>
      <Typography
        ref={textRef}
        sx={{
          mt: 1,
          whiteSpace: 'pre-line',
          overflowWrap: 'anywhere',
          ...(!expanded && {
            display: '-webkit-box',
            WebkitBoxOrient: 'vertical',
            WebkitLineClamp: collapsedLines,
            overflow: 'hidden',
          }),
        }}
      >
        {text}
      </Typography>
      {isLong && (
        <Button
          size="small"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
          sx={{ ml: -0.5 }}
        >
          {expanded ? 'Visa mindre' : 'Visa mer'}
        </Button>
      )}
    </>
  )
}
