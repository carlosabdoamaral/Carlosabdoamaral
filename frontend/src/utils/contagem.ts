/** Valor intermediário de uma contagem, no mesmo formato do final: '1,9', '541' ou '7:28:46'. */
export function valorEm(final: string, progresso: number): string {
  if (progresso >= 1) return final
  const p = Math.max(0, progresso)
  if (final.includes(':')) {
    const partes = final.split(':').map(Number)
    let resto = Math.round(partes.reduce((s, n) => s * 60 + n, 0) * p)
    const saida: string[] = []
    for (let i = partes.length - 1; i > 0; i--) {
      saida.unshift(String(resto % 60).padStart(2, '0'))
      resto = Math.floor(resto / 60)
    }
    return [resto, ...saida].join(':')
  }
  const casas = final.split(',')[1]?.length ?? 0
  return (Number(final.replace(',', '.')) * p).toFixed(casas).replace('.', ',')
}
