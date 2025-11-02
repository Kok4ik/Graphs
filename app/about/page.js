export default function About() {
  return (
    <div className="main-content">
      <div className="fade-in">
        <div className="card">
          <h1>О проекте GraphVista</h1>
          
          <div style={{ display: 'grid', gap: '2rem' }}>
            <section>
              <h2>🎯 Наша миссия</h2>
              <p>
                GraphVista - это современный веб-инструмент для визуализации и анализа графов. 
                Мы стремимся сделать работу с графами доступной и интуитивно понятной для всех: 
                от студентов до профессиональных аналитиков.
              </p>
            </section>

            <section>
              <h2>🌟 Особенности</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
                <div style={{ padding: '1rem', background: '#f1f8e9', borderRadius: '8px' }}>
                  <h4>🖱️ Интерактивность</h4>
                  <p>Перетаскивание вершин, масштабирование, редактирование на лету</p>
                </div>
                <div style={{ padding: '1rem', background: '#f1f8e9', borderRadius: '8px' }}>
                  <h4>🎨 Автоматическая расстановка</h4>
                  <p>Умные алгоритмы для красивой визуализации графов</p>
                </div>
                <div style={{ padding: '1rem', background: '#f1f8e9', borderRadius: '8px' }}>
                  <h4>📊 Аналитика</h4>
                  <p>Встроенные алгоритмы для анализа структуры графа</p>
                </div>
                <div style={{ padding: '1rem', background: '#f1f8e9', borderRadius: '8px' }}>
                  <h4>💾 Экспорт данных</h4>
                  <p>Сохранение и загрузка графов в различных форматах</p>
                </div>
              </div>
            </section>

            <section>
              <h2>🛠 Технологии</h2>
              <p>
                Проект построен на современном стеке технологий: Next.js 14, React, Canvas API. 
                Это обеспечивает высокую производительность и отзывчивый интерфейс.
              </p>
            </section>

            <section>
              <h2>📈 Планы развития</h2>
              <ul style={{ paddingLeft: '2rem', lineHeight: '1.6' }}>
                <li>Добавление новых алгоритмов анализа</li>
                <li>Поддержка различных типов графов (ориентированные, взвешенные)</li>
                <li>Экспорт в форматы GraphML, DOT</li>
                <li>Режим презентации для образовательных целей</li>
                <li>Интеграция с облачным хранением</li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}