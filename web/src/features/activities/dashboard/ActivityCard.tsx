import { AccessTime, Place } from '@mui/icons-material'
import {
  Avatar,
  AvatarGroup,
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Chip,
  Divider,
  Typography,
} from '@mui/material'
import { Link } from 'react-router'
import { formatDate } from '../../../lib/utils/util'

type Props = {
  activity: Activity
}

export default function ActivityCard({ activity }: Props) {
  const isHost = false
  const isGoing = false
  const label = isHost ? 'You are hosting' : 'You are going'
  const isCancelled = activity.isCancelled
  const color = isHost ? 'secondary' : isGoing ? 'warning' : 'default'

  return (
    <Card elevation={3} sx={{ borderRadius: 3, overflow: 'hidden' }}>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <CardHeader
          avatar={
            <Avatar
              src={`/images/categoryImages/${activity.category}.jpg`}
              variant="rounded"
              sx={{ height: 80, width: 80, borderRadius: 2 }}
            />
          }
          title={activity.title}
          slotProps={{
            title: { sx: { fontWeight: 'bold', fontSize: 20 } },
          }}
          subheader={
            <>
              Hosted by{' '}
              <Link to={`/profiles/raul`} style={{ fontWeight: 'bold' }}>
                Raúl
              </Link>
            </>
          }
        />
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mr: 2 }}>
          {(isHost || isGoing) && (
            <Chip label={label} color={color} sx={{ borderRadius: 2 }} />
          )}
          {isCancelled && (
            <Chip label="Cancelled" color="error" sx={{ borderRadius: 2 }} />
          )}
        </Box>
      </Box>

      <Divider sx={{ mb: 3 }} />

      <CardContent sx={{ p: 0 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, px: 2 }}>
          <Box sx={{ display: 'flex', flexGrow: 0, alignItems: 'center' }}>
            <AccessTime sx={{ mr: 1 }} />
            <Typography variant="body2" noWrap>
              {formatDate(activity.date)}
            </Typography>
          </Box>
          <Place sx={{ ml: 3, mr: 1 }} />
          <Typography variant="body2">{activity.venue}</Typography>
        </Box>
        <Divider />
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            backgroundColor: 'grey.100',
            py: 1.5,
            px: 2,
          }}
        >
          <AvatarGroup
            max={4}
            sx={{
              '& .MuiAvatar-root': { width: 32, height: 32, fontSize: 13 },
            }}
          >
            <Avatar alt="Raúl" src="/images/user.png" />
            <Avatar alt="Sofía" sx={{ bgcolor: '#7b1fa2' }}>
              S
            </Avatar>
            <Avatar alt="Carlos" sx={{ bgcolor: '#1976d2' }}>
              C
            </Avatar>
            <Avatar alt="Ana" sx={{ bgcolor: '#388e3c' }}>
              A
            </Avatar>
          </AvatarGroup>
          <Typography variant="body2" color="textSecondary">
            4 attendees going
          </Typography>
        </Box>
      </CardContent>

      <CardContent sx={{ pb: 2 }}>
        <Typography variant="body2">{activity.description}</Typography>
        <Button
          component={Link}
          to={`/activities/${activity.id}`}
          size="medium"
          variant="contained"
          sx={{ display: 'flex', justifySelf: 'self-end', borderRadius: 3 }}
        >
          View
        </Button>
      </CardContent>
    </Card>
  )
}
