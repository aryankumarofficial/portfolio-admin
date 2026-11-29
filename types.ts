export type Message = {
  id: string
  name: string
  email: string
  message: string
  moderationStatus?: "pending" | "clear" | "flagged"
  isRead: boolean
  createdAt: string
  updatedAt: string
}
