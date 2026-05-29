"use client"

import { useState } from "react"
import {
  Search,
  Plus,
  Filter,
  MoreVertical,
  Dog,
  Calendar,
  User,
  AlertCircle,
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
import { cn } from "@/lib/utils"

const mockPetsData = [
  {
    id: "1",
    name: "Thor",
    breed: "Golden Retriever",
    tutor: "Carlos Silva",
    birthDate: "2020-05-15",
    weight: "32kg",
    notes: "Alergia na orelha",
    lastVisit: "2024-01-15",
    totalVisits: 12,
  },
  {
    id: "2",
    name: "Luna",
    breed: "Poodle",
    tutor: "Ana Beatriz",
    birthDate: "2019-08-20",
    weight: "8kg",
    notes: "Prefere secador no frio",
    lastVisit: "2024-01-14",
    totalVisits: 8,
  },
  {
    id: "3",
    name: "Max",
    breed: "Bulldog Frances",
    tutor: "Roberto Nunes",
    birthDate: "2021-03-10",
    weight: "12kg",
    notes: "",
    lastVisit: "2024-01-10",
    totalVisits: 5,
  },
  {
    id: "4",
    name: "Bella",
    breed: "Shih Tzu",
    tutor: "Fernanda Costa",
    birthDate: "2018-11-25",
    weight: "6kg",
    notes: "Tosa na tesoura",
    lastVisit: "2023-12-20",
    totalVisits: 15,
  },
  {
    id: "5",
    name: "Rex",
    breed: "Pastor Alemao",
    tutor: "Marcos Oliveira",
    birthDate: "2017-02-14",
    weight: "38kg",
    notes: "",
    lastVisit: "2024-01-15",
    totalVisits: 20,
  },
]

export default function PetsPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredPets = mockPetsData.filter(
    (pet) =>
      pet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pet.breed.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pet.tutor.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Pets</h1>
            <p className="text-sm text-muted-foreground">
              {mockPetsData.length} pets cadastrados
            </p>
          </div>
          <Button size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Novo pet
          </Button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Buscar por nome, raca ou tutor..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-10 bg-secondary/50 border-transparent"
          />
        </div>
      </div>

      {/* Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredPets.map((pet) => (
          <Card key={pet.id} className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Dog className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{pet.name}</h3>
                    <p className="text-sm text-muted-foreground">{pet.breed}</p>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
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
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>Ultima visita: {new Date(pet.lastVisit).toLocaleDateString("pt-BR")}</span>
                </div>
              </div>

              {pet.notes && (
                <div className="mt-3 p-2 bg-warning/10 rounded-md flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-warning mt-0.5 shrink-0" />
                  <span className="text-xs text-warning">{pet.notes}</span>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
