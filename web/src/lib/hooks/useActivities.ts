import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import agent from '../api/agent'
import { useLocation } from 'react-router'

export const useActivities = (id?: string) => {
  const queryClient = useQueryClient()
  const location = useLocation()

  const { data: activities, isPending } = useQuery({
    queryKey: ['activities'],
    queryFn: async () => {
      const response = await agent.get<Activity[]>('/events')
      return response.data
    },
    staleTime: 1000 * 60 * 5, // 5 minutes cache to avoid redundant network round-trips
    enabled:
      !id &&
      (location.pathname === '/activities' ||
        location.pathname === '/activities/'),
  })

  const { data: activity, isLoading: isLoadingActivity } = useQuery({
    queryKey: ['activities', id],
    queryFn: async () => {
      const response = await agent.get<Activity>(`/events/${id}`)
      return response.data
    },
    enabled: !!id,
  })

  const updateActivity = useMutation({
    mutationFn: async (activity: Activity) => {
      await agent.put('/events', activity)
      return activity
    },
    onSuccess: async (_data, variables) => {
      await queryClient.invalidateQueries({
        queryKey: ['activities'],
      })
      if (variables?.id) {
        queryClient.setQueryData(['activities', variables.id], variables)
        await queryClient.invalidateQueries({
          queryKey: ['activities', variables.id],
        })
      }
    },
  })

  const createActivity = useMutation({
    mutationFn: async (activity: Activity) => {
      const response = await agent.post('/events', activity)
      return response.data
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ['activities'],
      })
    },
  })

  const deleteActivity = useMutation({
    mutationFn: async (id: string) => {
      await agent.delete(`/events/${id}`)
    },
    onSuccess: async (_data, id) => {
      if (id) {
        queryClient.removeQueries({
          queryKey: ['activities', id],
          exact: true,
        })
      }
      await queryClient.invalidateQueries({
        queryKey: ['activities'],
        exact: true,
      })
    },
  })

  return {
    activities,
    isPending,
    updateActivity,
    createActivity,
    deleteActivity,
    activity,
    isLoadingActivity,
  }
}
