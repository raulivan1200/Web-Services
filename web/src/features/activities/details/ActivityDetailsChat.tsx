import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  Avatar,
  Button,
} from '@mui/material'
import { Link } from 'react-router'
import { useState } from 'react'

type CommentItem = {
  id: string
  displayName: string
  username: string
  avatar: string
  createdAt: string
  body: string
}

type Props = {
  activityId?: string
}

const normalizeComment = (comment: CommentItem): CommentItem => {
  if (comment.username === 'bob' || comment.displayName === 'Bob') {
    return { ...comment, avatar: '/images/avatars/bob.png' }
  }
  if (comment.username === 'raul' || comment.displayName === 'Raúl') {
    return { ...comment, avatar: '/images/avatars/raul.png' }
  }
  if (comment.username === 'sofia' || comment.displayName === 'Sofía') {
    return { ...comment, avatar: '/images/avatars/sofia.png' }
  }
  if (comment.username === 'carlos' || comment.displayName === 'Carlos') {
    return { ...comment, avatar: '/images/avatars/carlos.png' }
  }
  return comment
}

const getInitialComments = (activityId?: string): CommentItem[] => {
  if (activityId) {
    try {
      const saved = localStorage.getItem(`event_chat_${activityId}`)
      if (saved) {
        const parsed: CommentItem[] = JSON.parse(saved)
        return parsed.map(normalizeComment)
      }
    } catch (e) {
      console.error(e)
    }
  }
  return [
    {
      id: 'initial-1',
      displayName: 'Bob',
      username: 'bob',
      avatar: '/images/avatars/bob.png',
      createdAt: '2 hours ago',
      body: '¡Hola a todos! Cualquier duda sobre el acceso o los boletos la pueden dejar aquí.',
    },
    {
      id: 'initial-2',
      displayName: 'Sofía',
      username: 'sofia',
      avatar: '/images/avatars/sofia.png',
      createdAt: '1 hour ago',
      body: '¡Excelente evento! Ya tengo mis accesos listos, nos vemos ahí.',
    },
  ]
}

export default function ActivityDetailsChat({ activityId }: Props) {
  const storageKey = activityId ? `event_chat_${activityId}` : null
  const [commentText, setCommentText] = useState('')
  const [comments, setComments] = useState<CommentItem[]>(() =>
    getInitialComments(activityId),
  )

  const handleAddComment = () => {
    const trimmed = commentText.trim()
    if (!trimmed) return

    const newComment: CommentItem = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      displayName: 'Raúl',
      username: 'raul',
      avatar: '/images/avatars/raul.png',
      createdAt: 'Just now',
      body: trimmed,
    }

    const updated = [newComment, ...comments]
    setComments(updated)
    setCommentText('')
    if (storageKey) {
      try {
        localStorage.setItem(storageKey, JSON.stringify(updated))
      } catch (e) {
        console.error(e)
      }
    }
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      handleAddComment()
    }
  }

  return (
    <>
      <Box
        sx={{
          textAlign: 'center',
          bgcolor: 'primary.main',
          color: 'white',
          padding: 2,
        }}
      >
        <Typography variant="h6">Chat about this event</Typography>
      </Box>
      <Card>
        <CardContent>
          <Box sx={{ mb: 3 }}>
            <TextField
              variant="outlined"
              fullWidth
              multiline
              rows={2}
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Enter your comment (Enter to submit, SHIFT + Enter for new line)"
            />
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 1 }}>
              <Button
                variant="contained"
                size="small"
                onClick={handleAddComment}
                disabled={!commentText.trim()}
              >
                Send Comment
              </Button>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {comments.map((comment) => (
              <Box key={comment.id} sx={{ display: 'flex', my: 1 }}>
                <Avatar
                  src={comment.avatar}
                  alt={`${comment.displayName} avatar`}
                  sx={{ mr: 2 }}
                />
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Typography
                      component={Link}
                      to={`/profiles/${comment.username}`}
                      variant="subtitle1"
                      sx={{ fontWeight: 'bold', textDecoration: 'none' }}
                    >
                      {comment.displayName}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      {comment.createdAt}
                    </Typography>
                  </Box>

                  <Typography sx={{ whiteSpace: 'pre-wrap', mt: 0.5 }}>
                    {comment.body}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </CardContent>
      </Card>
    </>
  )
}
