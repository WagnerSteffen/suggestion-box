"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send, Loader2 } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";

export default function SuggestionForm() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!message.trim()) {
      toast.error("Por favor, escreva uma mensagem antes de enviar.");
      return;
    }

    if (message.trim().length < 10) {
      toast.error("A mensagem deve ter pelo menos 10 caracteres.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/suggestions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: message.trim() }),
      });

      const data = await response.json();

      if (data.success) {
        toast.success("Sugestão enviada com sucesso! Obrigado pelo feedback.", {
          duration: 4000,
        });
        setMessage("");
      } else {
        toast.error(data.error || "Erro ao enviar sugestão.", {
          duration: 4000,
        });
      }
    } catch (error) {
      toast.error("Erro ao enviar sugestão. Tente novamente.", {
        duration: 4000,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      handleSubmit();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            Sugestões Anônimas
          </h1>
          <p className="text-slate-300">
            Compartilhe sua opinião de forma anônima
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20">
          <Textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Escreva sua sugestão aqui...&#10;&#10;Dica: Pressione Ctrl+Enter para enviar rapidamente"
            className="min-h-[200px] bg-white/5 border-white/20 text-white placeholder:text-slate-400 resize-none focus:ring-2 focus:ring-purple-500"
            maxLength={1000}
            disabled={loading}
          />

          <div className="flex items-center justify-between mt-4 flex-wrap gap-3">
            <span className="text-slate-400 text-sm">
              {message.length}/1000 caracteres
            </span>

            <div className="flex gap-2">
              {/* <Link href="/dashboard"> */}
              {/*   <Button */}
              {/*     variant="outline" */}
              {/*     className="border-white/20 text-black hover:bg-white/10" */}
              {/*   > */}
              {/*     Ver Dashboard */}
              {/*   </Button> */}
              {/* </Link> */}
              <Button
                onClick={handleSubmit}
                disabled={loading || !message.trim()}
                className="bg-purple-600 hover:bg-purple-700 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Enviar Sugestão
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>

        <p className="text-center text-slate-400 text-sm mt-6">
          Suas sugestões são completamente anônimas e seguras 🔒
        </p>
      </div>
    </div>
  );
}
