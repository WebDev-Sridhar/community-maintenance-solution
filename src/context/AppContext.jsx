import { createContext, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { initialEvents, initialIssues, initialLeaderboard, initialUser } from '../utils/mockData.js'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [issues, setIssues] = useLocalStorage('cms-issues', initialIssues)
  const [events, setEvents] = useLocalStorage('cms-events', initialEvents)
  const [leaderboard] = useLocalStorage('cms-leaderboard', initialLeaderboard)
  const [currentUser, setCurrentUser] = useLocalStorage('cms-current-user', initialUser)

  const stats = useMemo(() => {
    const total = issues.length
    const resolved = issues.filter((i) => i.status === 'Resolved').length
    const inProgress = issues.filter((i) => i.status === 'In Progress').length
    const pending = issues.filter((i) => i.status === 'Pending').length
    return { total, resolved, inProgress, pending }
  }, [issues])

  function reportIssue(payload) {
    const newIssue = {
      id: `issue-${Date.now()}`,
      status: 'Pending',
      imageUrl: '',
      updates: [],
      createdAt: new Date().toISOString(),
      ...payload,
    }
    setIssues((prev) => [newIssue, ...prev])
    if (currentUser) {
      setCurrentUser((prev) => ({
        ...prev,
        points: prev.points + 10,
        issuesReportedIds: [...prev.issuesReportedIds, newIssue.id],
      }))
    }
    return newIssue
  }

  function updateIssueStatus(issueId, status) {
    setIssues((prev) =>
      prev.map((issue) => (issue.id === issueId ? { ...issue, status } : issue)),
    )
  }

  function addIssueComment(issueId, message) {
    const update = {
      id: `update-${Date.now()}`,
      author: currentUser?.name ?? 'Community Member',
      message,
      createdAt: new Date().toISOString(),
    }
    setIssues((prev) =>
      prev.map((issue) =>
        issue.id === issueId ? { ...issue, updates: [update, ...(issue.updates ?? [])] } : issue,
      ),
    )
  }

  function signupForEvent(eventId) {
    setEvents((prev) =>
      prev.map((event) =>
        event.id === eventId && event.status === 'Open'
          ? { ...event, volunteersCount: event.volunteersCount + 1 }
          : event,
      ),
    )
    if (currentUser) {
      setCurrentUser((prev) => ({
        ...prev,
        points: prev.points + 15,
        eventsJoinedIds: prev.eventsJoinedIds.includes(eventId)
          ? prev.eventsJoinedIds
          : [...prev.eventsJoinedIds, eventId],
      }))
    }
  }

  function setMockUserName(name) {
    setCurrentUser((prev) => ({ ...prev, name: name || prev.name }))
  }

  const value = {
    issues,
    events,
    leaderboard,
    currentUser,
    stats,
    reportIssue,
    updateIssueStatus,
    addIssueComment,
    signupForEvent,
    setMockUserName,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) {
    throw new Error('useApp must be used within AppProvider')
  }
  return ctx
}

