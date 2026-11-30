"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Message } from "@/types"
import { Mail, User } from "lucide-react"

interface MessageCardProps {
  message: Message
  onMarkAsRead: (id: string) => Promise<void>
}

export function MessageCard({ message, onMarkAsRead }: MessageCardProps) {
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")
  async function markRead() {
    setSaving(true)
    setError("")
    try {
      await onMarkAsRead(message.id)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Couldn’t mark this enquiry as read."
      )
    } finally {
      setSaving(false)
    }
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  return (
    <Card className="transition-colors hover:bg-muted/50">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-base">
            <User className="h-4 w-4 text-muted-foreground" />
            {message.name}
          </CardTitle>
          {!message.isRead && <Badge variant="secondary">New</Badge>}
        </div>
      </CardHeader>
      <CardContent className="grid gap-2">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Mail className="h-4 w-4" />
          <a href={`mailto:${message.email}`} className="hover:underline">
            {message.email}
          </a>
        </div>
        {message.moderationStatus === "pending" && (
          <Badge variant="outline">Pending review</Badge>
        )}
        {message.moderationStatus === "flagged" && (
          <Badge variant="destructive">Flagged for review</Badge>
        )}
        <p className="text-sm">{message.message}</p>
        <span className="text-xs text-muted-foreground">
          {formatDate(message.createdAt)}
        </span>
        {!message.isRead && (
          <div className="grid justify-items-start gap-2">
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={markRead}
              disabled={saving}
            >
              {saving
                ? "Saving…"
                : error
                  ? "Retry marking as read"
                  : "Mark as read"}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
