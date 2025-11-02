
import Link from 'next/link';

export default function Theory() {
  return (
    <div className="main-content">
      <div className="fade-in">
        <div className="card">
          <h1>📚 Теория графов</h1>
          
          <div style={{ display: 'grid', gap: '3rem' }}>
            <section>
              <h2>Что такое граф?</h2>
              <p>
                Граф - это математическая структура, состоящая из множества вершин (узлов) и 
                множества рёбер (связей между вершинами). Графы используются для моделирования 
                отношений между объектами в различных областях: компьютерные сети, социальные 
                связи, транспортные системы и многое другое.
              </p>
            </section>

            <section>
              <h2>🔤 Основные понятия</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                <div style={{ padding: '1.5rem', background: '#f1f8e9', borderRadius: '10px' }}>
                  <h3>Вершина (Node)</h3>
                  <p>Основной элемент графа, представляющий объект или сущность</p>
                </div>
                <div style={{ padding: '1.5rem', background: '#f1f8e9', borderRadius: '10px' }}>
                  <h3>Ребро (Edge)</h3>
                  <p>Связь между двумя вершинами, может быть направленным или ненаправленным</p>
                </div>
                <div style={{ padding: '1.5rem', background: '#f1f8e9', borderRadius: '10px' }}>
                  <h3>Степень вершины</h3>
                  <p>Количество рёбер, инцидентных вершине</p>
                </div>
                <div style={{ padding: '1.5rem', background: '#f1f8e9', borderRadius: '10px' }}>
                  <h3>Путь</h3>
                  <p>Последовательность вершин, соединённых рёбрами</p>
                </div>
              </div>
            </section>

            <section>
              <h2>📊 Типы графов</h2>
              <div style={{ display: 'grid', gap: '1rem' }}>
                <div style={{ padding: '1rem', borderLeft: '4px solid #4caf50', background: '#f9f9f9' }}>
                  <h4>Ненаправленный граф</h4>
                  <p>Рёбра не имеют направления, связь симметрична</p>
                </div>
                <div style={{ padding: '1rem', borderLeft: '4px solid #2196f3', background: '#f9f9f9' }}>
                  <h4>Ориентированный граф</h4>
                  <p>Рёбра имеют направление (стрелки)</p>
                </div>
                <div style={{ padding: '1rem', borderLeft: '4px solid #ff9800', background: '#f9f9f9' }}>
                  <h4>Взвешенный граф</h4>
                  <p>Рёбра имеют числовые значения (веса)</p>
                </div>
                <div style={{ padding: '1rem', borderLeft: '4px solid #9c27b0', background: '#f9f9f9' }}>
                  <h4>Связный граф</h4>
                  <p>Между любыми двумя вершинами существует путь</p>
                </div>
              </div>
            </section>

            <section>
              <h2>⚡ Основные алгоритмы</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
                <div style={{ padding: '1rem', background: '#e3f2fd', borderRadius: '8px' }}>
                  <h4>Поиск в ширину (BFS)</h4>
                  <p>Обход графа "слой за слоем"</p>
                </div>
                <div style={{ padding: '1rem', background: '#e3f2fd', borderRadius: '8px' }}>
                  <h4>Поиск в глубину (DFS)</h4>
                  <p>Обход графа "вглубь" по одному пути</p>
                </div>
                <div style={{ padding: '1rem', background: '#e3f2fd', borderRadius: '8px' }}>
                  <h4>Алгоритм Дейкстры</h4>
                  <p>Поиск кратчайшего пути во взвешенном графе</p>
                </div>
                <div style={{ padding: '1rem', background: '#e3f2fd', borderRadius: '8px' }}>
                  <h4>Алгоритм Прима/Крускала</h4>
                  <p>Построение минимального остовного дерева</p>
                </div>
              </div>
            </section>

            <section style={{ textAlign: 'center', padding: '2rem', background: 'linear-gradient(135deg, #e8f5e8, #c8e6c9)', borderRadius: '15px' }}>
              <h3>Готовы применить знания на практике?</h3>
              <p style={{ marginBottom: '1.5rem' }}>
                Перейдите в конструктор и создайте свой первый граф!
              </p>
              <Link href="/create-graph" className="btn btn-primary">
                🛠️ Перейти в конструктор
              </Link>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}