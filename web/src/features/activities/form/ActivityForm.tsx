import { Alert, Box, Button, Paper, TextField, Typography } from '@mui/material'
import { useActivities } from '../../../lib/hooks/useActivities'
import { dateInputToUtc, formatDateInput } from '../../../lib/utils/util'
import { useNavigate, useParams } from 'react-router'
import { useState } from 'react'

export default function ActivityForm() {
  const { id } = useParams()
  const {
    updateActivity,
    createActivity,
    activity,
    isLoadingActivity,
    isActivityError,
    refetchActivity,
  } = useActivities(id)
  const navigate = useNavigate()
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setErrorMessage(null)

    const formData = new FormData(event.currentTarget)
    const data: Record<string, unknown> = {}
    formData.forEach((value, key) => {
      data[key] = value
    })
    const selectedDate = String(formData.get('date'))
    const currentDate = activity ? new Date(activity.date) : null
    data.date =
      currentDate && formatDateInput(currentDate) === selectedDate
        ? currentDate.toISOString()
        : dateInputToUtc(selectedDate)
    data.latitude = activity?.latitude ?? '0'
    data.longitude = activity?.longitude ?? '0'
    data.isCancelled = activity?.isCancelled ?? false

    if (activity) {
      if (!activity.id) {
        setErrorMessage('Cannot update activity: ID is null.')
        return
      }
      try {
        await updateActivity.mutateAsync({
          ...activity,
          ...data,
        } as unknown as Activity)
        navigate(`/activities/${activity.id}`)
      } catch (error) {
        console.error('Failed to update activity:', error)
        setErrorMessage('Failed to update activity. Please try again.')
      }
    } else {
      createActivity.mutate(data as unknown as Activity, {
        onSuccess: (newId) => {
          if (!newId) {
            console.error(
              'Activity created, but no ID was returned from server.',
            )
            navigate('/activities')
            return
          }
          navigate(`/activities/${newId}`)
        },
        onError: (error) => {
          console.error('Failed to create activity:', error)
          setErrorMessage('Failed to create activity. Please try again.')
        },
      })
    }
  }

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

  if (id && !activity) {
    return (
      <Paper sx={{ borderRadius: 3, padding: 3, textAlign: 'center' }}>
        <Typography variant="h5" color="error" gutterBottom>
          Activity not found
        </Typography>
        <Button
          type="button"
          variant="contained"
          color="primary"
          onClick={() => navigate('/activities')}
          sx={{ mt: 2 }}
        >
          Return to activities
        </Button>
      </Paper>
    )
  }

  return (
    <Paper sx={{ borderRadius: 3, padding: 3 }}>
      {errorMessage && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {errorMessage}
        </Alert>
      )}
      <Typography variant="h5" gutterBottom color="primary">
        {activity ? 'Manage activity' : 'Create activity'}
      </Typography>
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}
      >
        <TextField
          required
          name="title"
          label="Title"
          defaultValue={activity?.title}
        />
        <TextField
          required
          name="description"
          label="Description"
          defaultValue={activity?.description}
          multiline
          rows={3}
        />
        <TextField
          required
          name="category"
          label="Category"
          defaultValue={activity?.category ?? 'culture'}
          helperText="Categories: culture, drinks, film, food, music, travel"
        />
        <TextField
          required
          name="date"
          label="Date"
          type="date"
          defaultValue={
            activity?.date
              ? formatDateInput(new Date(activity.date))
              : formatDateInput(new Date())
          }
        />
        <TextField
          required
          name="city"
          label="City"
          defaultValue={activity?.city}
        />
        <TextField
          required
          name="venue"
          label="Venue"
          defaultValue={activity?.venue}
        />
        <Box sx={{ display: 'flex', justifyContent: 'end', gap: 3 }}>
          <Button type="button" color="inherit" onClick={() => navigate(-1)}>
            Cancel
          </Button>
          <Button
            type="submit"
            color="success"
            variant="contained"
            loading={updateActivity.isPending || createActivity.isPending}
          >
            Submit
          </Button>
        </Box>
      </Box>
    </Paper>
  )
}
