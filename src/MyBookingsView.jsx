import {useEffect, useState} from 'react';
import {formatDate} from './format.js';

export default function MyBookingsView() {
  const [bookings, setBookings] = useState([]);
  const [pendingCancel, setPendingCancel] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadBookings = () => {
    setError('');
    fetch('/api/bookings?owner=Nam')
      .then((response) => response.json())
      .then(setBookings)
      .catch(() => setError('Không thể tải danh sách lịch đã đặt.'));
  };

  useEffect(() => {
    loadBookings();
  }, []);

  useEffect(() => {
    if (!pendingCancel) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape' && !submitting) setPendingCancel(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pendingCancel, submitting]);

  const confirmCancel = async () => {
    if (!pendingCancel) return;
    setSubmitting(true);
    setError('');
    setMessage('');
    try {
      const response = await fetch(`/api/bookings/${pendingCancel.id}/cancel`, {method: 'PATCH'});
      const result = await response.json();
      if (!response.ok) {
        setError(result.error || 'Không thể hủy lịch.');
      } else {
        setBookings((prev) =>
          prev.map((item) => (item.id === pendingCancel.id ? {...item, status: 'cancelled'} : item)),
        );
        setMessage('Đã hủy lịch thành công.');
        setPendingCancel(null);
      }
    } catch {
      setError('Không thể hủy lịch.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section>
      <h1 className="page-title">Lịch của tôi</h1>
      {message && <p className="feedback feedback-success">{message}</p>}
      {error && <p className="feedback feedback-error">{error}</p>}
      {bookings.length === 0 && !error ? (
        <p className="empty-state">Bạn chưa có lịch đặt phòng nào.</p>
      ) : (
        <div className="card-grid">
          {bookings.map((booking) => {
            const isActive = booking.status === 'active';
            return (
              <article className="card" key={booking.id}>
                <h2 className="card-title">{booking.title}</h2>
                <p className="card-meta">{booking.room_name}</p>
                <p className="card-meta">
                  {formatDate(booking.date)} · {booking.start_time}–{booking.end_time}
                </p>
                <span className={`status-badge ${isActive ? 'status-active' : 'status-cancelled'}`}>
                  {isActive ? 'Đã đặt' : 'Đã hủy'}
                </span>
                {isActive && (
                  <button
                    type="button"
                    className="btn-outline card-action"
                    onClick={() => {
                      setMessage('');
                      setError('');
                      setPendingCancel(booking);
                    }}
                  >
                    Hủy lịch
                  </button>
                )}
              </article>
            );
          })}
        </div>
      )}

      {pendingCancel && (
        <div className="modal-backdrop" role="presentation">
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="cancel-dialog-title">
            <h2 id="cancel-dialog-title" className="modal-title">
              Xác nhận hủy lịch
            </h2>
            <p className="modal-body">
              Bạn có chắc chắn muốn hủy lịch &ldquo;{pendingCancel.title}&rdquo; ({formatDate(pendingCancel.date)} ·{' '}
              {pendingCancel.start_time}–{pendingCancel.end_time}) không?
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn-secondary"
                disabled={submitting}
                onClick={() => setPendingCancel(null)}
              >
                Không hủy
              </button>
              <button
                type="button"
                className="btn-primary"
                disabled={submitting}
                onClick={confirmCancel}
              >
                Xác nhận hủy
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
