"use client"

import { Button } from "@/components/ui/button"
import { MessageCard } from "./MessageCard"
import { getMessages, markAsRead } from "@/lib/api"
import { Message } from "@/types"
import { InboxIcon } from "lucide-react"
import { useEffect, useState } from "react"

type InboxState =
  | { status: "loading" | "error" }
  | { status: "ready"; messages: Message[] }

export function MessagesList() {
  const [inbox, setInbox] = useState<InboxState>({ status: "loading" })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let active = true
    getMessages().then(
      (messages) => {
        if (active) setInbox({ status: "ready", messages })
      },
      () => {
        if (active) setInbox({ status: "error" })
      }
    )
    return () => {
      active = false
    }
  }, [attempt])

  const retry = () => {
    setInbox({ status: "loading" })
    setAttempt((prev) => prev + 1)
  }

  const handleMarkAsRead = async (id: string) => {
    await markAsRead(id)
    setInbox((prev) =>
      prev.status === "ready"
        ? {
            status: "ready",
            messages: prev.messages.map((msg) =>
              msg.id === id ? { ...msg, isRead: true } : msg
            ),
          }
        : prev
    )
  }

  if (inbox.status === "loading") {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  if (inbox.status !== "ready") {
    return (
      <div className="flex flex-col items-center gap-2 p-8 text-center">
        <p role="alert">Couldn’t load the inbox.</p>
        <Button variant="outline" onClick={retry}>
          Retry
        </Button>
      </div>
    )
  }

  if (inbox.messages.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 p-8 text-center text-muted-foreground">
        <InboxIcon className="h-8 w-8" />
        <p>No messages yet</p>
      </div>
    )
  }

  return (
    <div className="grid gap-4">
      {inbox.messages.map((message: Message) => (
        <div
          key={message.id}
          onClick={() => !message.isRead && handleMarkAsRead(message.id)}
        >
          <MessageCard message={message} />
        </div>
      ))}
    </div>
  )
}
