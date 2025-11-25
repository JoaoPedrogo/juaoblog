"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { MessageCircle, Send, CheckCircle, AlertCircle } from "lucide-react"

const WEBHOOK_URL =
  "https://discord.com/api/webhooks/1442950869460062310/516NQ3F15UNJRlm7Kd_X9Al6SvdEMPcF6apvfdHz75nqMxRqLN-RlW_DRebiUBD5Amcf"
const COOLDOWN_MINUTES = 5

export function QuestionForm() {
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [classRoom, setClassRoom] = useState("")
  const [question, setQuestion] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  const checkCooldown = (studentKey: string): boolean => {
    const lastSubmitTime = localStorage.getItem(`question_${studentKey}`)
    if (!lastSubmitTime) return true

    const timeSinceLastSubmit = Date.now() - Number.parseInt(lastSubmitTime)
    const cooldownMs = COOLDOWN_MINUTES * 60 * 1000

    return timeSinceLastSubmit >= cooldownMs
  }

  const getRemainingTime = (studentKey: string): number => {
    const lastSubmitTime = localStorage.getItem(`question_${studentKey}`)
    if (!lastSubmitTime) return 0

    const cooldownMs = COOLDOWN_MINUTES * 60 * 1000
    const timeSinceLastSubmit = Date.now() - Number.parseInt(lastSubmitTime)
    const remainingMs = cooldownMs - timeSinceLastSubmit

    return Math.ceil(remainingMs / 60000)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!firstName.trim() || !lastName.trim() || !classRoom.trim() || !question.trim()) {
      setMessage({ type: "error", text: "Por favor, preencha todos os campos" })
      return
    }

    const studentKey = `${firstName.toLowerCase()}_${lastName.toLowerCase()}_${classRoom.toLowerCase()}`

    if (!checkCooldown(studentKey)) {
      const remainingMinutes = getRemainingTime(studentKey)
      setMessage({
        type: "error",
        text: `Você precisa aguardar ${remainingMinutes} minuto(s) para enviar outra dúvida`,
      })
      return
    }

    setIsSubmitting(true)
    setMessage(null)

    try {
      const response = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          embeds: [
            {
              title: "📚 Nova Dúvida Recebida",
              color: 3447003,
              fields: [
                {
                  name: "👤 Aluno",
                  value: `${firstName} ${lastName}`,
                  inline: true,
                },
                {
                  name: "🏫 Turma",
                  value: classRoom,
                  inline: true,
                },
                {
                  name: "❓ Dúvida",
                  value: question,
                },
              ],
              timestamp: new Date().toISOString(),
              footer: {
                text: "Portal Educacional",
              },
            },
          ],
        }),
      })

      if (response.ok) {
        localStorage.setItem(`question_${studentKey}`, Date.now().toString())
        setMessage({ type: "success", text: "Dúvida enviada com sucesso! O professor responderá em breve." })
        setFirstName("")
        setLastName("")
        setClassRoom("")
        setQuestion("")
      } else {
        throw new Error("Falha ao enviar")
      }
    } catch (error) {
      setMessage({ type: "error", text: "Erro ao enviar dúvida. Tente novamente mais tarde." })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="glass-card p-8 rounded-2xl">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 rounded-xl bg-primary/20 text-primary">
          <MessageCircle className="h-6 w-6" />
        </div>
        <h2 className="text-2xl font-bold">Formulário de Dúvidas</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="firstName">Nome *</Label>
            <Input
              id="firstName"
              placeholder="Digite seu nome"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
              className="bg-background/50"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="lastName">Sobrenome *</Label>
            <Input
              id="lastName"
              placeholder="Digite seu sobrenome"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
              className="bg-background/50"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="classRoom">Turma *</Label>
          <Input
            id="classRoom"
            placeholder="Ex: 3º Ano A, Turma Avançada, etc."
            value={classRoom}
            onChange={(e) => setClassRoom(e.target.value)}
            required
            className="bg-background/50"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="question">Sua Dúvida *</Label>
          <Textarea
            id="question"
            placeholder="Descreva sua dúvida com o máximo de detalhes possível..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            required
            rows={6}
            className="bg-background/50 resize-none"
          />
        </div>

        {message && (
          <Alert variant={message.type === "error" ? "destructive" : "default"}>
            {message.type === "success" ? <CheckCircle className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
            <AlertDescription>{message.text}</AlertDescription>
          </Alert>
        )}

        <Button type="submit" disabled={isSubmitting} className="w-full" size="lg">
          {isSubmitting ? (
            "Enviando..."
          ) : (
            <>
              <Send className="mr-2 h-4 w-4" />
              Enviar Dúvida
            </>
          )}
        </Button>

        <p className="text-sm text-muted-foreground text-center">
          Para evitar spam, você pode enviar apenas uma dúvida a cada {COOLDOWN_MINUTES} minutos
        </p>
      </form>
    </div>
  )
}
