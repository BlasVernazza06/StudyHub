"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Mail, Bell } from "lucide-react"

export function NotificationsSettings() {
  const [notifications, setNotifications] = useState({
    emailMessages: true,
    emailWorkspace: true,
    emailMentions: true,
    pushMessages: false,
    pushWorkspace: true,
    pushMentions: true,
    soundEnabled: true,
  })

  const toggleNotification = (key: keyof typeof notifications) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const notificationGroups = [
    {
      title: "Email Notifications",
      description: "Receive notifications via email",
      icon: Mail,
      items: [
        { key: "emailMessages" as const, label: "New messages", description: "Get notified about new messages" },
        { key: "emailWorkspace" as const, label: "Workspace updates", description: "Updates about your workspaces" },
        { key: "emailMentions" as const, label: "Mentions", description: "When someone mentions you" },
      ],
    },
    {
      title: "Push Notifications",
      description: "Receive push notifications in your browser",
      icon: Bell,
      items: [
        { key: "pushMessages" as const, label: "New messages", description: "Get notified about new messages" },
        { key: "pushWorkspace" as const, label: "Workspace updates", description: "Updates about your workspaces" },
        { key: "pushMentions" as const, label: "Mentions", description: "When someone mentions you" },
      ],
    },
  ]

  return (
    <div className="max-w-2xl space-y-6">
      {notificationGroups.map((group, groupIndex) => (
        <Card
          key={group.title}
          className="border-2 transition-all duration-300 hover:shadow-lg hover:border-primary/20 animate-in fade-in slide-in-from-bottom-2"
          style={{ animationDelay: `${groupIndex * 100}ms` }}
        >
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg">
                <group.icon className="h-5 w-5 text-white" />
              </div>
              <div>
                <CardTitle>{group.title}</CardTitle>
                <CardDescription>{group.description}</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {group.items.map((item, itemIndex) => (
              <div
                key={item.key}
                className="flex items-center justify-between rounded-lg border p-4 transition-all duration-200 hover:bg-accent/50 animate-in fade-in slide-in-from-left-2"
                style={{ animationDelay: `${groupIndex * 100 + itemIndex * 50}ms` }}
              >
                <div className="space-y-0.5">
                  <Label htmlFor={item.key} className="cursor-pointer font-medium">
                    {item.label}
                  </Label>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
                <Switch
                  id={item.key}
                  checked={notifications[item.key]}
                  onCheckedChange={() => toggleNotification(item.key)}
                  className="transition-all duration-200 data-[state=checked]:scale-110"
                />
              </div>
            ))}
          </CardContent>
        </Card>
      ))}

      {/* Sound Settings */}
      <Card className="border-2 transition-all duration-300 hover:shadow-lg hover:border-primary/20 animate-in fade-in slide-in-from-bottom-2 delay-200">
        <CardHeader>
          <CardTitle>Sound</CardTitle>
          <CardDescription>Notification sound preferences</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between rounded-lg border p-4 transition-all duration-200 hover:bg-accent/50">
            <div className="space-y-0.5">
              <Label htmlFor="soundEnabled" className="cursor-pointer font-medium">
                Notification sounds
              </Label>
              <p className="text-sm text-muted-foreground">Play a sound when receiving notifications</p>
            </div>
            <Switch
              id="soundEnabled"
              checked={notifications.soundEnabled}
              onCheckedChange={() => toggleNotification("soundEnabled")}
              className="transition-all duration-200 data-[state=checked]:scale-110"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
