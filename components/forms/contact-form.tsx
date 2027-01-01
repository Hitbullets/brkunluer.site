"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import { contactSchema } from "@/lib/validations"

import rows from '@/lib/projeler.json'
import { SiteConfig } from "@/lib/site"

const draft = process.env.NEXT_PUBLIC_HOSTINGER_STATIC === "1"

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [message, setMessage] = useState("")
  const formRef = useRef<HTMLFormElement>(null)
  useEffect(()=>{
    const slug=new URLSearchParams(location.search).get("proje")
    const row=rows.find(r=>r[0]===slug)
    const input=formRef.current?.querySelector<HTMLInputElement>("#subject")
    if(row&&input&&!input.value)input.value=row[1]+" — "+row[5]
  },[])

  async function handleSubmit(formData: FormData) {
    setStatus("loading")
    setMessage("")

    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
      honeypot: (formData.get("honeypot") as string) || undefined,
    }

    const validation = contactSchema.safeParse(data)
    if (!validation.success) {
      setStatus("error")
      setMessage(validation.error.issues[0]?.message || "Form bilgilerini kontrol edin.")
      return
    }

    if (draft) {
      const { name, email, subject, message: body } = validation.data
      setStatus("idle")
      setMessage("Göndermek için e-posta uygulamanızda onaylayın. Açılmazsa mesajınızı " + SiteConfig.author.email + " adresine gönderebilirsiniz.")
      window.location.href = "mailto:" + SiteConfig.author.email + "?subject=" + encodeURIComponent(subject.replace(/[\r\n]/g, " ")) + "&body=" + encodeURIComponent(body + "\n\n" + name + " <" + email + ">")
      return
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validation.data),
      })

      if (res.ok && (await res.json()).success === true) {
        setStatus("success")
        setMessage("Mesajınız gönderildi. En kısa sürede size dönüş yapacağım.")
        formRef.current?.reset()
      } else {
        setStatus("error")
        setMessage("Bir hata oluştu. Lütfen tekrar deneyin.")
      }
    } catch {
      setStatus("error")
      setMessage("Bir hata oluştu. Lütfen tekrar deneyin.")
    }
  }

  return (
    <>
      <h2 className="text-heading-lg font-semibold tracking-tight mb-2">Proje talebi</h2>
      <p className="text-body text-muted-foreground mb-8">{draft ? "Form bir e-posta taslağı açar. Son kontrol ve gönderim size ait." : "Projenizin kapsamını birkaç cümleyle anlatın."}</p>

      <form ref={formRef} onSubmit={event => { event.preventDefault(); void handleSubmit(new FormData(event.currentTarget)) }} className="space-y-6">
        <input type="text" name="honeypot" className="hidden" tabIndex={-1} autoComplete="off" readOnly />

        <div>
          <Label htmlFor="name">Adınız</Label>
          <Input id="name" name="name" autoComplete="name" required placeholder="Adınız ve soyadınız" />
        </div>

        <div>
          <Label htmlFor="email">E-posta</Label>
          <Input id="email" name="email" type="email" autoComplete="email" required placeholder="ornek@eposta.com" />
        </div>

        <div>
          <Label htmlFor="subject">Konu</Label>
          <Input id="subject" name="subject" required placeholder="Mesajınızın konusu" />
        </div>

        <div>
          <Label htmlFor="message">Mesaj</Label>
          <Textarea id="message" name="message" required placeholder="Mesajınızı buraya yazın." />
        </div>

        {message && (
          <p aria-live="polite" className={cn("text-sm", status === "idle" ? "text-muted-foreground" : status === "success" ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400")}>{message}</p>
        )}

        <Button type="submit" variant="primary" size="lg" loading={status === "loading"}>{status === "loading" ? "Gönderiliyor..." : draft ? "E-posta taslağını aç" : "Mesajı Gönder"}</Button>
      </form>
    </>
  )
}
