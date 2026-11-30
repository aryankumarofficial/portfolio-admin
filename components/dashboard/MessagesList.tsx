"use client"

import { Button } from "@/components/ui/button"
import { MessageCard } from "./MessageCard"
import { getMessages, markAsRead, type MessagePage } from "@/lib/api"
import { Message } from "@/types"
import { InboxIcon } from "lucide-react"
import { useEffect, useState } from "react"

type InboxState =
  | { status: "loading" | "error" }
  | ({ status: "ready" } & MessagePage)

export function MessagesList() {
  const [inbox, setInbox] = useState<InboxState>({ status: "loading" })
  const [moreStatus, setMoreStatus] = useState<"idle" | "loading" | "error">(
    "idle"
  )
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let active = true
    getMessages().then(
      (page) => {
        if (active) setInbox({ status: "ready", ...page })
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

  const loadMore = async () => {
    if (
      inbox.status !== "ready" ||
      !inbox.nextCursor ||
      moreStatus === "loading"
    )
      return
    const cursor = inbox.nextCursor
    setMoreStatus("loading")
    try {
      const page = await getMessages(cursor)
      setInbox((prev) =>
        prev.status === "ready" && prev.nextCursor === cursor
          ? {
              status: "ready",
              messages: [...prev.messages, ...page.messages],
              nextCursor: page.nextCursor,
            }
          : prev
      )
      setMoreStatus("idle")
    } catch {
      setMoreStatus("error")
    }
  }

  const handleMarkAsRead = async (id: string) => {
    await markAsRead(id)
    setInbox((prev) =>
      prev.status === "ready"
        ? {
            ...prev,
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
        <MessageCard
          key={message.id}
          message={message}
          onMarkAsRead={handleMarkAsRead}
        />
      ))}
      {inbox.nextCursor && (
        <div className="grid justify-items-center gap-2">
          {moreStatus === "error" && (
            <p role="alert">Couldn’t load more enquiries.</p>
          )}
          <Button
            variant="outline"
            disabled={moreStatus === "loading"}
            onClick={loadMore}
          >
            {moreStatus === "loading"
              ? "Loading…"
              : moreStatus === "error"
                ? "Retry loading more"
                : "Load more"}
          </Button>
        </div>
      )}
    </div>
  )
}
