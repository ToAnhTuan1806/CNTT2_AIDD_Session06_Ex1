import {useEffect, useState} from 'react';
import {formatDate} from './format.js';

export default function RoomsView({onBookRoom}) {
  const [date, setDate] = useState('2026-12-14');
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setError('');
    Promise.all([
      fetch('/api/rooms').then((r) => r.json()),
      fetch(`/api/bookings?date=${encodeURIComponent(date)}`).then((r) => r.json()),
    ])
      .then(([roomsData, bookingsData]) => {
        if (!active) return;
        setRooms(roomsData);
        setBookings(bookingsData);
      })
      .catch(() => {
        if (active) setError('Không thể tải danh sách phòng họp.');
      });
    return () => {
      active = false;
    };
  }, [date]);

  return (
    <section>
      <h1 className="page-title">Phòng họp</h1>
      <div className="date-filter">
        <label className="date-filter-label" htmlFor="rooms-date">
          <span>Ngày: {formatDate(date)}</span>
          <input
            id="rooms-date"
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            aria-label="Chọn ngày xem phòng họp"
          />
        </label>
      </div>
      {error && <p className="feedback feedback-error">{error}</p>}
      <div className="card-grid">
        {rooms.map((room) => {
          const roomBookings = bookings.filter((b) => b.room_id === room.id && b.status === 'active');
          return (
            <article className="card" key={room.id}>
              <h2 className="card-title">{room.name}</h2>
              <p className="card-meta">Sức chứa: {room.capacity} người</p>
              <div className="slot-list">
                {roomBookings.length === 0 ? (
                  <p className="card-meta">Còn trống cả ngày</p>
                ) : (
                  roomBookings.map((b) => (
                    <p className="card-meta" key={b.id}>
                      {b.start_time}–{b.end_time} đã đặt
                    </p>
                  ))
                )}
              </div>
              <button
                type="button"
                className="btn-primary card-action"
                onClick={() => onBookRoom(String(room.id), date)}
              >
                Đặt phòng này
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
