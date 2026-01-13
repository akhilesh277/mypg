
import React from 'react';
import { PGMember } from '../types';

interface MemberCardProps {
  member: PGMember;
  onTogglePayment: (id: string, monthYear: string) => void;
}

const MemberCard: React.FC<MemberCardProps> = ({ member, onTogglePayment }) => {
  const currentMonthYear = new Date().toISOString().slice(0, 7); // "YYYY-MM"
  const isPaid = member.paidMonths.includes(currentMonthYear);

  const handleWhatsApp = () => {
    const text = `Hi ${member.name}, your PG rent of ₹${member.rent} is pending for ${new Date().toLocaleString('default', { month: 'long' })}. Please clear it at your earliest.`;
    const encoded = encodeURIComponent(text);
    window.location.href = `https://wa.me/91${member.phone}?text=${encoded}`;
  };

  return (
    <div className="member-card" style={{
      ...styles.card,
      borderColor: isPaid ? '#e2e8f0' : '#fee2e2',
      backgroundColor: isPaid ? 'white' : '#fffcfc'
    }}>
      <div style={styles.row}>
        <div style={styles.imageContainer}>
          {member.photo ? (
            <img src={member.photo} alt={member.name} style={styles.avatar} />
          ) : (
            <div style={styles.placeholderAvatar}>{member.name.charAt(0)}</div>
          )}
        </div>
        <div style={styles.info}>
          <h3 style={styles.name}>{member.name}</h3>
          <p style={styles.subtext}>Join Date: {member.joinDate}</p>
          <p style={styles.rent}>₹{member.rent} / month</p>
        </div>
        <div style={styles.statusSection}>
          <div style={{
            ...styles.badge,
            backgroundColor: isPaid ? '#dcfce7' : '#fee2e2',
            color: isPaid ? '#166534' : '#991b1b'
          }}>
            {isPaid ? 'Paid' : 'Pending'}
          </div>
        </div>
      </div>

      <div style={styles.actions}>
        <button 
          style={{...styles.actionBtn, backgroundColor: isPaid ? '#94a3b8' : '#4f46e5'}}
          onClick={() => onTogglePayment(member.id, currentMonthYear)}
        >
          {isPaid ? 'Mark as Unpaid' : 'Mark as Paid'}
        </button>
        <button 
          style={{...styles.actionBtn, backgroundColor: '#22c55e', width: '50px'}}
          onClick={handleWhatsApp}
          aria-label="WhatsApp"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
        </button>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  card: {
    padding: '16px',
    borderRadius: '20px',
    border: '2px solid transparent',
    boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    transition: 'transform 0.2s',
  },
  row: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  imageContainer: {
    width: '60px',
    height: '60px',
    borderRadius: '30px',
    overflow: 'hidden',
    backgroundColor: '#f1f5f9',
  },
  avatar: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  placeholderAvatar: {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#94a3b8',
    textTransform: 'uppercase',
  },
  info: {
    flex: 1,
  },
  name: {
    margin: 0,
    fontSize: '18px',
    fontWeight: '700',
    color: '#1e293b',
  },
  subtext: {
    margin: 0,
    fontSize: '13px',
    color: '#64748b',
  },
  rent: {
    margin: '4px 0 0 0',
    fontSize: '16px',
    fontWeight: '600',
    color: '#4f46e5',
  },
  statusSection: {
    textAlign: 'right',
  },
  badge: {
    padding: '4px 10px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: '700',
    display: 'inline-block',
  },
  actions: {
    display: 'flex',
    gap: '8px',
  },
  actionBtn: {
    flex: 1,
    padding: '10px',
    border: 'none',
    borderRadius: '12px',
    color: 'white',
    fontWeight: '600',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }
};

export default MemberCard;
