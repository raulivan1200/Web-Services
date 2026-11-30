import { Alert, Box, Button, Grid, Typography } from '@mui/material'
import { Link, useParams } from 'react-router'
import { useActivities } from '../../../lib/hooks/useActivities'
import ActivityDetailsHeader from './ActivityDetailsHeader'
import ActivityDetailsInfo from './ActivityDetailsInfo'
import ActivityDetailsChat from './ActivityDetailsChat'
import ActivityDetailsSidebar from './ActivityDetailsSidebar'

export default function ActivityDetailPage() {
  const { id } = useParams()
  const { activity, isLoadingActivity, isActivityError, refetchActivity } =
    useActivities(id)

  if (isLoadingActivity) return <Typography>Loading...</Typography>
  if (isActivityError && !activity)
    return (
      <Alert
        severity="error"
        action={
          <Button
            color="inherit"
            size="small"
            onClick={() => void refetchActivity()}
          >
            Retry
          </Button>
        }
      >
        Could not load this activity.
      </Alert>
    )
  if (!activity)
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h5" color="error" gutterBottom>
          Activity not found
        </Typography>
        <Button
          component={Link}
          to="/activities"
          variant="contained"
          color="primary"
          sx={{ mt: 2 }}
        >
          Return to activities
        </Button>
      </Box>
    )

  return (
    <Grid container spacing={3}>
      <Grid size={8}>
        <ActivityDetailsHeader activity={activity} />
        <ActivityDetailsInfo activity={activity} />
        <ActivityDetailsChat key={activity.id} activityId={activity.id} />
      </Grid>
      <Grid size={4}>
        <ActivityDetailsSidebar />
      </Grid>
    </Grid>
  )
}
