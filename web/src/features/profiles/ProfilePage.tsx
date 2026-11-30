import { Avatar, Box, Button, Paper, Typography } from '@mui/material'
import { Link, useParams } from 'react-router'

const profiles: Record<string, { name: string; avatar: string }> = {
  bob: { name: 'Bob', avatar: '/images/avatars/bob.png' },
  carlos: { name: 'Carlos', avatar: '/images/avatars/carlos.png' },
  raul: { name: 'Raúl', avatar: '/images/avatars/raul.png' },
  sofia: { name: 'Sofía', avatar: '/images/avatars/sofia.png' },
}

export default function ProfilePage() {
  const { username = '' } = useParams()
  const profile = profiles[username.toLowerCase()]

  return (
    <Box sx={{ maxWidth: 480, mx: 'auto', p: 3 }}>
      <Paper
        sx={{
          p: 4,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 2,
        }}
      >
        {profile ? (
          <>
            <Avatar
              src={profile.avatar}
              alt={profile.name}
              sx={{ width: 96, height: 96 }}
            />
            <Typography variant="h4">{profile.name}</Typography>
          </>
        ) : (
          <Typography variant="h5">Profile not found</Typography>
        )}
        <Button component={Link} to="/activities" variant="contained">
          Back to activities
        </Button>
      </Paper>
    </Box>
  )
}
