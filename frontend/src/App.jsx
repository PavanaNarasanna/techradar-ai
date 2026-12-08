import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTechnologies, fetchAiInsight, setSelectedCategory } from './store/techSlice';

function App() {
  const dispatch = useDispatch();
  const { list, selectedCategory, aiInsights, loadingTechId, status } = useSelector(
    (state) => state.tech
  );

  useEffect(() => {
    dispatch(fetchTechnologies());
  }, [dispatch]);

  const categories = ['All', 'Frontend', 'Database', 'DevOps'];

  const filteredList = selectedCategory === 'All'
    ? list
    : list.filter((item) => item.category === selectedCategory);

  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: '900px', margin: '0 auto', padding: '20px' }}>
      <h1>🚀 TechRadar AI</h1>
      <p>Discover real-time technology popularity and AI-driven insights.</p>

      {/* Category Filter */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => dispatch(setSelectedCategory(cat))}
            style={{
              padding: '8px 16px',
              backgroundColor: selectedCategory === cat ? '#007bff' : '#f0f0f0',
              color: selectedCategory === cat ? '#fff' : '#000',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Tech Cards */}
      {status === 'loading' && <p>Loading technologies...</p>}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '15px' }}>
        {filteredList.map((tech) => {
          const insight = aiInsights[tech.name];
          const isLoadingAI = loadingTechId === tech.name;

          return (
            <div
              key={tech.id}
              style={{
                border: '1px solid #ddd',
                borderRadius: '8px',
                padding: '15px',
                boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
              }}
            >
              <h3>{tech.name}</h3>
              <p><strong>Category:</strong> {tech.category}</p>
              <p><strong>Base Score:</strong> {tech.baseScore}/100</p>

              {!insight ? (
                <button
                  onClick={() => dispatch(fetchAiInsight(tech.name))}
                  disabled={isLoadingAI}
                  style={{
                    width: '100%',
                    padding: '8px',
                    backgroundColor: '#28a745',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  {isLoadingAI ? 'Analyzing with AI...' : '✨ Get AI Insights'}
                </button>
              ) : (
                <div style={{ marginTop: '10px', backgroundColor: '#f9f9f9', padding: '10px', borderRadius: '5px' }}>
                  <p style={{ margin: '4px 0' }}><strong>AI Score:</strong> {insight.popularityScore}/100 ({insight.status})</p>
                  <p style={{ margin: '4px 0', fontSize: '13px' }}>{insight.summary}</p>
                  <strong style={{ fontSize: '12px' }}>Pros:</strong>
                  <ul style={{ paddingLeft: '18px', margin: '4px 0', fontSize: '12px' }}>
                    {insight.topPros?.map((pro, index) => (
                      <li key={index}>{pro}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;