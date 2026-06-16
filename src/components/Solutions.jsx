import React, { useState, useEffect } from 'react';
import { Search, ChevronLeft, ChevronRight, AlertCircle } from 'lucide-react';

export default function Solutions() {
  const [solutions, setSolutions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('All'); // 'All', 'Active', 'Soon'
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  const fetchSolutions = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        'https://nxtwave-assessments-backend-nxtwave-media-static.s3-ap-south-1.amazonaws.com/topin_beta/media/content_loading/uploads/6700d26f-7f30-458e-a1e0-ff17612b1d96_solution.json'
      );
      if (!response.ok) {
        throw new Error(`Failed to load solutions (status: ${response.status})`);
      }
      const data = await response.json();
      setSolutions(data);
    } catch (err) {
      setError(err.message || 'Something went wrong while fetching data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSolutions();
  }, []);

  // Handle Tab Switch (reset page)
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setCurrentPage(1);
  };

  // Handle Search Input (reset page)
  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  // Filtering Logic
  const filteredSolutions = solutions.filter((sol) => {
    const matchesSearch = 
      sol.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sol.description.toLowerCase().includes(searchQuery.toLowerCase());
      
    const matchesTab = 
      activeTab === 'All' ||
      (activeTab === 'Active' && sol.status === 'Explore More') ||
      (activeTab === 'Soon' && sol.status === 'Coming Soon');

    return matchesSearch && matchesTab;
  });

  // Pagination Logic
  const totalPages = Math.ceil(filteredSolutions.length / itemsPerPage) || 1;
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredSolutions.slice(indexOfFirstItem, indexOfLastItem);

  const goToPrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  return (
    <section className="solutions" id="solutions">
      <div className="content-wrapper">
        <div className="section-header">
          <span className="subtitle">Innovation Suite</span>
          <h2>Our Solutions</h2>
        </div>

        {/* Search & Tabs Panel */}
        <div className="solutions-controls">
          <div className="solutions-tabs">
            {['All', 'Active', 'Soon'].map((tab) => (
              <button
                key={tab}
                className={`solutions-tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => handleTabChange(tab)}
                id={`tab-${tab.toLowerCase()}`}
              >
                {tab === 'All' ? 'All Solutions' : tab === 'Active' ? 'Active' : 'Coming Soon'}
              </button>
            ))}
          </div>

          <div style={{ position: 'relative' }}>
            <input
              type="text"
              placeholder="Search solutions..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="solutions-search"
              id="solutions-search-input"
            />
            <Search 
              size={18} 
              style={{ 
                position: 'absolute', 
                right: '15px', 
                top: '50%', 
                transform: 'translateY(-50%)', 
                color: 'var(--text-muted)' 
              }} 
            />
          </div>
        </div>

        {/* Solutions Grid */}
        {loading ? (
          <div className="solutions-grid">
            <div className="skeleton-card"></div>
            <div className="skeleton-card"></div>
            <div className="skeleton-card"></div>
          </div>
        ) : error ? (
          <div 
            style={{ 
              background: 'rgba(239, 68, 68, 0.05)', 
              border: '1px dashed rgba(239, 68, 68, 0.2)', 
              borderRadius: '20px', 
              padding: '40px', 
              textAlign: 'center' 
            }}
            id="solutions-error-container"
          >
            <AlertCircle size={40} style={{ color: '#ef4444', marginBottom: '16px' }} />
            <p style={{ color: '#fca5a5', marginBottom: '20px' }}>{error}</p>
            <button className="cta-button" onClick={fetchSolutions}>
              Try Again
            </button>
          </div>
        ) : currentItems.length === 0 ? (
          <div 
            style={{ 
              background: 'rgba(255, 255, 255, 0.02)', 
              border: '1px dashed var(--glass-border)', 
              borderRadius: '20px', 
              padding: '60px', 
              textAlign: 'center' 
            }}
            id="solutions-empty-container"
          >
            <p style={{ color: 'var(--text-secondary)' }}>No solutions match your filters.</p>
          </div>
        ) : (
          <>
            <div className="solutions-grid" id="solutions-cards-grid">
              {currentItems.map((sol) => {
                const isActive = sol.status === 'Explore More';
                return (
                  <div key={sol.id} className="solution-card" id={`solution-card-${sol.id}`}>
                    <span className={`solution-badge ${isActive ? 'badge-active' : 'badge-soon'}`}>
                      {isActive ? 'Active' : 'Upcoming'}
                    </span>
                    <h3 className="solution-title">{sol.title}</h3>
                    <p className="solution-desc">{sol.description}</p>
                    
                    {isActive ? (
                      <button 
                        className="cta-button" 
                        onClick={() => alert(`Redirecting to ${sol.title} platform...`)}
                        id={`btn-explore-${sol.id}`}
                      >
                        Explore More
                      </button>
                    ) : (
                      <button 
                        className="cta-secondary" 
                        disabled
                        id={`btn-soon-${sol.id}`}
                      >
                        Coming Soon
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="pagination" id="solutions-pagination">
                <button 
                  className="pagination-btn" 
                  onClick={goToPrevPage} 
                  disabled={currentPage === 1}
                  aria-label="Previous Page"
                  id="btn-page-prev"
                >
                  <ChevronLeft size={20} />
                </button>
                
                {Array.from({ length: totalPages }).map((_, idx) => (
                  <button
                    key={idx}
                    className={`pagination-number ${currentPage === idx + 1 ? 'active' : ''}`}
                    onClick={() => setCurrentPage(idx + 1)}
                    id={`btn-page-num-${idx + 1}`}
                  >
                    {idx + 1}
                  </button>
                ))}

                <button 
                  className="pagination-btn" 
                  onClick={goToNextPage} 
                  disabled={currentPage === totalPages}
                  aria-label="Next Page"
                  id="btn-page-next"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
