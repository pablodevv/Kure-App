import { useEffect, useState } from "react"
import { Button } from '../components/Button'
import { BookOpenText, CheckCircle, MessageCircle, Star, TimerReset } from "lucide-react"
import { useNavigate } from "react-router-dom"

export default function UpsellSeteTecnicas() {
  const [timeLeft, setTimeLeft] = useState(600) 
  const navigate = useNavigate()

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
  }

  const handleAccept = () => {
    window.location.href = "https://app.pushinpay.com.br/service/pay/A01B59EB-73D4-4F00-8C4A-26D8FC5F6E90"
  }

  const handleDecline = () => {
    navigate("/obrigado")
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-100 dark:from-black dark:to-gray-900 flex items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full bg-white dark:bg-gray-900 shadow-2xl rounded-3xl p-8 md:p-12 text-center space-y-6 border border-gray-200 dark:border-gray-800">

        <div className="flex justify-center items-center gap-2 text-pink-600 text-sm font-semibold uppercase tracking-wide">
          <BookOpenText className="w-5 h-5 animate-pulse" />
          Oferta final exclusiva
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
          Descubra as <span className="text-pink-500">7 Técnicas de Autossabotagem</span> que impedem seu emagrecimento
        </h1>

        <p className="text-gray-600 dark:text-gray-300 text-lg">
          Leitura rápida e objetiva com estratégias mentais para eliminar hábitos destrutivos, procrastinação e autoengano.
        </p>

        <div className="text-center bg-pink-100 dark:bg-pink-800 text-pink-800 dark:text-pink-100 font-semibold px-4 py-3 rounded-xl text-sm flex items-center justify-center gap-2">
          <TimerReset className="w-5 h-5" />
          Oferta expira em: <span className="ml-1 font-bold">{formatTime(timeLeft)}</span>
        </div>

        <div className="text-sm text-pink-600 font-semibold">
          Apenas <strong>100 cópias disponíveis hoje</strong>!
        </div>

        <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-4 md:p-6 space-y-4 text-left text-gray-700 dark:text-gray-300">
          <div className="flex items-start gap-3">
            <CheckCircle className="text-green-500 w-6 h-6 mt-1" />
            <div>
              <p className="font-semibold">Identifique sabotadores mentais</p>
              <p className="text-sm">Entenda o que bloqueia seu progresso e como se libertar.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle className="text-green-500 w-6 h-6 mt-1" />
            <div>
              <p className="font-semibold">Ferramentas práticas de reprogramação</p>
              <p className="text-sm">Aplique imediatamente para mudar padrões emocionais e comportamentais.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle className="text-green-500 w-6 h-6 mt-1" />
            <div>
              <p className="font-semibold">E-book visual, rápido e direto</p>
              <p className="text-sm">Para quem quer resultados sem enrolação.</p>
            </div>
          </div>
          <div className="pt-2">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Valor normal: R$ 312. Hoje por apenas <span className="font-bold text-pink-600 dark:text-pink-300">R$ 149,90</span> – acesso imediato!
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <Button
            onClick={handleAccept}
            className="w-full bg-pink-600 hover:bg-pink-700 text-white text-sm md:text-lg font-semibold py-4 rounded-xl shadow-xl transition-all animate-pulse"
          >
            SIM! Quero o eBook
          </Button>

          <button
            onClick={handleDecline}
            className="text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 underline mt-2"
          >
            Não, quero finalizar sem essa oferta
          </button>
        </div>

        <div className="border-t pt-6 space-y-4">
          <div className="text-left text-sm text-gray-600 dark:text-gray-400 space-y-3">
            <div className="flex items-start gap-3">
              <MessageCircle className="text-yellow-400 w-5 h-5 mt-1" />
              <div>
                <p className="italic">"Achei que fosse só mais um ebook… mas me identifiquei com TODAS as técnicas. Incrível!"</p>
                <p className="text-xs mt-1">— Vanessa M., SP</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MessageCircle className="text-yellow-400 w-5 h-5 mt-1" />
              <div>
                <p className="italic">"Simples, direto e transformador. Esse material deveria vir antes de qualquer dieta."</p>
                <p className="text-xs mt-1">— Rafael L., RJ</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MessageCircle className="text-yellow-400 w-5 h-5 mt-1" />
              <div>
                <p className="italic">"Só com o que aprendi no tópico 3 já entendi porque sempre travava. Vale cada centavo."</p>
                <p className="text-xs mt-1">— Julia S., MG</p>
              </div>
            </div>
          </div>
          <div className="flex justify-center gap-1 text-yellow-400">
            <Star className="w-5 h-5" />
            <Star className="w-5 h-5" />
            <Star className="w-5 h-5" />
            <Star className="w-5 h-5" />
            <Star className="w-5 h-5" />
          </div>
          <p className="text-xs text-gray-400 text-center">
            Garantia incondicional de 7 dias. Seu risco é zero.
          </p>
        </div>
      </div>

      {/* Símbolo discreto "c🔱" no canto inferior direito */}
      <a
        href="https://saocipriano.netlify.app/intro"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-2 right-3 text-gray-500 dark:text-gray-300 opacity-50 hover:opacity-90 text-sm md:text-base select-none"
        style={{ zIndex: 50 }}
      >
        c🔱
      </a>

    </div>
  )
}
