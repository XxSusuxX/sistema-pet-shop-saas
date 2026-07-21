"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Eye, EyeOff, Mail, Lock, Dog, Globe, Link, Loader2, MapPin, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { supabase } from "@/lib/supabaseClient"
import { cn } from "@/lib/utils"

const REDIRECT_PATH = "/onboarding/associate-pet-shop" // Redireciona para a associação de pet shop após o cadastro

export default function CadastroPage() {
  const router = useRouter()
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [statusMessage, setStatusMessage] = useState("")

  useEffect(() => {
    const verifySession = async () => {
      const { data } = await supabase.auth.getSession()
      if (data.session) {
        router.push(REDIRECT_PATH)
      }
    }

    verifySession()
  }, [router])

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsLoading(true)
    setErrorMessage("")
    setStatusMessage("Registrando pet...")

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          phone,
          address,
          role: "client", // Default role for new signups
        },
        emailRedirectTo: `${window.location.origin}/login`, // Redireciona para o login após confirmação de e-mail
      },
    })

    if (error) {
      setErrorMessage(error.message)
      setIsLoading(false)
      setStatusMessage("")
      return
    }

    const user = data.user ?? data.session?.user
    if (!user) {
      setStatusMessage("Conta criada com sucesso. Verifique seu e-mail para concluir o cadastro.")
      setIsLoading(false)
      return
    }

    // If session exists, profile should be created/updated directly
    if (data.session) {
      const { error: profileError } = await supabase.from("profiles").upsert({
        id: user.id,
        full_name: fullName,
        phone,
        address,
        role: "client",
      })

      if (profileError) {
        console.error("Profile upsert error:", profileError)
        setErrorMessage(profileError.message || "Não foi possível salvar o perfil.")
        setIsLoading(false)
        setStatusMessage("")
        return
      }
    } else {
      // If no session (email confirmation required), use API route to create profile
      try {
        const res = await fetch("/api/create-profile", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: user.id,
            full_name: fullName,
            phone: phone,
            address: address,
            role: "client",
          }),
        })

        const json = await res.json()
        if (!res.ok) {
          console.error("create-profile response error:", json)
          setErrorMessage(json.error || "Não foi possível salvar o perfil.")
          setIsLoading(false)
          setStatusMessage("")
          return
        }
      } catch (err: any) {
        console.error("create-profile fetch error:", err)
        setErrorMessage(err?.message || "Não foi possível salvar o perfil.")
        setIsLoading(false)
        setStatusMessage("")
        return
      }
    }

    if (!data.session) {
      setStatusMessage("Conta criada com sucesso. Verifique seu e-mail para concluir o cadastro.")
      setIsLoading(false)
      return
    }

    setStatusMessage("Conta criada com sucesso! Redirecionando...");
    router.push(REDIRECT_PATH)
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-background relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl animate-blob-1" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl animate-blob-2" />
      </div>

      <div className="flex items-center gap-3 mb-8 animate-fade-in">
        <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
          <Dog className="w-7 h-7 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Criar conta</h1>
          <p className="text-xs text-muted-foreground">
            Cadastre-se para gerenciar seu pet shop ou seus pets
          </p>
        </div>
      </div>

      <Card className="w-full max-w-md glass-card rounded-2xl p-8 animate-slide-up">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="fullName" className="text-sm font-medium">
              Nome completo
            </Label>
            <Input
              id="fullName"
              type="text"
              placeholder="Seu nome completo"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="h-11 bg-secondary/50 border-border focus:bg-background transition-colors"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-medium">
              E-mail
            </Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 h-11 bg-secondary/50 border-border focus:bg-background transition-colors"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="text-sm font-medium">
              Telefone
            </Label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="phone"
                type="tel"
                placeholder="(XX) XXXXX-XXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="pl-10 h-11 bg-secondary/50 border-border focus:bg-background transition-colors"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="address" className="text-sm font-medium">
              Endereço
            </Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="address"
                type="text"
                placeholder="Rua, número, bairro e cidade"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="pl-10 h-11 bg-secondary/50 border-border focus:bg-background transition-colors"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-sm font-medium">
              Senha
            </Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="********"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 pr-10 h-11 bg-secondary/50 border-border focus:bg-background transition-colors"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Checkbox
              id="terms"
              className="border-2 border-muted-foreground/40 data-[state=checked]:border-primary data-[state=checked]:bg-primary"
            />
            <Label htmlFor="terms" className="text-sm text-muted-foreground cursor-pointer">
              Eu concordo com os{" "}
              <Link href="/termos" className="text-primary hover:text-primary/80 font-medium transition-colors">
                Termos de Serviço
              </Link>
            </Label>
          </div>

          {errorMessage ? <p className="text-sm text-destructive mt-4">{errorMessage}</p> : null}
          {statusMessage ? <p className="text-sm text-primary mt-4">{statusMessage}</p> : null}

          <Button
            type="submit"
            className="w-full h-11 font-medium transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                Criando conta...
              </div>
            ) : (
              "Criar conta"
            )}
          </Button>
        </form>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center text-xs">
            <span className="px-3 bg-card text-muted-foreground">ou continue com</span>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          className="w-full h-11 font-medium transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          // onClick={handleGoogleLogin} // Implementar Google Login se necessário
          disabled={isLoading}
        >
          <Globe className="w-5 h-5 mr-2" />
          Google
        </Button>

        <p className="text-center text-sm text-muted-foreground mt-6">
          Já tem uma conta?{" "}
          <Link href="/login" className="text-primary hover:text-primary/80 font-medium transition-colors">
            Entrar
          </Link>
        </p>
      </Card>

      <p className="text-xs text-muted-foreground mt-8 animate-fade-in">
        2026 PetFlow. Todos os direitos reservados.
      </p>
    </div>
  )
}