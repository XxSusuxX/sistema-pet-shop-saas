"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Search,
  Plus,
  MoreVertical,
  Phone,
  Mail,
  Dog,
  Calendar,
  X,
  MessageCircle,
  Cat,
  Copy,
  ExternalLink,
  Edit,
  Trash2,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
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
import { usePets } from "@/lib/usePets"

interface Pet {
  id: string
  name: string
  breed: string
  type: "dog" | "cat"
  size: "pequeno" | "medio" | "grande"
  notes?: string
}

interface Client {
  id: string
  name: string
  email: string
  phone: string
  whatsapp: string
  address?: string
  pets: Pet[]
  lastVisit: string
  totalVisits: number
  status: "active" | "inactive"
  notes?: string
}

const mockClients: Client[] = [
  {
    id: "1",
    name: "Carlos Silva",
    email: "carlos@email.com",
    phone: "(11) 99999-1234",
    whatsapp: "5511999991234",
    address: "Rua das Flores, 123 - Jardim America",
    pets: [
      { id: "p1", name: "Thor", breed: "Golden Retriever", type: "dog", size: "grande", notes: "Alergia na orelha" },
    ],
    lastVisit: "2024-01-15",
    totalVisits: 12,
    status: "active",
  },
  {
    id: "2",
    name: "Ana Beatriz",
    email: "ana@email.com",
    phone: "(11) 98888-5678",
    whatsapp: "5511988885678",
    address: "Av. Paulista, 1000 - Bela Vista",
    pets: [
      { id: "p2", name: "Luna", breed: "Poodle", type: "dog", size: "pequeno", notes: "Prefere secador no frio" },
      { id: "p3", name: "Mimi", breed: "Siames", type: "cat", size: "pequeno" },
    ],
    lastVisit: "2024-01-14",
    totalVisits: 8,
    status: "active",
  },
  {
    id: "3",
    name: "Roberto Nunes",
    email: "roberto@email.com",
    phone: "(11) 97777-9012",
    whatsapp: "5511977779012",
    pets: [
      { id: "p4", name: "Max", breed: "Bulldog Frances", type: "dog", size: "medio" },
    ],
    lastVisit: "2024-01-10",
    totalVisits: 5,
    status: "active",
  },
  {
    id: "4",
    name: "Fernanda Costa",
    email: "fernanda@email.com",
    phone: "(11) 96666-3456",
    whatsapp: "5511966663456",
    address: "Rua Augusta, 500",
    pets: [
      { id: "p5", name: "Bella", breed: "Shih Tzu", type: "dog", size: "pequeno", notes: "Tosa na tesoura" },
    ],
    lastVisit: "2023-12-20",
    totalVisits: 3,
    status: "inactive",
  },
  {
    id: "5",
    name: "Marcos Oliveira",
    email: "marcos@email.com",
    phone: "(11) 95555-7890",
    whatsapp: "5511955557890",
    address: "Rua Oscar Freire, 200",
    pets: [
      { id: "p6", name: "Rex", breed: "Pastor Alemao", type: "dog", size: "grande" },
      { id: "p7", name: "Nina", breed: "Labrador", type: "dog", size: "grande" },
    ],
    lastVisit: "2024-01-15",
    totalVisits: 20,
    status: "active",
    notes: "Cliente VIP - 10% desconto",
  },
]

export default function ClientesPage() {
  const [clients] = useState<Client[]>(mockClients)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "inactive">("all")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedClient, setSelectedClient] = useState<Client | null>(null)
  const [isPetModalOpen, setIsPetModalOpen] = useState(false)

  const filteredClients = clients.filter((client) => {
    const matchesSearch =
      client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.phone.includes(searchQuery) ||
      client.pets.some(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesStatus =
      statusFilter === "all" || client.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleSendWhatsApp = (client: Client) => {
    const message = encodeURIComponent(
      `Ola ${client.name.split(" ")[0]}, acompanhe o atendimento do seu pet em tempo real:\nhttps://petflow.com/acompanhar/${client.id}`
    )
    window.open(`https://wa.me/${client.whatsapp}?text=${message}`, "_blank")
  }

  const handleCopyLink = (clientId: string) => {
    navigator.clipboard.writeText(`https://petflow.com/acompanhar/${clientId}`)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Clientes</h1>
            <p className="text-sm text-muted-foreground">
              {clients.length} clientes cadastrados
            </p>
          </div>
          <Button size="sm" onClick={() => setIsModalOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Cadastrar cliente
          </Button>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Buscar por nome, email, telefone ou pet..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-10 bg-secondary/50 border-transparent"
            />
          </div>
          <Select
            value={statusFilter}
            onValueChange={(value: "all" | "active" | "inactive") =>
              setStatusFilter(value)
            }
          >
            <SelectTrigger className="w-full sm:w-40 h-10 bg-secondary/50 border-transparent">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="active">Ativos</SelectItem>
              <SelectItem value="inactive">Inativos</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-foreground">{clients.length}</p>
            <p className="text-xs text-muted-foreground">Total de clientes</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-success">
              {clients.filter((c) => c.status === "active").length}
            </p>
            <p className="text-xs text-muted-foreground">Clientes ativos</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-foreground">
              {clients.reduce((acc, c) => acc + c.pets.length, 0)}
            </p>
            <p className="text-xs text-muted-foreground">Pets cadastrados</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-foreground">
              {clients.reduce((acc, c) => acc + c.totalVisits, 0)}
            </p>
            <p className="text-xs text-muted-foreground">Total de visitas</p>
          </CardContent>
        </Card>
      </div>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                    Cliente
                  </th>
                  <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                    Contato
                  </th>
                  <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                    Pets
                  </th>
                  <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                    Ultima visita
                  </th>
                  <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                    Status
                  </th>
                  <th className="text-right p-4 text-sm font-medium text-muted-foreground">
                    Acoes
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredClients.map((client) => (
                  <tr
                    key={client.id}
                    className="border-b border-border hover:bg-secondary/50 transition-colors cursor-pointer"
                    onClick={() => setSelectedClient(client)}
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="text-sm font-medium text-primary">
                            {client.name.split(" ").map((n) => n[0]).join("")}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{client.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {client.totalVisits} visitas
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="space-y-1">
                        <p className="text-sm text-foreground flex items-center gap-1">
                          <Phone className="w-3 h-3" />
                          {client.phone}
                        </p>
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                          <Mail className="w-3 h-3" />
                          {client.email}
                        </p>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2 flex-wrap">
                        {client.pets.map((pet) => (
                          <Badge key={pet.id} variant="secondary" className="gap-1">
                            {pet.type === "dog" ? (
                              <Dog className="w-3 h-3" />
                            ) : (
                              <Cat className="w-3 h-3" />
                            )}
                            {pet.name}
                          </Badge>
                        ))}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        {new Date(client.lastVisit).toLocaleDateString("pt-BR")}
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge
                        className={cn(
                          client.status === "active"
                            ? "bg-success/10 text-success"
                            : "bg-secondary text-secondary-foreground"
                        )}
                      >
                        {client.status === "active" ? "Ativo" : "Inativo"}
                      </Badge>
                    </td>
                    <td className="p-4 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={(e) => {
                            e.stopPropagation()
                            setSelectedClient(client)
                          }}>
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Ver perfil
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={(e) => {
                            e.stopPropagation()
                          }}>
                            <Edit className="w-4 h-4 mr-2" />
                            Editar
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={(e) => {
                            e.stopPropagation()
                            handleSendWhatsApp(client)
                          }}>
                            <MessageCircle className="w-4 h-4 mr-2" />
                            Enviar WhatsApp
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={(e) => {
                            e.stopPropagation()
                            handleCopyLink(client.id)
                          }}>
                            <Copy className="w-4 h-4 mr-2" />
                            Copiar link
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive" onClick={(e) => e.stopPropagation()}>
                            <Trash2 className="w-4 h-4 mr-2" />
                            Excluir
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile List */}
          <div className="md:hidden divide-y divide-border">
            {filteredClients.map((client) => (
              <div
                key={client.id}
                className="p-4 hover:bg-secondary/50 transition-colors cursor-pointer"
                onClick={() => setSelectedClient(client)}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-sm font-medium text-primary">
                        {client.name.split(" ").map((n) => n[0]).join("")}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{client.name}</p>
                      <p className="text-xs text-muted-foreground">{client.phone}</p>
                    </div>
                  </div>
                  <Badge
                    className={cn(
                      client.status === "active"
                        ? "bg-success/10 text-success"
                        : "bg-secondary text-secondary-foreground"
                    )}
                  >
                    {client.status === "active" ? "Ativo" : "Inativo"}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 flex-wrap">
                    {client.pets.map((pet) => (
                      <Badge key={pet.id} variant="secondary" className="gap-1 text-xs">
                        {pet.type === "dog" ? (
                          <Dog className="w-3 h-3" />
                        ) : (
                          <Cat className="w-3 h-3" />
                        )}
                        {pet.name}
                      </Badge>
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(client.lastVisit).toLocaleDateString("pt-BR")}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* New Client Modal */}
      {isModalOpen && (
        <ClientModal 
          onClose={() => setIsModalOpen(false)} 
          onOpenPetModal={() => setIsPetModalOpen(true)}
        />
      )}

      {/* Pet Modal */}
      {isPetModalOpen && (
        <PetModal onClose={() => setIsPetModalOpen(false)} />
      )}

      {/* Client Detail Modal */}
      {selectedClient && (
        <ClientDetailModal 
          client={selectedClient} 
          onClose={() => setSelectedClient(null)}
          onSendWhatsApp={() => handleSendWhatsApp(selectedClient)}
          onCopyLink={() => handleCopyLink(selectedClient.id)}
        />
      )}
    </div>
  )
}

function ClientModal({ 
  onClose, 
  onOpenPetModal 
}: { 
  onClose: () => void
  onOpenPetModal: () => void 
}) {
  return (
    <>
      <div
        className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40"
        onClick={onClose}
      />
      <div className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-lg z-50 bg-card border border-border rounded-2xl shadow-xl animate-scale-in overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between p-4 border-b border-border shrink-0">
          <h2 className="font-semibold text-lg text-foreground">Cadastrar cliente</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>
        
        <div className="p-4 space-y-4 overflow-y-auto flex-1">
          <div className="space-y-2">
            <Label htmlFor="name">Nome completo</Label>
            <Input id="name" placeholder="Ex: Joao Silva" className="h-10" />
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="email">E-mail</Label>
              <Input id="email" type="email" placeholder="email@exemplo.com" className="h-10" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Telefone</Label>
              <Input id="phone" placeholder="(11) 99999-9999" className="h-10" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="whatsapp">WhatsApp</Label>
            <Input id="whatsapp" placeholder="(11) 99999-9999" className="h-10" />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="address">Endereco</Label>
            <Input id="address" placeholder="Rua, numero, bairro" className="h-10" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Observacoes</Label>
            <Textarea id="notes" placeholder="Observacoes sobre o cliente..." className="resize-none" rows={3} />
          </div>
          
          <div className="pt-2 border-t border-border">
            <div className="flex items-center justify-between mb-3">
              <Label>Pet</Label>
              <Button variant="ghost" size="sm" className="text-xs text-primary" onClick={onOpenPetModal}>
                <Plus className="w-3 h-3 mr-1" />
                Cadastrar pet
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="petName">Nome do pet</Label>
                <Input id="petName" placeholder="Ex: Thor" className="h-10" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="breed">Raca</Label>
                <Input id="breed" placeholder="Ex: Golden Retriever" className="h-10" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="petType">Tipo</Label>
                <Select>
                  <SelectTrigger className="h-10">
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dog">Cachorro</SelectItem>
                    <SelectItem value="cat">Gato</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="size">Porte</Label>
                <Select>
                  <SelectTrigger className="h-10">
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pequeno">Pequeno</SelectItem>
                    <SelectItem value="medio">Medio</SelectItem>
                    <SelectItem value="grande">Grande</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex gap-3 p-4 border-t border-border shrink-0">
          <Button variant="outline" className="flex-1" onClick={onClose}>
            Cancelar
          </Button>
          <Button className="flex-1" onClick={onClose}>
            Cadastrar
          </Button>
        </div>
      </div>
    </>
  )
}

function PetModal({ onClose }: { onClose: () => void }) {
  const [name, setName] = useState("")
  const [breed, setBreed] = useState("")
  const [type, setType] = useState<"dog" | "cat" | "">("")
  const [size, setSize] = useState<"pequeno" | "medio" | "grande" | "">("")
  const [notes, setNotes] = useState("")
  const [saving, setSaving] = useState(false)
  const { createPet } = usePets()

  const handleCreate = async () => {
    try {
      setSaving(true)
      await createPet({ name, breed, type: type || undefined, size: size || undefined, notes })
      onClose()
    } catch (err) {
      console.error("Failed to create pet:", err)
      // Ideally surface an error to the user (toast) — add later
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <div
        className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50"
        onClick={onClose}
      />
      <div className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-md z-[60] bg-card border border-border rounded-2xl shadow-xl animate-scale-in overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="font-semibold text-lg text-foreground">Cadastrar pet</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>
        
        <div className="p-4 space-y-4 max-h-[60vh] overflow-y-auto">
          <div className="space-y-2">
            <Label htmlFor="petNameNew">Nome do pet</Label>
            <Input id="petNameNew" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex: Thor" className="h-10" />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="breedNew">Raca</Label>
            <Input id="breedNew" value={breed} onChange={(e) => setBreed(e.target.value)} placeholder="Ex: Golden Retriever" className="h-10" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Tipo</Label>
              <Select value={type} onValueChange={(v: "dog" | "cat" | "") => setType(v)}>
                <SelectTrigger className="h-10">
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="dog">Cachorro</SelectItem>
                  <SelectItem value="cat">Gato</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Porte</Label>
              <Select value={size} onValueChange={(v: "pequeno" | "medio" | "grande" | "") => setSize(v)}>
                <SelectTrigger className="h-10">
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pequeno">Pequeno</SelectItem>
                  <SelectItem value="medio">Medio</SelectItem>
                  <SelectItem value="grande">Grande</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="petNotes">Observacoes</Label>
            <Textarea id="petNotes" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Alergias, preferencias, etc..." className="resize-none" rows={3} />
          </div>
        </div>
        
        <div className="flex gap-3 p-4 border-t border-border">
          <Button variant="outline" className="flex-1" onClick={onClose}>
            Cancelar
          </Button>
          <Button className="flex-1" onClick={handleCreate} disabled={saving || !name}>
            {saving ? "Salvando..." : "Cadastrar"}
          </Button>
        </div>
      </div>
    </>
  )
}

function ClientDetailModal({ 
  client, 
  onClose,
  onSendWhatsApp,
  onCopyLink,
}: { 
  client: Client
  onClose: () => void 
  onSendWhatsApp: () => void
  onCopyLink: () => void
}) {
  return (
    <>
      <div
        className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40"
        onClick={onClose}
      />
      <div className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-2xl z-50 bg-card border border-border rounded-2xl shadow-xl animate-scale-in overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between p-4 border-b border-border shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-lg font-medium text-primary">
                {client.name.split(" ").map((n) => n[0]).join("")}
              </span>
            </div>
            <div>
              <h2 className="font-semibold text-lg text-foreground">{client.name}</h2>
              <p className="text-sm text-muted-foreground">{client.totalVisits} visitas</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>
        
        <div className="p-4 space-y-6 overflow-y-auto flex-1">
          {/* Client Info */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground">Informacoes do cliente</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex items-center gap-2 text-sm">
                <Phone className="w-4 h-4 text-muted-foreground" />
                <span>{client.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <MessageCircle className="w-4 h-4 text-muted-foreground" />
                <span>{client.whatsapp ? `+${client.whatsapp}` : client.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <span>{client.email}</span>
              </div>
              {client.address && (
                <div className="flex items-center gap-2 text-sm sm:col-span-2">
                  <span className="text-muted-foreground">Endereco:</span>
                  <span>{client.address}</span>
                </div>
              )}
            </div>
            {client.notes && (
              <div className="p-3 bg-warning/10 rounded-lg text-sm text-warning">
                {client.notes}
              </div>
            )}
          </div>

          {/* Pets */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground">Pets</h3>
            <div className="grid gap-3">
              {client.pets.map((pet) => (
                <Link
                  key={pet.id}
                  href={`/dashboard/pets/${pet.id}`}
                  className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    {pet.type === "dog" ? (
                      <Dog className="w-5 h-5 text-primary" />
                    ) : (
                      <Cat className="w-5 h-5 text-primary" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{pet.name}</p>
                    <p className="text-xs text-muted-foreground">{pet.breed} - Porte {pet.size}</p>
                  </div>
                  {pet.notes && (
                    <Badge variant="secondary" className="text-xs">
                      Obs.
                    </Badge>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </div>
        
        {/* Actions */}
        <div className="p-4 border-t border-border shrink-0">
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm">
              <Edit className="w-4 h-4 mr-2" />
              Editar cliente
            </Button>
            <Button variant="outline" size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Adicionar pet
            </Button>
            <Button variant="outline" size="sm" onClick={onCopyLink}>
              <Copy className="w-4 h-4 mr-2" />
              Copiar link
            </Button>
            <Button size="sm" className="bg-[#25D366] hover:bg-[#25D366]/90" onClick={onSendWhatsApp}>
              <MessageCircle className="w-4 h-4 mr-2" />
              Enviar acompanhamento
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}
