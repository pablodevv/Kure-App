import { useEffect, useState } from "react"
import { Button } from '../components/Button';
import { CheckCircle, Brain, TimerReset, Users, Star } from "lucide-react"
import { useNavigate } from "react-router-dom"

export default function UpsellMenteBlindada() {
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
    window.location.href = "https://app.pushinpay.com.br/service/pay/A01B537F-F54B-43CB-96C8-020D41334B57" 
  }

  const handleDecline = () => {
    navigate("/downsell2")
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-100 dark:from-black dark:to-gray-900 flex items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full bg-white dark:bg-gray-900 shadow-2xl rounded-3xl p-8 md:p-12 text-center space-y-6 border border-gray-200 dark:border-gray-800">

        <div className="flex justify-center items-center gap-2 text-indigo-600 text-sm font-semibold uppercase tracking-wide">
          <Brain className="w-5 h-5 animate-pulse" />
          Oferta exclusiva para mente e resultados
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
          Blindagem Mental para Manter seu Corpo em Forma <span className="text-indigo-500">e Resultados Duradouros!</span>
        </h1>

        <p className="text-gray-600 dark:text-gray-300 text-lg">
          Adicione o <strong>Pacote Mente Blindada</strong> com sessões poderosas que eliminam ansiedade, procrastinação e fortalecem autoestima. Apenas hoje por um preço especial!
        </p>

        <div className="text-center bg-indigo-100 dark:bg-indigo-800 text-indigo-800 dark:text-indigo-100 font-semibold px-4 py-3 rounded-xl text-sm flex items-center justify-center gap-2">
          <TimerReset className="w-5 h-5" />
          Oferta expira em: <span className="ml-1 font-bold">{formatTime(timeLeft)}</span>
        </div>

        <div className="text-sm text-indigo-600 font-semibold">
          Apenas 25 pacotes restantes hoje!
        </div>

        <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-4 md:p-6 space-y-4 text-left text-gray-700 dark:text-gray-300">
          <div className="flex items-start gap-3">
            <CheckCircle className="text-green-500 w-6 h-6 mt-1" />
            <div>
              <p className="font-semibold">Sessão Anti-Ansiedade</p>
              <p className="text-sm">Durma tranquilo e acorde energizado, sem episódios de ansiedade.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle className="text-green-500 w-6 h-6 mt-1" />
            <div>
              <p className="font-semibold">Sessão de Autoestima</p>
              <p className="text-sm">Fortaleça autoconfiança e amor-próprio, para manter hábitos saudáveis com prazer.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle className="text-green-500 w-6 h-6 mt-1" />
            <div>
              <p className="font-semibold">Sessão de Foco e Produtividade</p>
              <p className="text-sm">Mantenha sua mente centrada e resultados consistentes durante o dia.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle className="text-green-500 w-6 h-6 mt-1" />
            <div>
              <p className="font-semibold">Sessão Anti-Procrastinação</p>
              <p className="text-sm">Supere bloqueios mentais e aja para acelerar seus resultados corporais.</p>
            </div>
          </div>
          <div className="pt-2">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Valor individual: <span className="line-through">R$ 288,60</span> — Pacote completo hoje por <span className="font-bold text-indigo-600 dark:text-indigo-300">R$ 109,90</span>
            </p>
          </div>
        </div>

        <div className="mt-4 bg-indigo-50 dark:bg-indigo-900 border border-indigo-300 dark:border-indigo-700 rounded-xl p-4 text-left text-sm text-indigo-700 dark:text-indigo-100">
          <p className="font-semibold">Benefícios extras do pacote:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Acesso imediato às 4 sessões exclusivas</li>
            <li>Resultados mais rápidos e consistentes</li>
            <li>Mente blindada para não sabotar seu corpo</li>
          </ul>
        </div>

        <Button
          onClick={handleAccept}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm md:text-lg font-semibold py-4 rounded-xl shadow-xl transition-all animate-pulse"
        >
          SIM! Quero blindar minha mente e acelerar meus resultados 🧠
        </Button>

        <button
          onClick={handleDecline}
          className="text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 underline mt-2"
        >
          Não, manter meu progresso sem apoio mental
        </button>

        <div className="mt-6 border border-green-500 rounded-xl p-4 bg-green-50 dark:bg-green-900 text-green-800 dark:text-green-100 text-sm flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-green-500" />
          Garantia incondicional de 7 dias: se não sentir resultado, devolvemos 100% do seu dinheiro.
        </div>

        <div className="mt-8 text-left">
          <h3 className="text-md font-semibold text-gray-800 dark:text-gray-200 mb-2">O que nossos usuários dizem:</h3>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow text-sm text-gray-700 dark:text-gray-300 space-y-2">
            <p><em>“Depois que comecei, minha ansiedade diminuiu e consigo manter minha rotina de exercícios.”</em> <span className="font-semibold">— Ana P., 32</span></p>
            <p><em>“A autoestima melhorou muito, e minha mente não sabota mais meu corpo.”</em> <span className="font-semibold">— Ricardo S., 29</span></p>
            <p><em>“As sessões de foco e produtividade mudaram minha forma de agir. Super recomendo!”</em> <span className="font-semibold">— Camila T., 36</span></p>
          </div>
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
