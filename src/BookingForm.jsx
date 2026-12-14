import {useEffect, useState} from 'react';
import {formatDate} from './format.js';

const empty = {roomId: '1', owner: 'Nam', title: '', date: '2026-12-16', startTime: '09:00', endTime: '10:00'};

export default function BookingForm({prefill}) {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState(() =>
    prefill ? {...empty, roomId: prefill.roomId, date: prefill.date} : empty,
  );
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    fetch('/api/rooms').then((response) => response.json()).then(setRooms);
  }, []);

  useEffect(() => {
    if (!prefill) return;
    setForm((prev) => ({...prev, roomId: prefill.roomId, date: prefill.date}));
    setMessage('');
    setIsError(false);
  }, [prefill]);

  const field = (name) => ({value: form[name], onChange: (event) => setForm({...form, [name]: event.target.value})});

  const submit = async (event) => {
    event.preventDefault();
    const response = await fetch('/api/bookings', {
      method: 'POST',
      headers: {'content-type': 'application/json'},
      body: JSON.stringify(form),
    });
    const result = await response.json();
    setIsError(!response.ok);
    setMessage(response.ok ? 'Đã đặt phòng' : result.error);
  };

  return (
    <form className="booking-card" onSubmit={submit}>
      <label className="form-field">
        <span>Phòng</span>
        <select {...field('roomId')}>
          {rooms.map((room) => (
            <option key={room.id} value={room.id}>
              {room.name}
            </option>
          ))}
        </select>
      </label>
      <label className="form-field">
        <span>Nội dung</span>
        <input {...field('title')} placeholder="Nhập nội dung cuộc họp" />
      </label>
      <label className="form-field">
        <span>Ngày ({formatDate(form.date)})</span>
        <input type="date" {...field('date')} />
      </label>
      <div className="form-row">
        <label className="form-field">
          <span>Từ</span>
          <input type="time" {...field('startTime')} />
        </label>
        <label className="form-field">
          <span>Đến</span>
          <input type="time" {...field('endTime')} />
        </label>
      </div>
      <button type="submit" className="btn-primary">
        Đặt phòng
      </button>
      {message && <p className={`feedback ${isError ? 'feedback-error' : 'feedback-success'}`}>{message}</p>}
    </form>
  );
}
