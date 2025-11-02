
'use client';

import { useState } from 'react';
import CompleteGraph from '../components/CompleteGraph';

export default function CreateGraph() {
  const [graphData, setGraphData] = useState({
    vertices: [
      { id: '1', data: { label: 'A' } },
      { id: '2', data: { label: 'B' } },
      { id: '3', data: { label: 'C' } },
    ],
    edges: [
      { source: '1', target: '2', weight: 1 },
      { source: '2', target: '3', weight: 1 },
    ]
  });

  const [graphKey, setGraphKey] = useState(0);
  const [newVertexLabel, setNewVertexLabel] = useState('');
  const [edgeSource, setEdgeSource] = useState('');
  const [edgeTarget, setEdgeTarget] = useState('');
  const [edgeWeight, setEdgeWeight] = useState(1);

  const updateGraph = () => {
    setGraphKey(prev => prev + 1);
  };

  const addVertex = () => {
    if (!newVertexLabel.trim()) return;
    
    const newId = String(graphData.vertices.length + 1);
    const newVertex = {
      id: newId,
      data: { label: newVertexLabel }
    };
    
    setGraphData(prev => ({
      ...prev,
      vertices: [...prev.vertices, newVertex]
    }));
    
    setNewVertexLabel('');
    updateGraph();
  };

  const addEdge = () => {
    if (!edgeSource || !edgeTarget) return;
    
    const edgeExists = graphData.edges.some(edge => 
      (edge.source === edgeSource && edge.target === edgeTarget) ||
      (edge.source === edgeTarget && edge.target === edgeSource)
    );
    
    if (edgeExists) {
      alert('Такое ребро уже существует!');
      return;
    }
    
    const newEdge = {
      source: edgeSource,
      target: edgeTarget,
      weight: parseInt(edgeWeight) || 1
    };
    
    setGraphData(prev => ({
      ...prev,
      edges: [...prev.edges, newEdge]
    }));
    
    setEdgeSource('');
    setEdgeTarget('');
    setEdgeWeight(1);
    updateGraph();
  };

  const removeVertex = (vertexId) => {
    setGraphData(prev => ({
      vertices: prev.vertices.filter(v => v.id !== vertexId),
      edges: prev.edges.filter(e => e.source !== vertexId && e.target !== vertexId)
    }));
    updateGraph();
  };

  const removeEdge = (source, target) => {
    setGraphData(prev => ({
      ...prev,
      edges: prev.edges.filter(e => !(e.source === source && e.target === target))
    }));
    updateGraph();
  };

  const clearGraph = () => {
    setGraphData({ vertices: [], edges: [] });
    updateGraph();
  };

  const loadExample = (exampleName) => {
    const examples = {
      tree: {
        vertices: [
          { id: '1', data: { label: 'Корень' } },
          { id: '2', data: { label: 'A' } },
          { id: '3', data: { label: 'B' } },
          { id: '4', data: { label: 'C' } },
          { id: '5', data: { label: 'D' } },
          { id: '6', data: { label: 'E' } },
          { id: '7', data: { label: 'F' } },
        ],
        edges: [
          { source: '1', target: '2', weight: 2 },
          { source: '1', target: '3', weight: 3 },
          { source: '2', target: '4', weight: 1 },
          { source: '2', target: '5', weight: 4 },
          { source: '3', target: '6', weight: 2 },
          { source: '3', target: '7', weight: 1 },
        ]
      },
      circle: {
        vertices: [
          { id: '1', data: { label: 'A' } },
          { id: '2', data: { label: 'B' } },
          { id: '3', data: { label: 'C' } },
          { id: '4', data: { label: 'D' } },
          { id: '5', data: { label: 'E' } },
        ],
        edges: [
          { source: '1', target: '2', weight: 5 },
          { source: '2', target: '3', weight: 3 },
          { source: '3', target: '4', weight: 2 },
          { source: '4', target: '5', weight: 4 },
          { source: '5', target: '1', weight: 6 },
        ]
      },
      weighted: {
        vertices: [
          { id: '1', data: { label: 'A' } },
          { id: '2', data: { label: 'B' } },
          { id: '3', data: { label: 'C' } },
          { id: '4', data: { label: 'D' } },
        ],
        edges: [
          { source: '1', target: '2', weight: 10 },
          { source: '1', target: '3', weight: 1 },
          { source: '2', target: '4', weight: 2 },
          { source: '3', target: '4', weight: 5 },
          { source: '1', target: '4', weight: 8 },
        ]
      }
    };
    
    setGraphData(examples[exampleName] || examples.tree);
    updateGraph();
  };

  return (
    <div className="main-content">
      <div className="fade-in">
        <div style={{ display: 'grid', gridTemplateColumns: '350px 1fr', gap: '2rem' }}>
          {/* Панель управления */}
          <div className="card" style={{ height: 'fit-content' }}>
            <h2>🛠️ Управление</h2>
            
            {/* Добавление вершины */}
            <div style={{ marginBottom: '2rem' }}>
              <h3>➕ Добавить вершину</h3>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input
                  type="text"
                  value={newVertexLabel}
                  onChange={(e) => setNewVertexLabel(e.target.value)}
                  placeholder="Название вершины"
                  style={{
                    flex: 1,
                    padding: '0.5rem',
                    border: '2px solid #c8e6c9',
                    borderRadius: '5px',
                    fontSize: '14px'
                  }}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') addVertex();
                  }}
                />
                <button 
                  onClick={addVertex}
                  className="btn btn-primary"
                  style={{ padding: '0.5rem 1rem' }}
                  disabled={!newVertexLabel.trim()}
                >
                  Добавить
                </button>
              </div>
            </div>

            {/* Добавление ребра */}
            <div style={{ marginBottom: '2rem' }}>
              <h3>🔗 Добавить ребро</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <select
                  value={edgeSource}
                  onChange={(e) => setEdgeSource(e.target.value)}
                  style={{ padding: '0.5rem', border: '2px solid #c8e6c9', borderRadius: '5px' }}
                >
                  <option value="">Выберите исходную вершину</option>
                  {graphData.vertices.map(vertex => (
                    <option key={vertex.id} value={vertex.id}>
                      {vertex.data.label} ({vertex.id})
                    </option>
                  ))}
                </select>
                
                <select
                  value={edgeTarget}
                  onChange={(e) => setEdgeTarget(e.target.value)}
                  style={{ padding: '0.5rem', border: '2px solid #c8e6c9', borderRadius: '5px' }}
                >
                  <option value="">Выберите целевую вершину</option>
                  {graphData.vertices.map(vertex => (
                    <option key={vertex.id} value={vertex.id}>
                      {vertex.data.label} ({vertex.id})
                    </option>
                  ))}
                </select>
                
                <input
                  type="number"
                  value={edgeWeight}
                  onChange={(e) => setEdgeWeight(e.target.value)}
                  placeholder="Вес ребра"
                  min="1"
                  style={{ padding: '0.5rem', border: '2px solid #c8e6c9', borderRadius: '5px' }}
                />
                
                <button 
                  onClick={addEdge}
                  className="btn btn-primary"
                  disabled={!edgeSource || !edgeTarget || edgeSource === edgeTarget}
                >
                  Добавить ребро
                </button>
              </div>
            </div>

            {/* Управление существующими элементами */}
            <div style={{ marginBottom: '2rem' }}>
              <h3>🗑️ Удаление</h3>
              <div style={{ maxHeight: '200px', overflowY: 'auto', marginBottom: '1rem' }}>
                <h4 style={{ fontSize: '14px', marginBottom: '0.5rem' }}>Вершины:</h4>
                {graphData.vertices.map(vertex => (
                  <div key={vertex.id} style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    padding: '0.25rem 0',
                    borderBottom: '1px solid #e0e0e0'
                  }}>
                    <span>{vertex.data.label} ({vertex.id})</span>
                    <button 
                      onClick={() => removeVertex(vertex.id)}
                      style={{ 
                        background: '#ffcdd2', 
                        color: '#c62828', 
                        border: 'none', 
                        borderRadius: '3px',
                        padding: '0.25rem 0.5rem',
                        fontSize: '12px',
                        cursor: 'pointer'
                      }}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
              
              <div style={{ maxHeight: '150px', overflowY: 'auto' }}>
                <h4 style={{ fontSize: '14px', marginBottom: '0.5rem' }}>Рёбра:</h4>
                {graphData.edges.map((edge, index) => {
                  const sourceVertex = graphData.vertices.find(v => v.id === edge.source);
                  const targetVertex = graphData.vertices.find(v => v.id === edge.target);
                  return (
                    <div key={index} style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'center',
                      padding: '0.25rem 0',
                      borderBottom: '1px solid #e0e0e0'
                    }}>
                      <span>
                        {sourceVertex?.data.label} → {targetVertex?.data.label} ({edge.weight})
                      </span>
                      <button 
                        onClick={() => removeEdge(edge.source, edge.target)}
                        style={{ 
                          background: '#ffcdd2', 
                          color: '#c62828', 
                          border: 'none', 
                          borderRadius: '3px',
                          padding: '0.25rem 0.5rem',
                          fontSize: '12px',
                          cursor: 'pointer'
                        }}
                      >
                        ×
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Примеры - ТОЛЬКО 3 КНОПКИ */}
            <div style={{ marginBottom: '2rem' }}>
              <h3>📋 Примеры</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                <button 
                  onClick={() => loadExample('tree')}
                  className="btn btn-secondary"
                  style={{ fontSize: '14px', padding: '0.5rem' }}
                >
                  🌳 Дерево
                </button>
                <button 
                  onClick={() => loadExample('circle')}
                  className="btn btn-secondary"
                  style={{ fontSize: '14px', padding: '0.5rem' }}
                >
                  🔵 Кольцо
                </button>
                <button 
                  onClick={() => loadExample('weighted')}
                  className="btn btn-secondary"
                  style={{ fontSize: '14px', padding: '0.5rem' }}
                >
                  ⚖️ Взвешенный
                </button>
              </div>
            </div>

            {/* Очистка */}
            <div>
              <button 
                onClick={clearGraph}
                className="btn btn-secondary"
                style={{ 
                  background: '#ffebee', 
                  color: '#c62828', 
                  borderColor: '#c62828', 
                  width: '100%',
                  marginBottom: '1rem'
                }}
              >
                🗑️ Очистить граф
              </button>
            </div>

            {/* Статистика */}
            <div style={{ padding: '1rem', background: '#f1f8e9', borderRadius: '8px' }}>
              <h4>📊 Статистика</h4>
              <p><strong>Вершин:</strong> {graphData.vertices.length}</p>
              <p><strong>Рёбер:</strong> {graphData.edges.length}</p>
              <p><strong>Плотность:</strong> {graphData.vertices.length > 1 ? 
                (graphData.edges.length / (graphData.vertices.length * (graphData.vertices.length - 1) / 2)).toFixed(2) : '0'}</p>
            </div>
          </div>

          {/* Граф */}
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h2>🎨 Ваш граф</h2>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button 
                  onClick={() => updateGraph()}
                  className="btn btn-secondary"
                  style={{ fontSize: '14px', padding: '0.5rem 1rem' }}
                >
                  🔄 Обновить
                </button>
              </div>
            </div>
            
            <CompleteGraph 
              key={graphKey}
              initialData={graphData} 
            />
            
            <div style={{ 
              marginTop: '1rem', 
              padding: '1rem', 
              background: '#e3f2fd', 
              borderRadius: '8px',
              fontSize: '14px'
            }}>
              <p><strong>💡 Подсказки:</strong></p>
              <ul style={{ margin: '0.5rem 0', paddingLeft: '1.5rem' }}>
                <li>Добавляйте вершины и рёбра с помощью панели слева</li>
                <li>Граф автоматически обновляется при изменениях</li>
                <li>Используйте примеры для быстрого старта</li>
                <li>Ищите кратчайшие пути с учетом весов рёбер</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}