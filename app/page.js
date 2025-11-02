
import Link from 'next/link';
import CompleteGraph from './components/CompleteGraph';

export default function Home() {
  const demoGraphData = {
    vertices: [
      { id: '1', data: { label: 'Главная' } },
      { id: '2', data: { label: 'Теория' } },
      { id: '3', data: { label: 'Конструктор' } },
      { id: '4', data: { label: 'О проекте' } },
    ],
    edges: [
      { source: '1', target: '2', weight: 1 },
      { source: '1', target: '3', weight: 2 },
      { source: '1', target: '4', weight: 1 },
      { source: '2', target: '3', weight: 1 },
      { source: '3', target: '4', weight: 1 },
    ]
  };

  return (
    <div className="main-content">
      <div className="fade-in">

        <section style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h1>GraphVista</h1>
          <p style={{ fontSize: '1.2rem', marginBottom: '2rem', color: '#558b2f' }}>
            Мощный инструмент для визуализации и анализа графов
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/create-graph" className="btn btn-primary">
              🛠️ Начать создавать
            </Link>
            <Link href="/theory" className="btn btn-secondary">
              📚 Изучить теорию
            </Link>
          </div>
        </section>

        <section className="card" style={{ marginBottom: '3rem' }}>
          <h2>Демонстрация возможностей</h2>
          <p style={{ marginBottom: '2rem', color: '#666' }}>
            Интерактивная визуализация графа с автоматической расстановкой вершин
          </p>
          <CompleteGraph initialData={demoGraphData} />
        </section>

        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <div className="card">
            <h3>🎨 Визуализация</h3>
            <p>Автоматическая расстановка вершин, красивые стили, поддержка разных layout-алгоритмов</p>
          </div>
          
          <div className="card">
            <h3>🔍 Анализ</h3>
            <p>Поиск кратчайших путей, анализ связности, вычисление метрик графа</p>
          </div>
          
          <div className="card">
            <h3>🛠️ Конструктор</h3>
            <p>Интуитивное создание и редактирование графов с помощью мыши</p>
          </div>
        </section>
      </div>
    </div>
  );
}