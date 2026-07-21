"use client"

import { useState } from "react"
import {
  Search,
  Plus,
  MoreVertical,
  Scissors,
  Droplets,
  Sparkles,
  Clock,
  DollarSign,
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

const mockServices = [
  {
    id: "1",
    name: "Banho",
    description: "Banho completo com shampoo e condicionador",
    duration: "45 min",
    price: 60,
    icon: Droplets,
    color: "bg-info/10 text-info",
    popular: true,
  },
  {
    id: "2",
    name: "Tosa",
    description: "Tosa completa na maquina ou tesoura",
    duration: "60 min",
    price: 80,
    icon: Scissors,
    color: "bg-warning/10 text-warning",
    popular: true,
  },
  {
    id: "3",
    name: "Banho + Tosa",
    description: "Combo banho completo e tosa",
    duration: "90 min",
    price: 120,
    icon: Sparkles,
    color: "bg-primary/10 text-primary",
    popular: true,
  },
  {
    id: "4",
    name: "Tosa Higienica",
    description: "Tosa das areas intimas e patas",
    duration: "20 min",
    price: 35,
    icon: Scissors,
    color: "bg-secondary text-secondary-foreground",
    popular: false,
  },
  {
    id: "5",
    name: "Hidratacao",
    description: "Tratamento de hidratacao profunda",
    duration: "30 min",
    price: 45,
    icon: Droplets,
    color: "bg-success/10 text-success",
    popular: false,
  },
  {
    id: "6",
    name: "Spa Completo",
    description: "Banho, tosa, hidratacao e massagem",
    duration: "120 min",
    price: 180,
    icon: Sparkles,
    color: "bg-accent text-accent-foreground",
    popular: false,
  },
]

export default function ServicosPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredServices = mockServices.filter(
    (service) =>
      service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Servicos</h1>
            <p className="text-sm text-muted-foreground">
              {mockServices.length} servicos disponiveis
            </p>
          </div>
          <Button size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Novo servico
          </Button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Buscar servicos..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-10 bg-secondary/50 border-transparent"
          />
        </div>
      </div>

      {/* Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredServices.map((service) => (
          <Card key={service.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center", service.color)}>
                    <service.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-foreground">{service.name}</h3>
                      {service.popular && (
                        <Badge variant="secondary" className="text-xs">Popular</Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{service.description}</p>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Editar</DropdownMenuItem>
                    <DropdownMenuItem>Duplicar</DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">Desativar</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  {service.duration}
                </div>
                <div className="flex items-center gap-1 text-lg font-bold text-foreground">
                  <DollarSign className="w-4 h-4" />
                  {service.price}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
