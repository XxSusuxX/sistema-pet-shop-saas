"use client"

import { useEffect, useState } from "react"
import { supabase } from "./supabaseClient"

export interface Pet {
  id: string
  name: string
  breed?: string
  type?: "dog" | "cat"
  tutor?: string
  tutorId?: string
  birthDate?: string
  weight?: string
  notes?: string
  lastVisit?: string
  totalVisits?: number
  currentService?: string
  currentStatus?: string
}

export function usePets() {
  const [pets, setPets] = useState<Pet[]>([])
  const [loading, setLoading] = useState<boolean>(true)

  useEffect(() => {
    fetchPets()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function fetchPets() {
    setLoading(true)
    try {
      const { data, error } = await supabase.from("pets").select("*")
      if (error) {
        console.error("Error fetching pets:", error)
      } else if (data) {
        setPets(data as Pet[])
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  async function createPet(payload: Partial<Pet>) {
    const { data, error } = await supabase.from("pets").insert(payload).select().single()
    if (error) throw error
    setPets((prev) => (data ? [data as Pet, ...prev] : prev))
    return data as Pet
  }

  async function updatePet(id: string, payload: Partial<Pet>) {
    const { data, error } = await supabase.from("pets").update(payload).eq("id", id).select().single()
    if (error) throw error
    setPets((prev) => prev.map((p) => (p.id === id ? (data as Pet) : p)))
    return data as Pet
  }

  async function deletePet(id: string) {
    const { error } = await supabase.from("pets").delete().eq("id", id)
    if (error) throw error
    setPets((prev) => prev.filter((p) => p.id !== id))
  }

  return { pets, loading, fetchPets, createPet, updatePet, deletePet }
}
