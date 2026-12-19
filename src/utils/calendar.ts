export interface CalendarEventInput {
  title: string
  description: string
  location: string
  startIsoCompact: string // e.g. 20270214T093000
  endIsoCompact: string   // e.g. 20270214T130000
  filename: string
}

/**
 * Generates and downloads an .ics calendar file for any wedding ceremony.
 */
export function downloadIcsEvent(event: CalendarEventInput): void {
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Gujarati Kankotri//Wedding Invite//GU',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${event.filename}-${Date.now()}@kankotri`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
    `DTSTART;TZID=Asia/Kolkata:${event.startIsoCompact}`,
    `DTEND;TZID=Asia/Kolkata:${event.endIsoCompact}`,
    `SUMMARY:${event.title}`,
    `DESCRIPTION:${event.description.replace(/\n/g, '\\n')}`,
    `LOCATION:${event.location}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ]

  const blob = new Blob([icsLines.join('\r\n')], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${event.filename}.ics`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
