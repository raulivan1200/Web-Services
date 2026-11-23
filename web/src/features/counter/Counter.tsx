import {
  Box,
  Button,
  ButtonGroup,
  List,
  ListItem,
  ListItemText,
  Paper,
  Typography,
} from '@mui/material'
import { useStore } from '../../lib/hooks/useStore'
import { observer } from 'mobx-react-lite'

const Counter = observer(function Counter() {
  const { counterStore } = useStore()

  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 4 }}>
      <Box sx={{ width: '60%' }}>
        <Typography variant="h4" gutterBottom>
          {counterStore.title}
        </Typography>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Current count: {counterStore.count}
        </Typography>
        <ButtonGroup>
          <Button
            onClick={() => counterStore.decrement()}
            variant="contained"
            color="error"
          >
            Decrement
          </Button>
          <Button
            onClick={() => counterStore.increment()}
            variant="contained"
            color="success"
          >
            Increment
          </Button>
          <Button
            onClick={() => counterStore.increment(5)}
            variant="contained"
            color="primary"
          >
            Increment 5
          </Button>
        </ButtonGroup>
      </Box>
      <Paper sx={{ width: '40%', p: 4 }}>
        <Typography variant="h5" gutterBottom>
          Event Log (Total: {counterStore.eventCount})
        </Typography>
        <List sx={{ maxHeight: 320, overflow: 'auto' }}>
          {counterStore.events.map((event, index) => (
            <ListItem key={index} disablePadding sx={{ py: 0.5 }}>
              <ListItemText primary={event} />
            </ListItem>
          ))}
        </List>
      </Paper>
    </Box>
  )
})

export default Counter
