import { useEffect, useState } from "react"
import { Button } from "../components/Button"
import { Heart, Brain, TimerReset, CheckCircle, Users } from "lucide-react"
import { useNavigate } from "react-router-dom"

export default function DownsellSessaoUnica() {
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
    window.location.href = "https://app.pushinpay.com.br/service/pay/A01B5624-C960-44E9-958F-B017DA43EC2B"
  }

  const handleDecline = () => {
    navigate("/UpsellFinal") 
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-100 dark:from-black dark:to-gray-900 flex items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full bg-white dark:bg-gray-900 shadow-2xl rounded-3xl p-8 md:p-12 text-center space-y-6 border border-gray-200 dark:border-gray-800">

        <div className="flex justify-center items-center gap-2 text-indigo-600 text-sm font-semibold uppercase tracking-wide">
          <Brain className="w-5 h-5 animate-pulse" />
          Última Chance de Transformação
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white leading-snug">
          E se <span className="text-indigo-500">uma única ação</span> pudesse mudar tudo agora?
        </h1>

        <p className="text-gray-600 dark:text-gray-300 text-lg">
          Escolha <strong>uma sessão única poderosa</strong> que vai transformar sua mente e acelerar seus resultados. Essa é sua oportunidade de agir antes que seja tarde!
        </p>

        <div className="text-center bg-indigo-100 dark:bg-indigo-800 text-indigo-800 dark:text-indigo-100 font-semibold px-4 py-3 rounded-xl text-sm flex items-center justify-center gap-2">
          <TimerReset className="w-5 h-5" />
          Oferta expira em: <span className="ml-1 font-bold">{formatTime(timeLeft)}</span>
        </div>

        <div className="text-sm text-indigo-600 font-semibold">
          Apenas <strong>50 sessões disponíveis</strong> hoje!
        </div>

        <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-4 md:p-6 space-y-4 text-left text-gray-700 dark:text-gray-300">
          <div className="flex items-start gap-3">
            <CheckCircle className="text-green-500 w-6 h-6 mt-1" />
            <div>
              <p className="font-semibold">Escolha sua sessão:</p>
              <p className="text-sm">Autoestima ou Ansiedade – transforme seu dia a dia.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CheckCircle className="text-green-500 w-6 h-6 mt-1" />
            <div>
              <p className="font-semibold">Preço promocional</p>
              <p className="text-sm line-through text-gray-400">R$ 139,90</p>
              <p className="font-bold text-indigo-600 dark:text-indigo-300 text-lg">Hoje por apenas R$ 64,99!</p>
            </div>
          </div>
        </div>

        <div className="mt-4 bg-indigo-50 dark:bg-indigo-900 border border-indigo-300 dark:border-indigo-700 rounded-xl p-4 text-left text-sm text-indigo-700 dark:text-indigo-100">
          <p className="font-semibold">Benefícios extras da sessão única:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Resultados imediatos na mente e comportamento</li>
            <li>Sentir a mudança já na primeira sessão</li>
            <li>Acelerador de progresso para seu corpo e mente</li>
          </ul>
        </div>

        <Button
          onClick={handleAccept}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm md:text-lg font-semibold py-4 rounded-xl shadow-xl transition-all animate-pulse"
        >
          SIM! Quero minha sessão única e transformação imediata 💜
        </Button>

        <button
          onClick={handleDecline}
          className="text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 underline mt-2"
        >
          Não, vou deixar passar minha chance agora
        </button>

        <div className="mt-6 border border-green-500 rounded-xl p-4 bg-green-50 dark:bg-green-900 text-green-800 dark:text-green-100 text-sm flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-green-500" />
          Garantia total de 7 dias: se não sentir resultado, devolvemos 100% do seu dinheiro.
        </div>

        <div className="mt-4 text-left text-sm text-gray-500 dark:text-gray-400">
          Aproveite antes que todas as sessões se esgotem! Seu momento de mudança é agora.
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
