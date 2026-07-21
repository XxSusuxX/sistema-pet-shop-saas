"use client"

import { useEffect, useState } from "react"
import Link from "next/link";
import { useParams } from "next/navigation"
import { supabase } from "@/lib/supabaseClient"
import {
  ArrowLeft,
  Dog,
  Cat,
  User,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Edit,
  AlertCircle,
  CheckCircle2,
  Droplets,
  Scissors,
  Loader2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"

const statusOptions = [
  { value: "aguardando", label: "Aguardando" },
  { value: "coletado", label: "Coletado" },
  { value: "em_banho", label: "Em Banho" },
  { value: "em_tosa", label: "Em Tosa" },
  { value: "finalizado", label: "Finalizado" },
  { value: "entregue", label: "Entregue" },
]

export default function PetDetailPage() {
  const params = useParams()
  const [pet, setPet] = useState<any | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [currentStatus, setCurrentStatus] = useState<string | undefined>(undefined)
  const [errorMessage, setErrorMessage] = useState("")
  const [statusMessage, setStatusMessage] = useState("")

  useEffect(() => {
    async function loadPetData() {
      setLoading(true)
      setErrorMessage("")
      try {
        const id = params?.id
        if (!id) {
          setErrorMessage("ID do pet não fornecido.")
          setLoading(false)
          return
        }

        const { data: petData, error: petError } = await supabase
          .from("pets")
          .select(`*, profiles (id, full_name, phone, address)`)
          .eq("id", id)
          .single()

        if (petError) throw petError

        const { data: historyData, error: historyError } = await supabase
          .from("service_history")
          .select(`*, profiles (full_name)`)
          .eq("pet_id", id)
          .order("service_date", { ascending: false })

        if (historyError) throw historyError

        setPet({
          ...petData,
          client: petData.profiles,
          history: historyData || [],
        })
        setCurrentStatus(petData.current_status)
      } catch (error: any) {
        console.error("Error loading pet data:", error)
        setErrorMessage("Erro ao carregar dados do pet. Verifique suas permissões (RLS).")
        setPet(null)
      } finally {
        setLoading(false)
      }
    }

    loadPetData()
  }, [params?.id])

  const handleStatusChange = async (newStatus: string) => {
    if (!pet?.id) return

    const { error } = await supabase
      .from("pets")
      .update({ current_status: newStatus })
      .eq("id", pet.id)

    if (error) {
      setErrorMessage("Falha ao atualizar o status.")
    } else {
      setCurrentStatus(newStatus)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-full">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!pet) {
    return (
      <div className="text-center">
        <h2 className="text-xl font-semibold">Pet não encontrado</h2>
        <p className="text-muted-foreground">{errorMessage}</p>
        <Button asChild className="mt-4">
          <Link href="/dashboard/pets">Voltar para a lista de pets</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/dashboard/pets">
            <ArrowLeft className="w-5 h-5" />
          </Link>
        </Button>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              {pet.species === "dog" ? (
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
        <Button variant="outline" size="sm">
          <Edit className="w-4 h-4 mr-2" />
          Editar Pet
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader><CardTitle className="text-base font-semibold">Informações do Pet</CardTitle></CardHeader>
            <CardContent>
              {/* Pet info content here */}
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle className="text-base font-semibold">Histórico de Atendimentos</CardTitle></CardHeader>
            <CardContent>
              {pet.history.length > 0 ? (
                <div className="space-y-3">
                  {pet.history.map((item: any) => (
                    <div key={item.id} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Droplets className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{item.service_type}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(item.service_date).toLocaleDateString("pt-BR")} - {item.profiles?.full_name || 'N/A'}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">Nenhum histórico de atendimento encontrado.</p>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader><CardTitle className="text-base font-semibold">Status Atual</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <Select value={currentStatus} onValueChange={handleStatusChange}>
                <SelectTrigger className="h-12">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {statusOptions.map(option => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle className="text-base font-semibold">Informações do Tutor</CardTitle></CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <User className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{pet.client.full_name}</p>
                  <p className="text-xs text-muted-foreground">Tutor</p>
                </div>
              </div>
              <div className="space-y-2 mt-4 pt-4 border-t">
                <div className="flex items-center gap-2 text-sm"><Phone className="w-4 h-4 text-muted-foreground" /><span>{pet.client.phone}</span></div>
                <div className="flex items-center gap-2 text-sm"><MapPin className="w-4 h-4 text-muted-foreground" /><span>{pet.client.address}</span></div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}