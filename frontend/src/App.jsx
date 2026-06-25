import { useEffect, useState } from 'react'

const HH_API_URL = '/api/hh/vacancies'

function App() {
  const [query, setQuery] = useState('frontend')
  const [vacancies, setVacancies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const searchVacancies = async (text) => {
    const normalizedQuery = text.trim()

    if (!normalizedQuery) {
      setVacancies([])
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await fetch(`${HH_API_URL}?text=${encodeURIComponent(normalizedQuery)}&per_page=10`, {
        headers: {
          Accept: 'application/json',
        },
      })

      if (!response.ok) {
        throw new Error(`HH API error: ${response.status}`)
      }

      const data = await response.json()
      setVacancies(data.items || [])
    } catch (err) {
      setError(err.message || 'Не удалось получить вакансии')
      setVacancies([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    searchVacancies(query)
  }, [])

  const handleSubmit = (event) => {
    event.preventDefault()
    searchVacancies(query)
  }

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-10 text-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-6">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl">
          <h1 className="text-3xl font-semibold">HelpAIVacancy</h1>
          <p className="mt-2 text-slate-300">
            Поиск вакансий напрямую из HH.ru через браузер.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Введите вакансию или навыки"
              className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none ring-0"
            />
            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-5 py-3 font-medium transition hover:bg-blue-500"
            >
              Искать
            </button>
          </form>
        </div>

        {loading && <p className="text-slate-300">Загружаем вакансии...</p>}
        {error && <p className="text-red-400">{error}</p>}

        {!loading && !error && vacancies.length === 0 && (
          <p className="text-slate-400">Ничего не найдено.</p>
        )}

        <div className="grid gap-4">
          {vacancies.map((vacancy) => {
            const salary = vacancy.salary
              ? `${salary.from ? `от ${salary.from}` : ''}${salary.from && salary.to ? ' ' : ''}${salary.to ? `до ${salary.to}` : ''} ${salary.currency}`.trim()
              : 'Зарплата не указана'

            return (
              <article key={vacancy.id} className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-lg">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h2 className="text-xl font-semibold">{vacancy.name}</h2>
                    <p className="mt-1 text-slate-400">{vacancy.employer?.name || 'Работодатель не указан'}</p>
                  </div>
                  <a
                    href={vacancy.alternate_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-medium text-blue-400 hover:text-blue-300"
                  >
                    Открыть на HH.ru
                  </a>
                </div>

                <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-300">
                  <span>{vacancy.area?.name || 'Не указано'}</span>
                  <span>•</span>
                  <span>{salary}</span>
                  <span>•</span>
                  <span>{vacancy.employment?.name || 'Тип занятости не указан'}</span>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default App
