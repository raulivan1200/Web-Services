import { Card, Badge, CardMedia, Box, Typography, Button } from '@mui/material'
import { Link, useNavigate } from 'react-router'
import { formatDate } from '../../../lib/utils/util'
import { useActivities } from '../../../lib/hooks/useActivities'

type Props = {
  activity: Activity
}

export default function ActivityDetailsHeader({ activity }: Props) {
  const navigate = useNavigate()
  const { updateActivity, deleteActivity } = useActivities(activity.id)
  const isCancelled = activity.isCancelled
  const isHost = true
  const isGoing = true
  const loading = updateActivity.isPending || deleteActivity.isPending

  const handleToggleCancel = async () => {
    try {
      await updateActivity.mutateAsync({
        ...activity,
        isCancelled: !activity.isCancelled,
      })
    } catch (error) {
      console.error('Failed to toggle cancellation:', error)
    }
  }

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this activity?')) {
      try {
        await deleteActivity.mutateAsync(activity.id)
        navigate('/activities')
      } catch (error) {
        console.error('Failed to delete activity:', error)
      }
    }
  }

  return (
    <Card
      sx={{
        position: 'relative',
        mb: 2,
        backgroundColor: 'transparent',
        overflow: 'hidden',
      }}
    >
      {isCancelled && (
        <Badge
          sx={{ position: 'absolute', left: 40, top: 20, zIndex: 1000 }}
          color="error"
          badgeContent="Cancelled"
        />
      )}
      <CardMedia
        component="img"
        height="300"
        image={`/images/categoryImages/${activity.category}.jpg`}
        alt={`${activity.category} image`}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: 0,
          width: '100%',
          color: 'white',
          padding: 2,
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          background:
            'linear-gradient(to top, rgba(0, 0, 0, 1.0), transparent)',
          boxSizing: 'border-box',
        }}
      >
        {/* Text Section */}
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
            {activity.title}
          </Typography>
          <Typography variant="subtitle1">
            {formatDate(activity.date)}
          </Typography>
          <Typography variant="subtitle2">
            Hosted by{' '}
            <Link
              to={`/profiles/username`}
              style={{ color: 'white', fontWeight: 'bold' }}
            >
              Bob
            </Link>
          </Typography>
        </Box>

        {/* Buttons aligned to the right */}
        <Box sx={{ display: 'flex', gap: 2 }}>
          {isHost ? (
            <>
              <Button
                variant="contained"
                color={isCancelled ? 'success' : 'error'}
                onClick={handleToggleCancel}
                loading={updateActivity.isPending}
              >
                {isCancelled ? 'Re-activate Activity' : 'Cancel Activity'}
              </Button>
              <Button
                variant="contained"
                color="primary"
                component={Link}
                to={`/manage/${activity.id}`}
                disabled={isCancelled}
              >
                Manage Event
              </Button>
              <Button
                variant="outlined"
                color="inherit"
                onClick={handleDelete}
                loading={deleteActivity.isPending}
                sx={{
                  bgcolor: 'rgba(255, 255, 255, 0.2)',
                  borderColor: 'rgba(255, 255, 255, 0.6)',
                  color: 'white',
                  '&:hover': {
                    bgcolor: 'rgba(211, 47, 47, 0.85)',
                    borderColor: 'red',
                  },
                }}
              >
                Delete
              </Button>
            </>
          ) : (
            <Button
              variant="contained"
              color={isGoing ? 'primary' : 'info'}
              onClick={() => {}}
              disabled={isCancelled || loading}
            >
              {isGoing ? 'Cancel Attendance' : 'Join Activity'}
            </Button>
          )}
        </Box>
      </Box>
    </Card>
  )
}
