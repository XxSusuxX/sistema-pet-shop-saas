"use client"

import { useState } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import {
  ArrowLeft,
  Dog,
  Cat,
  Phone,
  Mail,
  MessageCircle,
  MapPin,
  Calendar,
  Edit,
  Copy,
  ExternalLink,
  Clock,
  Droplets,
  Scissors,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

// Mock data for a specific pet
const mockPetDetail = {
  id: "p1",
  name: "Thor",
  breed: "Golden Retriever",
  type: "dog" as const,
  size: "grande",
  birthDate: "2020-05-15",
  weight: "32kg",
  notes: "Alergia na orelha - usar produto hipoalergenico. Prefere agua morna.",
  currentStatus: "em_banho",
  client: {
    id: "1",
    name: "Carlos Silva",
    phone: "(11) 99999-1234",
    whatsapp: "5511999991234",
    email: "carlos@email.com",
    address: "Rua das Flores, 123 - Jardim America, Sao Paulo - SP",
  },
  history: [
    { id: "h1", date: "2024-01-15", service: "Banho + Tosa", employee: "Maria Santos", notes: "" },
    { id: "h2", date: "2024-01-01", service: "Banho", employee: "Ana Costa", notes: "Aplicado hidratante" },
    { id: "h3", date: "2023-12-15", service: "Banho + Tosa", employee: "Maria Santos", notes: "" },
    { id: "h4", date: "2023-12-01", service: "Spa completo", employee: "Joao Pedro", notes: "VIP" },
    { id: "h5", date: "2023-11-15", service: "Banho + Tosa", employee: "Maria Santos", notes: "" },
  ],
}

const statusOptions = [
  { value: "aguardando", label: "Aguardando coleta", color: "bg-warning/10 text-warning" },
  { value: "coletado", label: "Coletado", color: "bg-info/10 text-info" },
  { value: "em_banho", label: "Em banho", color: "bg-primary/10 text-primary" },
  { value: "em_tosa", label: "Em tosa", color: "bg-accent text-accent-foreground" },
  { value: "finalizado", label: "Finalizado", color: "bg-success/10 text-success" },
  { value: "entrega", label: "Saiu para entrega", color: "bg-secondary text-secondary-foreground" },
]

export default function PetDetailPage() {
  const params = useParams()
  const [pet] = useState(mockPetDetail)
  const [currentStatus, setCurrentStatus] = useState(pet.currentStatus)

  const handleSendWhatsApp = () => {
    const message = encodeURIComponent(
      `Ola ${pet.client.name.split(" ")[0]}, acompanhe o atendimento do ${pet.name} em tempo real:\nhttps://petflow.com/acompanhar/${pet.client.id}`
    )
    window.open(`https://wa.me/${pet.client.whatsapp}?text=${message}`, "_blank")
  }

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`https://petflow.com/acompanhar/${pet.client.id}`)
  }

  const getAge = (birthDate: string) => {
    const birth = new Date(birthDate)
    const now = new Date()
    const years = now.getFullYear() - birth.getFullYear()
    const months = now.getMonth() - birth.getMonth()
    if (years > 0) {
      return `${years} ano${years > 1 ? "s" : ""}`
    }
    return `${months} mes${months > 1 ? "es" : ""}`
  }

  const currentStatusConfig = statusOptions.find(s => s.value === currentStatus)

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/dashboard/pets">
            <ArrowLeft className="w-5 h-5" />
          </Link>
        </Button>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              {pet.type === "dog" ? (
                <Dog className="w-6 h-6 text-primary" />
              ) : (
                <Cat className="w-6 h-6 text-primary" />
              )}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">{pet.name}</h1>
              <p className="text-sm text-muted-foreground">{pet.breed}</p>
            </div>
          </div>
        </div>
        <Badge className={cn("hidden sm:flex", currentStatusConfig?.color)}>
          {currentStatusConfig?.label}
        </Badge>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Pet Info */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base font-semibold">Informacoes do pet</CardTitle>
                <Button variant="ghost" size="sm">
                  <Edit className="w-4 h-4 mr-2" />
                  Editar pet
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground">Raca</p>
                  <p className="text-sm font-medium">{pet.breed}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Porte</p>
                  <p className="text-sm font-medium capitalize">{pet.size}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Idade</p>
                  <p className="text-sm font-medium">{getAge(pet.birthDate)}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Peso</p>
                  <p className="text-sm font-medium">{pet.weight}</p>
                </div>
              </div>

              {pet.notes && (
                <div className="mt-4 p-3 bg-warning/10 rounded-lg flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-warning mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-warning">Observacoes importantes</p>
                    <p className="text-sm text-warning/80">{pet.notes}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Client Info */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base font-semibold">Informacoes do tutor</CardTitle>
                <Button variant="ghost" size="sm">
                  <Edit className="w-4 h-4 mr-2" />
                  Editar cliente
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-sm font-medium text-primary">
                      {pet.client.name.split(" ").map(n => n[0]).join("")}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{pet.client.name}</p>
                    <p className="text-xs text-muted-foreground">Tutor</p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3 pt-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    <span>{pet.client.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <MessageCircle className="w-4 h-4 text-muted-foreground" />
                    <span>+{pet.client.whatsapp}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    <span>{pet.client.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm sm:col-span-2">
                    <MapPin className="w-4 h-4 text-muted-foreground shrink-0" />
                    <span>{pet.client.address}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* History */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold">Historico de atendimentos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {pet.history.map((item, index) => (
                  <div 
                    key={item.id} 
                    className={cn(
                      "flex items-center gap-3 p-3 rounded-lg transition-colors",
                      index === 0 ? "bg-primary/5 border border-primary/20" : "bg-secondary/50 hover:bg-secondary"
                    )}
                  >
                    <div className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center shrink-0",
                      index === 0 ? "bg-primary/10" : "bg-secondary"
                    )}>
                      {item.service.includes("Tosa") ? (
                        <Scissors className={cn("w-5 h-5", index === 0 ? "text-primary" : "text-muted-foreground")} />
                      ) : item.service.includes("Spa") ? (
                        <Droplets className={cn("w-5 h-5", index === 0 ? "text-primary" : "text-muted-foreground")} />
                      ) : (
                        <Droplets className={cn("w-5 h-5", index === 0 ? "text-primary" : "text-muted-foreground")} />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-foreground">{item.service}</p>
                        {index === 0 && (
                          <Badge variant="secondary" className="text-xs">Atual</Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {new Date(item.date).toLocaleDateString("pt-BR")} - {item.employee}
                      </p>
                    </div>
                    {item.notes && (
                      <span className="text-xs text-muted-foreground hidden sm:block">{item.notes}</span>
                    )}
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Status Card */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold">Status atual</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Select value={currentStatus} onValueChange={setCurrentStatus}>
                <SelectTrigger className="h-12">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {statusOptions.map((status) => (
                    <SelectItem key={status.value} value={status.value}>
                      <span className="flex items-center gap-2">
                        <span className={cn("w-2 h-2 rounded-full", status.color.split(" ")[0])} />
                        {status.label}
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Quick status buttons */}
              <div className="grid grid-cols-2 gap-2">
                <Button 
                  variant={currentStatus === "coletado" ? "default" : "outline"} 
                  size="sm"
                  onClick={() => setCurrentStatus("coletado")}
                  className="h-10"
                >
                  <CheckCircle2 className="w-4 h-4 mr-1" />
                  Coletado
                </Button>
                <Button 
                  variant={currentStatus === "em_banho" ? "default" : "outline"} 
                  size="sm"
                  onClick={() => setCurrentStatus("em_banho")}
                  className="h-10"
                >
                  <Droplets className="w-4 h-4 mr-1" />
                  Banho
                </Button>
                <Button 
                  variant={currentStatus === "em_tosa" ? "default" : "outline"} 
                  size="sm"
                  onClick={() => setCurrentStatus("em_tosa")}
                  className="h-10"
                >
                  <Scissors className="w-4 h-4 mr-1" />
                  Tosa
                </Button>
                <Button 
                  variant={currentStatus === "finalizado" ? "default" : "outline"} 
                  size="sm"
                  onClick={() => setCurrentStatus("finalizado")}
                  className="h-10"
                >
                  <CheckCircle2 className="w-4 h-4 mr-1" />
                  Finalizado
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Actions Card */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold">Acoes rapidas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start" size="sm">
                <Edit className="w-4 h-4 mr-2" />
                Editar pet
              </Button>
              <Button variant="outline" className="w-full justify-start" size="sm">
                <Edit className="w-4 h-4 mr-2" />
                Editar cliente
              </Button>
              <Button variant="outline" className="w-full justify-start" size="sm" onClick={handleCopyLink}>
                <Copy className="w-4 h-4 mr-2" />
                Copiar link
              </Button>
              <Button 
                className="w-full justify-start bg-[#25D366] hover:bg-[#25D366]/90" 
                size="sm"
                onClick={handleSendWhatsApp}
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Enviar acompanhamento
              </Button>
            </CardContent>
          </Card>

          {/* Quick Info */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3 text-sm">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">Proximo agendamento:</span>
              </div>
              <p className="text-sm font-medium mt-1">Nenhum agendamento</p>
              <Button variant="link" className="p-0 h-auto mt-2 text-primary" asChild>
                <Link href="/dashboard/agenda">
                  Agendar servico
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
