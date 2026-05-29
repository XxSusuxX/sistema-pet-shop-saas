"use client"

import { useState } from "react"
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  User,
  Dog,
  Plus,
  Filter,
  Search,
  MoreVertical,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import { mockAppointments, type Appointment } from "@/lib/mock-data"

const statusStyles: Record<Appointment["status"], { label: string; color: string }> = {
  scheduled: { label: "Agendado", color: "bg-secondary text-secondary-foreground" },
  confirmed: { label: "Confirmado", color: "bg-info/10 text-info" },
  "in-progress": { label: "Em andamento", color: "bg-primary/10 text-primary" },
  completed: { label: "Concluido", color: "bg-success/10 text-success" },
  cancelled: { label: "Cancelado", color: "bg-destructive/10 text-destructive" },
}

const weekDays = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sab"]
const hours = Array.from({ length: 12 }, (_, i) => i + 8) // 8h to 19h

export default function AgendaPage() {
  const [currentDate, setCurrentDate] = useState(new Date(2024, 0, 15))
  const [viewMode, setViewMode] = useState<"day" | "week">("day")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null)

  const getWeekDates = () => {
    const dates = []
    const startOfWeek = new Date(currentDate)
    startOfWeek.setDate(currentDate.getDate() - currentDate.getDay())
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(startOfWeek)
      date.setDate(startOfWeek.getDate() + i)
      dates.push(date)
    }
    return dates
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("pt-BR", { 
      weekday: "long", 
      day: "numeric", 
      month: "long" 
    })
  }

  const navigateDate = (direction: "prev" | "next") => {
    const newDate = new Date(currentDate)
    if (viewMode === "day") {
      newDate.setDate(currentDate.getDate() + (direction === "next" ? 1 : -1))
    } else {
      newDate.setDate(currentDate.getDate() + (direction === "next" ? 7 : -7))
    }
    setCurrentDate(newDate)
  }

  const getAppointmentsForDate = (date: Date) => {
    const dateStr = date.toISOString().split("T")[0]
    return mockAppointments.filter((apt) => apt.date === dateStr)
  }

  const filteredAppointments = mockAppointments.filter(
    (apt) =>
      apt.petName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.tutor.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Agenda</h1>
            <p className="text-sm text-muted-foreground">
              {mockAppointments.length} agendamentos
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filtrar
            </Button>
            <Button size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Novo agendamento
            </Button>
          </div>
        </div>

        {/* Search and view toggle */}
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Buscar agendamentos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-10 bg-secondary/50 border-transparent"
            />
          </div>
          <div className="flex gap-1 p-1 bg-secondary rounded-lg">
            <Button
              variant={viewMode === "day" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("day")}
            >
              Dia
            </Button>
            <Button
              variant={viewMode === "week" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("week")}
            >
              Semana
            </Button>
          </div>
        </div>
      </div>

      {/* Calendar Navigation */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <Button variant="ghost" size="icon" onClick={() => navigateDate("prev")}>
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <div className="text-center">
              <p className="font-semibold text-foreground capitalize">
                {formatDate(currentDate)}
              </p>
            </div>
            <Button variant="ghost" size="icon" onClick={() => navigateDate("next")}>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>

        {/* Week view header */}
        {viewMode === "week" && (
          <div className="px-4 pb-4">
            <div className="grid grid-cols-7 gap-1">
              {getWeekDates().map((date, i) => {
                const isToday = date.toDateString() === new Date().toDateString()
                const isSelected = date.toDateString() === currentDate.toDateString()
                return (
                  <button
                    key={i}
                    onClick={() => setCurrentDate(date)}
                    className={cn(
                      "p-2 rounded-lg text-center transition-colors",
                      isSelected
                        ? "bg-primary text-primary-foreground"
                        : isToday
                        ? "bg-primary/10 text-primary"
                        : "hover:bg-secondary"
                    )}
                  >
                    <p className="text-xs text-inherit opacity-70">{weekDays[i]}</p>
                    <p className="text-lg font-semibold">{date.getDate()}</p>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        <CardContent className="pt-0">
          {/* Timeline */}
          <div className="space-y-2 max-h-[500px] overflow-y-auto">
            {hours.map((hour) => {
              const hourAppointments = getAppointmentsForDate(currentDate).filter(
                (apt) => parseInt(apt.time.split(":")[0]) === hour
              )
              
              return (
                <div key={hour} className="flex gap-4">
                  <div className="w-12 shrink-0 text-right">
                    <span className="text-xs text-muted-foreground">
                      {hour.toString().padStart(2, "0")}:00
                    </span>
                  </div>
                  <div className="flex-1 min-h-[60px] border-l border-border pl-4">
                    {hourAppointments.length > 0 ? (
                      <div className="space-y-2">
                        {hourAppointments.map((apt) => (
                          <div
                            key={apt.id}
                            onClick={() => setSelectedAppointment(apt)}
                            className="p-3 bg-secondary/50 rounded-lg cursor-pointer hover:bg-secondary transition-colors"
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-medium text-foreground">{apt.petName}</span>
                              <Badge className={cn("text-xs", statusStyles[apt.status].color)}>
                                {statusStyles[apt.status].label}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {apt.time}
                              </span>
                              <span className="flex items-center gap-1">
                                <User className="w-3 h-3" />
                                {apt.employee}
                              </span>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">
                              {apt.service}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="h-[60px] border-b border-dashed border-border" />
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Appointments List */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Proximos agendamentos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredAppointments.slice(0, 5).map((apt) => (
              <div
                key={apt.id}
                className="flex items-center gap-3 p-3 bg-secondary/50 rounded-lg hover:bg-secondary transition-colors cursor-pointer"
                onClick={() => setSelectedAppointment(apt)}
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Dog className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-foreground">{apt.petName}</span>
                    <span className="text-xs text-muted-foreground">
                      {apt.date} as {apt.time}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground truncate">
                    {apt.tutor} - {apt.service}
                  </p>
                </div>
                <Badge className={cn("shrink-0", statusStyles[apt.status].color)}>
                  {statusStyles[apt.status].label}
                </Badge>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Ver detalhes</DropdownMenuItem>
                    <DropdownMenuItem>Editar</DropdownMenuItem>
                    <DropdownMenuItem>Cancelar</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
