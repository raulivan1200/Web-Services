import { Alert, Box, Button, Typography } from '@mui/material'
import ActivityCard from './ActivityCard'
import { useActivities } from '../../../lib/hooks/useActivities'

export default function ActivityList() {
  const { activities, isPending, isActivitiesError, refetchActivities } =
    useActivities()

  if (isPending) return <Typography>Loading...</Typography>

  if (isActivitiesError && !activities) {
    return (
      <Alert
        severity="error"
        action={
          <Button
            color="inherit"
            size="small"
            onClick={() => void refetchActivities()}
          >
            Retry
          </Button>
        }
      >
        Could not load activities.
      </Alert>
    )
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      {isActivitiesError && (
        <Alert
          severity="warning"
          action={
            <Button
              color="inherit"
              size="small"
              onClick={() => void refetchActivities()}
            >
              Retry
            </Button>
          }
        >
          Could not refresh activities. Showing saved results.
        </Alert>
      )}
      {activities?.length ? (
        activities.map((activity) => (
          <ActivityCard key={activity.id} activity={activity} />
        ))
      ) : (
        <Typography>No activities found.</Typography>
      )}
    </Box>
  )
}
