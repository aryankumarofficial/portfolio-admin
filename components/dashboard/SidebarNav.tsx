"use client"

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { Inbox } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

export function SidebarNavComponent() {
  const isInbox = usePathname() === "/"

  return (
    <SidebarGroup>
      <SidebarGroupContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={isInbox} tooltip="Messages">
              <Link href="/" aria-label="Messages" aria-current={isInbox ? "page" : undefined}>
                <Inbox className="h-4 w-4" />
                <span className="group-data-[collapsible=icon]:hidden">Messages</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}
