
import React, { useState } from 'react';
import { PGMember } from '../types';
import { compressImage } from '../utils/storage';

interface AddMemberFormProps {
  onClose: () => void;
  onSubmit: (member: PGMember) => void;
}

const AddMemberForm: React.FC<AddMemberFormProps> = ({ onClose, onSubmit }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [rent, setRent] = useState('');
  const [joinDate, setJoinDate] = useState(new Date().toISOString().split('T')[0]);
  const [photo, setPhoto] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(false);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = async (event) => {
        const base64 = event.target?.result as string;
        const compressed = await compressImage(base64);
        setPhoto(compressed);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !rent || !joinDate) {
      alert('Please fill all required fields.');
      return;
    }

    if (phone.length < 10) {
      alert('Please enter a valid phone number.');
      return;
    }

    setLoading(true);

    const newMember: PGMember = {
      id: Date.now().toString(),
      name,
      phone,
      rent: Number(rent),
      joinDate,
      photo,
      paidMonths: []
    };

    onSubmit(newMember);
  };

  return (
    <div style={styles.formOverlay}>
      <div style={styles.formCard}>
        <div style={styles.header}>
          <h2 style={styles.title}>New Resident</h2>
          <button onClick={onClose} style={styles.closeBtn}>×</button>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.photoUploadContainer}>
            <label style={styles.photoLabel}>
              {photo ? (
                <img src={photo} alt="Preview" style={styles.photoPreview} />
              ) : (
                <div style={styles.photoPlaceholder}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                    <circle cx="12" cy="13" r="4"/>
                  </svg>
                  <span>Add Photo</span>
                </div>
              )}
              <input type="file" accept="image/*" onChange={handlePhotoUpload} style={{display: 'none'}} />
            </label>
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Full Name</label>
            <input 
              type="text" 
              required 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              placeholder="e.g. John Doe"
              style={styles.input}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>WhatsApp Number</label>
            <input 
              type="tel" 
              required 
              value={phone} 
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))} 
              placeholder="10 digit number"
              style={styles.input}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Monthly Rent (₹)</label>
            <input 
              type="number" 
              required 
              value={rent} 
              onChange={(e) => setRent(e.target.value)} 
              placeholder="e.g. 8000"
              style={styles.input}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Join Date</label>
            <input 
              type="date" 
              required 
              value={joinDate} 
              onChange={(e) => setJoinDate(e.target.value)} 
              style={styles.input}
            />
          </div>

          <button type="submit" disabled={loading} style={styles.submitBtn}>
            {loading ? 'Adding...' : 'Add Resident'}
          </button>
        </form>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  formOverlay: {
    animation: 'fadeUp 0.3s ease-out',
  },
  formCard: {
    backgroundColor: 'white',
    borderRadius: '24px',
    padding: '24px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
  },
  title: {
    margin: 0,
    fontSize: '22px',
    fontWeight: '700',
    color: '#1e293b',
  },
  closeBtn: {
    background: '#f1f5f9',
    border: 'none',
    width: '32px',
    height: '32px',
    borderRadius: '16px',
    fontSize: '20px',
    cursor: 'pointer',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  photoUploadContainer: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: '8px',
  },
  photoLabel: {
    cursor: 'pointer',
    width: '100px',
    height: '100px',
    borderRadius: '50px',
    overflow: 'hidden',
    backgroundColor: '#f1f5f9',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '2px dashed #cbd5e1',
  },
  photoPreview: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  photoPlaceholder: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '4px',
    color: '#64748b',
    fontSize: '12px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  label: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#475569',
  },
  input: {
    padding: '12px',
    borderRadius: '12px',
    border: '1px solid #e2e8f0',
    fontSize: '16px',
    outline: 'none',
  },
  submitBtn: {
    marginTop: '12px',
    padding: '16px',
    backgroundColor: '#4f46e5',
    color: 'white',
    fontSize: '18px',
    fontWeight: '700',
    border: 'none',
    borderRadius: '16px',
    cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(79, 70, 229, 0.3)',
  }
};

const styleSheet = document.createElement("style");
styleSheet.innerText = `
  @keyframes fadeUp {
    from { transform: translateY(50px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
  }
`;
document.head.appendChild(styleSheet);

export default AddMemberForm;
