import { useEffect, useState } from "react"
import { Button } from '../components/Button'
import { CheckCircle, Flame, TimerReset, Users, Gift, Star } from "lucide-react"
import { useNavigate } from "react-router-dom"

export default function UpsellPlano6Meses() {
  const [timeLeft, setTimeLeft] = useState(600)
  const navigate = useNavigate()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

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
    window.location.href = "https://app.pushinpay.com.br/service/pay/A01B4BC6-7EFF-4B46-B6B7-9F7939278473"
  }

  const handleDecline = () => {
    navigate("/downsell1")
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-100 dark:from-black dark:to-gray-900 flex flex-col items-center justify-start px-4 py-6">

      {/* Progress bar */}
      <div className="w-full max-w-2xl mb-4">
        <div className="w-full bg-gray-300 dark:bg-gray-700 rounded-full h-2">
          <div className="bg-red-500 h-2 rounded-full transition-all duration-500" style={{ width: '100%' }}></div>
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 text-center">Passo 2 de 2 – Upgrade Final</p>
      </div>

      {/* Card principal */}
      <div className="max-w-2xl w-full bg-white dark:bg-gray-900 shadow-2xl rounded-3xl p-6 md:p-10 text-center space-y-6 border border-gray-200 dark:border-gray-800">

        <div className="flex justify-center items-center gap-2 text-red-600 text-sm font-semibold uppercase tracking-wide">
          <Flame className="w-5 h-5 animate-pulse" />
          Oferta Final Exclusiva — Só Agora
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
          Alcance seu Corpo dos Sonhos com o <span className="text-red-500">Plano de 6 Meses VIP</span>
        </h1>

        <p className="text-gray-600 dark:text-gray-300 text-lg">
          Você já deu o primeiro passo. Agora é hora de manter o foco, desbloquear novas sessões e entrar no círculo VIP de mulheres que realmente transformaram o corpo e a mente.
        </p>

        <div className="text-center bg-red-100 dark:bg-red-800 text-red-800 dark:text-red-100 font-semibold px-4 py-3 rounded-xl text-sm flex items-center justify-center gap-2">
          <TimerReset className="w-5 h-5" />
          Oferta expira em: <span className="ml-1 font-bold">{formatTime(timeLeft)}</span>
        </div>

        <div className="text-sm text-red-500 font-semibold">
          Apenas 9 acessos VIP restantes hoje
        </div>

        {/* Benefícios */}
        <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-4 md:p-6 space-y-4 text-left text-gray-700 dark:text-gray-300">
          <div className="flex items-start gap-3">
            <CheckCircle className="text-green-500 w-6 h-6 mt-1" />
            <div>
              <p className="font-semibold">6 Meses de Sessões Exclusivas Kure</p>
              <p className="text-sm">Sessões mensais de hipnose e reforço mental para continuar evoluindo.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Gift className="text-yellow-500 w-6 h-6 mt-1" />
            <div>
              <p className="font-semibold">Presente Surpresa Especial 🎁</p>
              <p className="text-sm">Disponível somente nesta página. Um bônus secreto que potencializa seus resultados.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Users className="text-blue-500 w-6 h-6 mt-1" />
            <div>
              <p className="font-semibold">Grupo VIP Kure (R$ 199 incluso)</p>
              <p className="text-sm">Acesso direto à comunidade de alunas, suporte diário e desafios motivacionais.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Star className="text-purple-500 w-6 h-6 mt-1" />
            <div>
              <p className="font-semibold">Sessão de Autoestima e Poder Pessoal (R$ 59 incluso)</p>
              <p className="text-sm">Fortaleça sua confiança e desbloqueie sua melhor versão com hipnose profunda.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle className="text-green-500 w-6 h-6 mt-1" />
            <div>
              <p className="font-semibold">Atualizações Mensais Automáticas (R$ 297 total)</p>
              <p className="text-sm">Todo mês, uma nova sessão liberada automaticamente pra você continuar firme.</p>
            </div>
          </div>
        </div>

        {/* Preço ancorado */}
        <p className="text-xl font-semibold text-gray-900 dark:text-white">
          De <span className="line-through text-gray-400">R$214,90</span> por apenas <span className="text-green-600 font-bold">R$89,90</span>
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-400">💳 Pagamento único — acesso imediato e vitalício</p>

        {/* Comparativo */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="bg-green-50 dark:bg-green-900 p-4 rounded-xl border border-green-200 dark:border-green-700">
            <p className="font-bold text-green-800 dark:text-green-200 mb-1">Com o Plano de 6 Meses:</p>
            <ul className="list-disc list-inside space-y-1 text-green-700 dark:text-green-100">
              <li>Grupo VIP e motivação contínua</li>
              <li>Novas sessões todo mês</li>
              <li>Presente surpresa desbloqueado</li>
            </ul>
          </div>
          <div className="bg-red-50 dark:bg-red-900 p-4 rounded-xl border border-red-200 dark:border-red-700">
            <p className="font-bold text-red-800 dark:text-red-200 mb-1">Sem o Plano:</p>
            <ul className="list-disc list-inside space-y-1 text-red-700 dark:text-red-100">
              <li>Perda de ritmo e foco</li>
              <li>Sem novas sessões nem suporte</li>
              <li>Resultados estagnados</li>
            </ul>
          </div>
        </div>

        {/* Botões */}
        <Button
          onClick={handleAccept}
          className="w-full bg-red-500 hover:bg-red-600 text-white text-sm md:text-lg font-semibold py-4 rounded-xl shadow-xl transition-all animate-pulse"
        >
          SIM! Quero garantir meu acesso VIP e acelerar meus resultados! 🔒
        </Button>

        <button
          onClick={handleDecline}
          className="text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 underline mt-2"
        >
          Não quero manter meus resultados a longo prazo
        </button>

        {/* Garantia */}
        <div className="mt-6 border border-green-500 rounded-xl p-4 bg-green-50 dark:bg-green-900 text-green-800 dark:text-green-100 text-sm flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-green-500" />
          Garantia incondicional de 7 dias: se não amar, devolvemos 100% do valor. Sem perguntas.
        </div>

        {/* Prova social */}
        <div className="mt-8 text-left">
          <h3 className="text-md font-semibold text-gray-800 dark:text-gray-200 mb-2">O que dizem nossas alunas VIP:</h3>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow text-sm text-gray-700 dark:text-gray-300 space-y-2">
            <p><em>“No grupo VIP me senti acolhida, e isso mudou tudo. Já são -8kg e continuo firme.”</em> <span className="font-semibold">— Juliana, 34</span></p>
            <p><em>“As sessões novas todo mês me mantêm motivada. Vale cada centavo.”</em> <span className="font-semibold">— Camila, 28</span></p>
            <p><em>“Essa hipnose de autoestima me fez olhar pro espelho e gostar de mim de novo.”</em> <span className="font-semibold">— Patricia, 41</span></p>
          </div>
        </div>

      </div>

      {/* Símbolo discreto */}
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
