import React, { useState } from 'react';

const initialPlaces = [
  {
    name: 'Santorini, Greece',
    img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
    desc: 'Experience the beauty of the Aegean Sea and white-washed villages.'
  },
  {
    name: 'Paris, France',
    img: 'https://images.unsplash.com/photo-1465156799763-2c087c332922?auto=format&fit=crop&w=600&q=80',
    desc: 'The city of lights, romance, and world-class cuisine.'
  },
];

function ManagePlaces() {
  const [places, setPlaces] = useState(initialPlaces);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('add');
  const [current, setCurrent] = useState({ name: '', img: '', desc: '' });
  const [editIdx, setEditIdx] = useState(null);

  const openAdd = () => {
    setModalType('add');
    setCurrent({ name: '', img: '', desc: '' });
    setShowModal(true);
  };
  const openEdit = (place, idx) => {
    setModalType('edit');
    setCurrent(place);
    setEditIdx(idx);
    setShowModal(true);
  };
  const handleDelete = (idx) => {
    if (window.confirm('Delete this place?')) {
      setPlaces(places.filter((_, i) => i !== idx));
    }
  };
  const handleSave = (e) => {
    e.preventDefault();
    if (!current.name || !current.img) return;
    if (modalType === 'add') {
      setPlaces([...places, current]);
    } else {
      setPlaces(places.map((p, i) => (i === editIdx ? current : p)));
    }
    setShowModal(false);
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="fw-bold mb-0 text-primary">Manage Places</h5>
        <button className="btn btn-success" onClick={openAdd}><i className="bi bi-plus-lg me-1"></i>Add Place</button>
      </div>
      <div className="table-responsive">
        <table className="table align-middle">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Description</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {places.map((place, idx) => (
              <tr key={place.name + idx}>
                <td><img src={place.img} alt={place.name} style={{width: 64, height: 48, objectFit: 'cover'}} className="rounded-3 shadow-sm" /></td>
                <td className="fw-bold">{place.name}</td>
                <td>{place.desc}</td>
                <td>
                  <button className="btn btn-outline-primary btn-sm me-2" onClick={() => openEdit(place, idx)}><i className="bi bi-pencil"></i></button>
                  <button className="btn btn-outline-danger btn-sm" onClick={() => handleDelete(idx)}><i className="bi bi-trash"></i></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal for Add/Edit */}
      {showModal && (
        <div className="modal fade show d-block" tabIndex="-1" style={{background: 'rgba(0,0,0,0.5)'}}>
          <div className="modal-dialog">
            <div className="modal-content border-0 shadow-lg">
              <form onSubmit={handleSave}>
                <div className="modal-header bg-primary text-white">
                  <h5 className="modal-title">{modalType === 'add' ? 'Add Place' : 'Edit Place'}</h5>
                  <button type="button" className="btn-close btn-close-white" aria-label="Close" onClick={() => setShowModal(false)}></button>
                </div>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Name</label>
                    <input className="form-control" value={current.name} onChange={e => setCurrent({...current, name: e.target.value})} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Image URL</label>
                    <input className="form-control" value={current.img} onChange={e => setCurrent({...current, img: e.target.value})} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Description</label>
                    <textarea className="form-control" value={current.desc} onChange={e => setCurrent({...current, desc: e.target.value})} rows={3} required />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary">Save</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const Admin = () => {
  const [tab, setTab] = useState('places');
  return (
    <div>
      <h2 className="mb-4 fw-bold text-primary">Admin Dashboard</h2>
      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button className={`nav-link${tab === 'places' ? ' active' : ''}`} onClick={() => setTab('places')}>Places</button>
        </li>
        <li className="nav-item">
          <button className={`nav-link${tab === 'users' ? ' active' : ''}`} onClick={() => setTab('users')}>Users</button>
        </li>
        <li className="nav-item">
          <button className={`nav-link${tab === 'bookings' ? ' active' : ''}`} onClick={() => setTab('bookings')}>Bookings</button>
        </li>
      </ul>
      <div className="card shadow-sm p-4 border-0">
        {tab === 'places' && <ManagePlaces />}
        {tab === 'users' && (
          <div>
            <h5 className="fw-bold mb-3 text-primary">Manage Users</h5>
            <div className="alert alert-info">User management features coming soon!</div>
          </div>
        )}
        {tab === 'bookings' && (
          <div>
            <h5 className="fw-bold mb-3 text-primary">Manage Bookings</h5>
            <div className="alert alert-info">Booking management features coming soon!</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
