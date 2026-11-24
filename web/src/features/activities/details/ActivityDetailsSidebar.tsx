import {
  Paper,
  Typography,
  List,
  ListItem,
  Chip,
  ListItemAvatar,
  Avatar,
  ListItemText,
} from '@mui/material'
import { Link } from 'react-router'

export default function ActivityDetailsSidebar() {
  return (
    <>
      <Paper
        sx={{
          textAlign: 'center',
          border: 'none',
          backgroundColor: 'primary.main',
          color: 'white',
          p: 2,
        }}
      >
        <Typography variant="h6">3 people going</Typography>
      </Paper>
      <Paper sx={{ padding: 2 }}>
        <List sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <ListItem
            secondaryAction={
              <Chip
                label="Host"
                color="warning"
                variant="filled"
                size="small"
                sx={{ borderRadius: 2 }}
              />
            }
          >
            <ListItemAvatar>
              <Avatar alt="Raúl" src="/images/avatars/raul.png" />
            </ListItemAvatar>
            <ListItemText
              primary={
                <Typography
                  component={Link}
                  to="/profiles/raul"
                  variant="subtitle1"
                  sx={{ fontWeight: 'bold', textDecoration: 'none' }}
                >
                  Raúl
                </Typography>
              }
              secondary="Following"
            />
          </ListItem>
          <ListItem
            secondaryAction={
              <Typography variant="body2" sx={{ color: 'orange' }}>
                Following
              </Typography>
            }
          >
            <ListItemAvatar>
              <Avatar alt="Sofía" src="/images/avatars/sofia.png" />
            </ListItemAvatar>
            <ListItemText
              primary={
                <Typography
                  component={Link}
                  to="/profiles/sofia"
                  variant="subtitle1"
                  sx={{ fontWeight: 'bold', textDecoration: 'none' }}
                >
                  Sofía
                </Typography>
              }
            />
          </ListItem>
          <ListItem>
            <ListItemAvatar>
              <Avatar alt="Carlos" src="/images/avatars/carlos.png" />
            </ListItemAvatar>
            <ListItemText
              primary={
                <Typography
                  component={Link}
                  to="/profiles/carlos"
                  variant="subtitle1"
                  sx={{ fontWeight: 'bold', textDecoration: 'none' }}
                >
                  Carlos
                </Typography>
              }
            />
          </ListItem>
        </List>
      </Paper>
    </>
  )
}
