import { format, type DateArg } from 'date-fns'

export function formatDate(date: DateArg<Date>) {
  return format(date, 'eeee dd MMM yyyy h:mm a')
}

export function formatDateInput(date: DateArg<Date>) {
  return format(date, 'yyyy-MM-dd')
}

export function dateInputToUtc(dateInput: string) {
  const [year, month, day] = dateInput.split('-').map(Number)
  return new Date(year, month - 1, day).toISOString()
}
