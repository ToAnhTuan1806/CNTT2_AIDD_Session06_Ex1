import {useEffect, useState} from 'react';
import BookingForm from './BookingForm.jsx';
import RoomsView from './RoomsView.jsx';
import MyBookingsView from './MyBookingsView.jsx';

const TABS = [
  {id: 'booking', hash: '#dat-phong', label: 'Đặt phòng'},
  {id: 'rooms', hash: '#phong-hop', label: 'Phòng họp'},
  {id: 'my-bookings', hash: '#lich-cua-toi', label: 'Lịch của tôi'},
];

function getTabFromHash() {
  const match = TABS.find((t) => t.hash === window.location.hash);
  return match ? match.id : 'booking';
}

export default function App() {
  const [activeTab, setActiveTab] = useState(getTabFromHash);
  const [prefill, setPrefill] = useState(null);

  useEffect(() => {
    const onHashChange = () => setActiveTab(getTabFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (tabId) => {
    const target = TABS.find((t) => t.id === tabId);
    if (target && window.location.hash !== target.hash) {
      window.location.hash = target.hash;
    }
    setActiveTab(tabId);
  };

  const handleBookRoom = (roomId, date) => {
    setPrefill({roomId, date, key: Date.now()});
    navigate('booking');
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-inner">
          <span className="brand">Đặt phòng họp</span>
          <nav className="nav" aria-label="Điều hướng chính">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`nav-item ${activeTab === tab.id ? 'nav-item-active' : ''}`}
                aria-current={activeTab === tab.id ? 'page' : undefined}
                onClick={() => navigate(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </header>
      <main className="app-main">
        {activeTab === 'booking' && (
          <section>
            <h1 className="page-title">Đặt phòng</h1>
            <BookingForm prefill={prefill} />
          </section>
        )}
        {activeTab === 'rooms' && <RoomsView onBookRoom={handleBookRoom} />}
        {activeTab === 'my-bookings' && <MyBookingsView />}
      </main>
    </div>
  );
}
