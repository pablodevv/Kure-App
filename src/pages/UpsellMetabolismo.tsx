import { useEffect, useState } from "react"
import { CheckCircle, Flame, TimerReset, UserCircle2 } from "lucide-react"

export default function UpsellMetabolismo() {
  const [timeLeft, setTimeLeft] = useState(600)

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
    window.location.href = "https://app.pushinpay.com.br/service/pay/A01B45FA-5793-47FC-A3AB-877600D09443"
  }

  const handleRefuse = () => {
    window.location.href = "/upsell2"
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-100 dark:from-black dark:to-gray-900 flex items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full bg-white dark:bg-gray-900 shadow-2xl rounded-3xl p-8 md:p-12 text-center space-y-6 border border-gray-200 dark:border-gray-800">
        
        <div className="flex justify-center items-center gap-2 text-red-600 text-sm font-semibold uppercase tracking-wide">
          <Flame className="w-5 h-5" />
          Oferta secreta exclusiva — apenas clientes do Kure
        </div>

        <div className="inline-block bg-yellow-200 dark:bg-yellow-700 text-yellow-800 dark:text-yellow-100 text-xs font-semibold px-3 py-1 rounded-full">
          + de 1.200 clientes ativaram o metabolismo com essa sessão
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
          Acelere os resultados do <span className="text-red-500">Kure</span> em até 2x
        </h1>

        <p className="text-gray-600 dark:text-gray-300 text-lg">
          Descubra a sessão <strong>secreta de hipnose metabólica</strong> usada por quem 
          alcançou resultados duas vezes mais rápidos com o Kure.
          Essa ativação profunda aumenta a queima calórica e reduz os picos de fome — 
          <strong>enquanto você dorme</strong>.
        </p>

        <div className="text-center bg-red-100 dark:bg-red-800 text-red-800 dark:text-red-100 font-semibold px-4 py-3 rounded-xl text-sm flex items-center justify-center gap-2">
          <TimerReset className="w-5 h-5" />
          Oferta disponível por tempo limitado:{" "}
          <span className="ml-1 font-bold">{formatTime(timeLeft)}</span>
        </div>

        <div className="text-sm text-red-500 font-semibold">
          Apenas 17 acessos disponíveis hoje
        </div>

        <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-4 md:p-6 space-y-4 text-left text-gray-700 dark:text-gray-300">
          <div className="flex items-start gap-3">
            <CheckCircle className="text-green-500 w-6 h-6 mt-1" />
            <div>
              <p className="font-semibold">Sessão “Ativação Metabólica Profunda”</p>
              <p className="text-sm">Potencialize o efeito do Kure e aumente a queima natural de gordura.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle className="text-green-500 w-6 h-6 mt-1" />
            <div>
              <p className="font-semibold">Sessão Bônus “Anti-Compulsão Noturna”</p>
              <p className="text-sm">Elimine o impulso de comer fora de hora e mantenha o controle total.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle className="text-green-500 w-6 h-6 mt-1" />
            <div>
              <p className="font-semibold">Apenas R$ 59,90</p>
              <p className="text-sm line-through text-gray-400">De R$ 129,90 por tempo limitado</p>
            </div>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Valor total real: <span className="line-through">R$ 129,90</span> — hoje por{" "}
            <span className="text-green-500 font-bold">R$ 59,90</span>
          </p>
        </div>

        <p className="text-gray-700 dark:text-gray-300 text-sm italic">
          “Descoberta acidental durante um teste com 1.200 clientes — 93% relataram 
          sentir o metabolismo ‘acordar’ após a primeira semana.”
        </p>

        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 text-left space-y-4 text-sm text-gray-700 dark:text-gray-300">
          <div className="flex items-center gap-2">
            <UserCircle2 className="w-6 h-6 text-gray-400" />
            <div>
              <p className="font-semibold">Juliana R. • SP</p>
              <p>“Em poucos dias, senti meu corpo mais leve e o efeito do Kure dobrado. Surreal!”</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <UserCircle2 className="w-6 h-6 text-gray-400" />
            <div>
              <p className="font-semibold">Fernanda M. • RJ</p>
              <p>“Essa sessão fez o Kure funcionar em outro nível. Nunca imaginei tanta energia.”</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <UserCircle2 className="w-6 h-6 text-gray-400" />
            <div>
              <p className="font-semibold">Carla T. • MG</p>
              <p>“É como se o corpo começasse a responder de verdade. Vale cada centavo!”</p>
            </div>
          </div>
        </div>

        <button
          onClick={handleAccept}
          className="w-full bg-red-500 hover:bg-red-600 text-white text-sm md:text-lg font-semibold py-4 rounded-xl shadow-xl transition-all"
        >
          SIM! Quero turbinar o Kure e acelerar meus resultados agora 🔥
        </button>

        <ul className="text-xs text-gray-500 dark:text-gray-400 mt-4 space-y-1">
          <li>✅ Resultados visíveis em poucos dias</li>
          <li>💤 Use antes de dormir — o Kure trabalha enquanto você descansa</li>
          <li>🔒 Garantia total de 7 dias: se não amar, devolvemos 100%</li>
        </ul>

        <button
          onClick={handleRefuse}
          className="text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 underline mt-4"
        >
          Não quero duplicar meus resultados agora
        </button>

        <div className="text-xs text-gray-400 pt-6">
          Garantia incondicional de reembolso em 7 dias. Sem riscos.
        </div>
      </div>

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
