
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { PGMember, ViewState } from './types';
import { getMembers, saveMembers } from './utils/storage';
import MemberCard from './components/MemberCard';
import AddMemberForm from './components/AddMemberForm';
import ErrorBoundary from './components/ErrorBoundary';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('LIST');
  const [members, setMembers] = useState<PGMember[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    setMembers(getMembers());
  }, []);

  const handleAddMember = useCallback((newMember: PGMember) => {
    const updated = [...members, newMember];
    if (saveMembers(updated)) {
      setMembers(updated);
      setView('LIST');
    }
  }, [members]);

  const handleTogglePayment = useCallback((id: string, monthYear: string) => {
    const updated = members.map(m => {
      if (m.id === id) {
        const isPaid = m.paidMonths.includes(monthYear);
        return {
          ...m,
          paidMonths: isPaid 
            ? m.paidMonths.filter(pm => pm !== monthYear)
            : [...m.paidMonths, monthYear]
        };
      }
      return m;
    });
    if (saveMembers(updated)) {
      setMembers(updated);
    }
  }, [members]);

  const filteredMembers = useMemo(() => {
    return members.filter(m => 
      m.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      m.phone.includes(searchTerm)
    );
  }, [members, searchTerm]);

  return (
    <ErrorBoundary>
      <div style={styles.container}>
        {/* Header */}
        <header style={styles.header}>
          <h1 style={styles.title}>My PG</h1>
          {view === 'LIST' && (
            <input 
              type="text" 
              placeholder="Search members..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={styles.searchBar}
            />
          )}
        </header>

        {/* Content Area */}
        <main style={styles.main}>
          {view === 'LIST' ? (
            <div style={styles.listContainer}>
              {filteredMembers.length > 0 ? (
                filteredMembers.map(member => (
                  <MemberCard 
                    key={member.id} 
                    member={member} 
                    onTogglePayment={handleTogglePayment}
                  />
                ))
              ) : (
                <div style={styles.emptyState}>
                  <p>No members found.</p>
                  <p style={{fontSize: '14px', color: '#64748b'}}>Tap + to add your first resident.</p>
                </div>
              )}
            </div>
          ) : (
            <AddMemberForm 
              onClose={() => setView('LIST')} 
              onSubmit={handleAddMember} 
            />
          )}
        </main>

        {/* Floating Action Button */}
        {view === 'LIST' && (
          <button 
            style={styles.fab} 
            onClick={() => setView('ADD')}
            aria-label="Add Member"
          >
            +
          </button>
        )}
      </div>
    </ErrorBoundary>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    position: 'relative',
    maxWidth: '500px',
    margin: '0 auto',
    backgroundColor: '#f8fafc',
  },
  header: {
    background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
    padding: '24px 16px 32px 16px',
    borderBottomLeftRadius: '24px',
    borderBottomRightRadius: '24px',
    boxShadow: '0 4px 12px rgba(79, 70, 229, 0.2)',
    position: 'sticky',
    top: 0,
    zIndex: 10,
  },
  title: {
    margin: 0,
    color: 'white',
    fontSize: '24px',
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: '16px',
  },
  searchBar: {
    width: '100%',
    padding: '12px 16px',
    borderRadius: '12px',
    border: 'none',
    fontSize: '16px',
    outline: 'none',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  main: {
    flex: 1,
    padding: '16px',
    overflowY: 'auto',
  },
  listContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    paddingBottom: '80px', // Space for FAB
  },
  fab: {
    position: 'absolute',
    bottom: '24px',
    right: '24px',
    width: '60px',
    height: '60px',
    borderRadius: '30px',
    backgroundColor: '#4f46e5',
    color: 'white',
    fontSize: '32px',
    border: 'none',
    boxShadow: '0 8px 24px rgba(79, 70, 229, 0.4)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'transform 0.2s, background-color 0.2s',
    zIndex: 20,
    animation: 'fabAppear 0.4s ease-out forwards',
  },
  emptyState: {
    textAlign: 'center',
    paddingTop: '60px',
    color: '#475569',
    fontSize: '18px',
  }
};

// Keyframes added via a global style would be better, but for simplicity:
const styleSheet = document.createElement("style");
styleSheet.innerText = `
  @keyframes fabAppear {
    from { transform: scale(0) rotate(-45deg); opacity: 0; }
    to { transform: scale(1) rotate(0deg); opacity: 1; }
  }
  @keyframes cardSlideIn {
    from { transform: translateY(20px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
  }
  .member-card {
    animation: cardSlideIn 0.3s ease-out forwards;
  }
  button:active {
    transform: scale(0.95);
    opacity: 0.9;
  }
`;
document.head.appendChild(styleSheet);

export default App;
