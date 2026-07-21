"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Search,
  Plus,
  MoreVertical,
  Dog,
  Cat,
  Calendar,
  User,
  AlertCircle,
  Filter,
  Droplets,
  Scissors,
  ChevronRight,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

interface Pet {
  id: string
  name: string
  breed: string
  type: "dog" | "cat"
  tutor: string
  tutorId: string
  birthDate: string
  weight: string
  notes?: string
  lastVisit: string
  totalVisits: number
  currentService?: string
  currentStatus?: string
}

import { usePets } from "@/lib/usePets"

// mock data replaced by Supabase-backed hook

const statusConfig: Record<string, { label: string; color: string }> = {
  aguardando: { label: "Aguardando", color: "bg-warning/10 text-warning" },
  coletado: { label: "Coletado", color: "bg-info/10 text-info" },
  em_banho: { label: "Em banho", color: "bg-primary/10 text-primary" },
  em_tosa: { label: "Em tosa", color: "bg-accent text-accent-foreground" },
  finalizado: { label: "Finalizado", color: "bg-success/10 text-success" },
  entrega: { label: "Entrega", color: "bg-secondary text-secondary-foreground" },
}

export default function PetsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [typeFilter, setTypeFilter] = useState<"all" | "dog" | "cat">("all")

  const { pets, loading } = usePets()

  const filteredPets = pets.filter((pet) => {
    const matchesSearch =
      (pet.name || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (pet.breed || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (pet.tutor || "").toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = typeFilter === "all" || pet.type === typeFilter
    return matchesSearch && matchesType
  })

  const activePets = pets.filter(p => p.currentStatus)
  const dogsCount = pets.filter(p => p.type === "dog").length
  const catsCount = pets.filter(p => p.type === "cat").length

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Pets</h1>
            <p className="text-sm text-muted-foreground">
              {loading ? '...' : pets.length} pets cadastrados
            </p>
          </div>
          <Button size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Cadastrar pet
          </Button>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Buscar por nome, raca ou tutor..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-10 bg-secondary/50 border-transparent"
            />
          </div>
          <Select
            value={typeFilter}
            onValueChange={(value: "all" | "dog" | "cat") => setTypeFilter(value)}
          >
            <SelectTrigger className="w-full sm:w-40 h-10 bg-secondary/50 border-transparent">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Filtrar" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="dog">Cachorros</SelectItem>
              <SelectItem value="cat">Gatos</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-foreground">{filteredPets.length}</p>
            <p className="text-xs text-muted-foreground">Total de pets</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-primary">{activePets.length}</p>
            <p className="text-xs text-muted-foreground">Em atendimento</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <Dog className="w-6 h-6 text-muted-foreground" />
            <div>
              <p className="text-2xl font-bold text-foreground">{dogsCount}</p>
              <p className="text-xs text-muted-foreground">Cachorros</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <Cat className="w-6 h-6 text-muted-foreground" />
            <div>
              <p className="text-2xl font-bold text-foreground">{catsCount}</p>
              <p className="text-xs text-muted-foreground">Gatos</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredPets.map((pet) => (
          <Link key={pet.id} href={`/dashboard/pets/${pet.id}`}>
            <Card className="hover:shadow-md hover:border-primary/20 transition-all cursor-pointer h-full">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      {pet.type === "dog" ? (
                        <Dog className="w-6 h-6 text-primary" />
                      ) : (
                        <Cat className="w-6 h-6 text-primary" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{pet.name}</h3>
                      <p className="text-sm text-muted-foreground">{pet.breed}</p>
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild onClick={(e) => e.preventDefault()}>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>Ver perfil</DropdownMenuItem>
                      <DropdownMenuItem>Editar</DropdownMenuItem>
                      <DropdownMenuItem>Historico</DropdownMenuItem>
                      <DropdownMenuItem>Novo agendamento</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <User className="w-4 h-4" />
                    <span>{pet.tutor}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Peso: {pet.weight}</span>
                    <span className="text-muted-foreground">{pet.totalVisits} visitas</span>
                  </div>

                  {pet.currentStatus && (
                    <div className="flex items-center justify-between pt-2 border-t border-border mt-2">
                      <div className="flex items-center gap-2">
                        {pet.currentService?.includes("Tosa") ? (
                          <Scissors className="w-4 h-4 text-muted-foreground" />
                        ) : (
                          <Droplets className="w-4 h-4 text-muted-foreground" />
                        )}
                        <span className="text-xs">{pet.currentService}</span>
                      </div>
                      <Badge className={cn("text-xs", statusConfig[pet.currentStatus]?.color)}>
                        {statusConfig[pet.currentStatus]?.label}
                      </Badge>
                    </div>
                  )}

                  {!pet.currentStatus && (
                    <div className="flex items-center gap-2 text-muted-foreground pt-2 border-t border-border mt-2">
                      <Calendar className="w-4 h-4" />
                      <span className="text-xs">
                        Ultima visita: {new Date(pet.lastVisit).toLocaleDateString("pt-BR")}
                      </span>
                    </div>
                  )}
                </div>

                {pet.notes && (
                  <div className="mt-3 p-2 bg-warning/10 rounded-md flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-warning mt-0.5 shrink-0" />
                    <span className="text-xs text-warning">{pet.notes}</span>
                  </div>
                )}

                <div className="flex items-center justify-end mt-3 text-xs text-primary">
                  Ver detalhes
                  <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
