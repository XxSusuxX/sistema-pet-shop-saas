"use client"

import { useState } from "react"
import {
  Dog,
  Clock,
  Phone,
  MessageCircle,
  AlertCircle,
  ChevronRight,
  Search,
  Filter,
  Plus,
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
import {
  mockPets,
  type Pet,
  type PetStatus,
  statusLabels,
} from "@/lib/mock-data"

const columns: { id: PetStatus; label: string; color: string }[] = [
  { id: "waiting", label: "Aguardando coleta", color: "bg-warning" },
  { id: "collected", label: "Coletado", color: "bg-info" },
  { id: "bathing", label: "Em banho", color: "bg-primary" },
  { id: "grooming", label: "Em tosa", color: "bg-accent" },
  { id: "finished", label: "Finalizado", color: "bg-success" },
  { id: "delivery", label: "Saiu para entrega", color: "bg-secondary" },
]

const quickActions: { label: string; targetStatus: PetStatus }[] = [
  { label: "Coletado", targetStatus: "collected" },
  { label: "Banho iniciado", targetStatus: "bathing" },
  { label: "Banho finalizado", targetStatus: "grooming" },
  { label: "Tosa iniciada", targetStatus: "grooming" },
  { label: "Finalizado", targetStatus: "finished" },
  { label: "Saiu entrega", targetStatus: "delivery" },
]

export default function OperacaoPage() {
  const [pets, setPets] = useState<Pet[]>(mockPets)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null)
  const [viewMode, setViewMode] = useState<"kanban" | "list">("kanban")

  const filteredPets = pets.filter(
    (pet) =>
      pet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pet.tutor.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const getPetsByStatus = (status: PetStatus) =>
    filteredPets.filter((pet) => pet.status === status)

  const updatePetStatus = (petId: string, newStatus: PetStatus) => {
    setPets((prev) =>
      prev.map((pet) =>
        pet.id === petId ? { ...pet, status: newStatus } : pet
      )
    )
    if (selectedPet?.id === petId) {
      setSelectedPet((prev) => (prev ? { ...prev, status: newStatus } : null))
    }
  }

  const getNextStatus = (currentStatus: PetStatus): PetStatus | null => {
    const order: PetStatus[] = ["waiting", "collected", "bathing", "grooming", "finished", "delivery"]
    const currentIndex = order.indexOf(currentStatus)
    return currentIndex < order.length - 1 ? order[currentIndex + 1] : null
  }

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Operacao</h1>
            <p className="text-sm text-muted-foreground">
              {filteredPets.length} pets em atendimento
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="hidden sm:flex">
              <Filter className="w-4 h-4 mr-2" />
              Filtrar
            </Button>
            <Button size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Novo pet
            </Button>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Buscar por pet ou tutor..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-10 bg-secondary/50 border-transparent"
          />
        </div>

        {/* View toggle for mobile */}
        <div className="flex gap-2 lg:hidden">
          <Button
            variant={viewMode === "kanban" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("kanban")}
            className="flex-1"
          >
            Kanban
          </Button>
          <Button
            variant={viewMode === "list" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("list")}
            className="flex-1"
          >
            Lista
          </Button>
        </div>
      </div>

      {/* Kanban Board - Desktop */}
      <div className="hidden lg:block overflow-x-auto pb-4">
        <div className="flex gap-4 min-w-max">
          {columns.map((column) => (
            <div key={column.id} className="w-72 shrink-0">
              <div className="flex items-center gap-2 mb-3">
                <div className={cn("w-3 h-3 rounded-full", column.color)} />
                <h3 className="font-medium text-foreground">{column.label}</h3>
                <Badge variant="secondary" className="ml-auto">
                  {getPetsByStatus(column.id).length}
                </Badge>
              </div>
              <div className="space-y-3">
                {getPetsByStatus(column.id).map((pet) => (
                  <PetCard
                    key={pet.id}
                    pet={pet}
                    onSelect={() => setSelectedPet(pet)}
                    onUpdateStatus={updatePetStatus}
                    isSelected={selectedPet?.id === pet.id}
                  />
                ))}
                {getPetsByStatus(column.id).length === 0 && (
                  <div className="p-4 border-2 border-dashed border-border rounded-lg text-center text-sm text-muted-foreground">
                    Nenhum pet
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile View */}
      <div className="lg:hidden">
        {viewMode === "kanban" ? (
          <div className="space-y-6">
            {columns.map((column) => {
              const columnPets = getPetsByStatus(column.id)
              if (columnPets.length === 0) return null
              return (
                <div key={column.id}>
                  <div className="flex items-center gap-2 mb-3 sticky top-0 bg-background py-2 z-10">
                    <div className={cn("w-3 h-3 rounded-full", column.color)} />
                    <h3 className="font-medium text-foreground">{column.label}</h3>
                    <Badge variant="secondary">{columnPets.length}</Badge>
                  </div>
                  <div className="space-y-3">
                    {columnPets.map((pet) => (
                      <PetCard
                        key={pet.id}
                        pet={pet}
                        onSelect={() => setSelectedPet(pet)}
                        onUpdateStatus={updatePetStatus}
                        isSelected={selectedPet?.id === pet.id}
                        showQuickActions
                      />
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="space-y-2">
            {filteredPets.map((pet) => (
              <PetListItem
                key={pet.id}
                pet={pet}
                onSelect={() => setSelectedPet(pet)}
                onUpdateStatus={updatePetStatus}
              />
            ))}
          </div>
        )}
      </div>

      {/* Pet Detail Modal/Sidebar */}
      {selectedPet && (
        <PetDetailPanel
          pet={selectedPet}
          onClose={() => setSelectedPet(null)}
          onUpdateStatus={updatePetStatus}
        />
      )}
    </div>
  )
}

function PetCard({
  pet,
  onSelect,
  onUpdateStatus,
  isSelected,
  showQuickActions = false,
}: {
  pet: Pet
  onSelect: () => void
  onUpdateStatus: (petId: string, status: PetStatus) => void
  isSelected?: boolean
  showQuickActions?: boolean
}) {
  const getNextStatus = (currentStatus: PetStatus): PetStatus | null => {
    const order: PetStatus[] = ["waiting", "collected", "bathing", "grooming", "finished", "delivery"]
    const currentIndex = order.indexOf(currentStatus)
    return currentIndex < order.length - 1 ? order[currentIndex + 1] : null
  }

  const nextStatus = getNextStatus(pet.status)

  return (
    <Card
      className={cn(
        "cursor-pointer transition-all duration-200 hover:shadow-md",
        isSelected && "ring-2 ring-primary"
      )}
      onClick={onSelect}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Dog className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h4 className="font-semibold text-foreground">{pet.name}</h4>
              <p className="text-xs text-muted-foreground">{pet.breed}</p>
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Ver detalhes</DropdownMenuItem>
              <DropdownMenuItem>Editar</DropdownMenuItem>
              <DropdownMenuItem>Contatar tutor</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <span className="font-medium text-foreground">{pet.tutor}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="w-3.5 h-3.5" />
            {pet.scheduledTime} - {pet.service}
          </div>
          {pet.notes && (
            <div className="flex items-start gap-2 p-2 bg-warning/10 rounded-md text-warning text-xs">
              <AlertCircle className="w-3.5 h-3.5 mt-0.5 shrink-0" />
              <span>{pet.notes}</span>
            </div>
          )}
        </div>

        {(showQuickActions || nextStatus) && (
          <div className="mt-4 pt-3 border-t border-border">
            {nextStatus && (
              <Button
                size="sm"
                className="w-full"
                onClick={(e) => {
                  e.stopPropagation()
                  onUpdateStatus(pet.id, nextStatus)
                }}
              >
                {statusLabels[nextStatus]}
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function PetListItem({
  pet,
  onSelect,
  onUpdateStatus,
}: {
  pet: Pet
  onSelect: () => void
  onUpdateStatus: (petId: string, status: PetStatus) => void
}) {
  const getNextStatus = (currentStatus: PetStatus): PetStatus | null => {
    const order: PetStatus[] = ["waiting", "collected", "bathing", "grooming", "finished", "delivery"]
    const currentIndex = order.indexOf(currentStatus)
    return currentIndex < order.length - 1 ? order[currentIndex + 1] : null
  }

  const nextStatus = getNextStatus(pet.status)
  const columnColor = columns.find((c) => c.id === pet.status)?.color || "bg-secondary"

  return (
    <div
      className="flex items-center gap-3 p-4 bg-card border border-border rounded-lg cursor-pointer hover:bg-secondary/50 transition-colors"
      onClick={onSelect}
    >
      <div className={cn("w-1.5 h-12 rounded-full shrink-0", columnColor)} />
      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
        <Dog className="w-5 h-5 text-primary" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-foreground">{pet.name}</span>
          <span className="text-xs text-muted-foreground">{pet.scheduledTime}</span>
        </div>
        <p className="text-sm text-muted-foreground truncate">
          {pet.tutor} - {pet.service}
        </p>
      </div>
      {nextStatus && (
        <Button
          size="sm"
          variant="outline"
          onClick={(e) => {
            e.stopPropagation()
            onUpdateStatus(pet.id, nextStatus)
          }}
        >
          {statusLabels[nextStatus]}
        </Button>
      )}
    </div>
  )
}

function PetDetailPanel({
  pet,
  onClose,
  onUpdateStatus,
}: {
  pet: Pet
  onClose: () => void
  onUpdateStatus: (petId: string, status: PetStatus) => void
}) {
  const allStatuses: PetStatus[] = ["waiting", "collected", "bathing", "grooming", "finished", "delivery"]

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40"
        onClick={onClose}
      />
      
      {/* Panel */}
      <div className="fixed bottom-0 left-0 right-0 lg:bottom-auto lg:top-0 lg:left-auto lg:right-0 lg:w-96 lg:h-full z-50 bg-card border-t lg:border-l border-border rounded-t-2xl lg:rounded-none shadow-xl animate-slide-up lg:animate-fade-in overflow-hidden">
        <div className="flex flex-col h-full max-h-[80vh] lg:max-h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Dog className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="font-bold text-lg text-foreground">{pet.name}</h2>
                <p className="text-sm text-muted-foreground">{pet.breed}</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose}>
              Fechar
            </Button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {/* Tutor info */}
            <div className="space-y-3">
              <h3 className="font-semibold text-sm text-foreground">Tutor</h3>
              <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
                <div>
                  <p className="font-medium text-foreground">{pet.tutor}</p>
                  <p className="text-sm text-muted-foreground">{pet.tutorPhone}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" className="h-9 w-9">
                    <Phone className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="icon" className="h-9 w-9">
                    <MessageCircle className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Service info */}
            <div className="space-y-3">
              <h3 className="font-semibold text-sm text-foreground">Servico</h3>
              <div className="p-3 bg-secondary/50 rounded-lg">
                <p className="font-medium text-foreground">{pet.service}</p>
                <p className="text-sm text-muted-foreground">Agendado para {pet.scheduledTime}</p>
              </div>
            </div>

            {/* Notes */}
            {pet.notes && (
              <div className="space-y-3">
                <h3 className="font-semibold text-sm text-foreground">Observacoes</h3>
                <div className="p-3 bg-warning/10 border border-warning/20 rounded-lg">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-warning mt-0.5" />
                    <p className="text-sm text-foreground">{pet.notes}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Status timeline */}
            <div className="space-y-3">
              <h3 className="font-semibold text-sm text-foreground">Status</h3>
              <div className="space-y-0">
                {allStatuses.map((status, index) => {
                  const isCompleted = allStatuses.indexOf(pet.status) >= index
                  const isCurrent = pet.status === status
                  const column = columns.find((c) => c.id === status)
                  
                  return (
                    <div key={status} className="flex items-center gap-3">
                      <div className="flex flex-col items-center">
                        <div
                          className={cn(
                            "w-4 h-4 rounded-full border-2 transition-colors",
                            isCompleted
                              ? cn(column?.color, "border-transparent")
                              : "border-border bg-background"
                          )}
                        />
                        {index < allStatuses.length - 1 && (
                          <div
                            className={cn(
                              "w-0.5 h-8",
                              isCompleted && allStatuses.indexOf(pet.status) > index
                                ? "bg-primary"
                                : "bg-border"
                            )}
                          />
                        )}
                      </div>
                      <span
                        className={cn(
                          "text-sm py-2",
                          isCurrent
                            ? "font-medium text-foreground"
                            : isCompleted
                            ? "text-muted-foreground"
                            : "text-muted-foreground/50"
                        )}
                      >
                        {statusLabels[status]}
                        {isCurrent && (
                          <span className="ml-2 text-xs text-primary">(atual)</span>
                        )}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Quick actions */}
          <div className="p-4 border-t border-border space-y-2">
            <p className="text-xs font-medium text-muted-foreground mb-3">Acoes rapidas</p>
            <div className="grid grid-cols-2 gap-2">
              {quickActions.map((action) => (
                <Button
                  key={action.label}
                  variant="outline"
                  size="sm"
                  className="h-12 text-xs"
                  onClick={() => onUpdateStatus(pet.id, action.targetStatus)}
                >
                  {action.label}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
