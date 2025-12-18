import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaTimes, FaPlus, FaList, FaAlignLeft, FaClock } from 'react-icons/fa';
import { v4 as uuidv4 } from 'uuid';

const RESULTS = [
    { color: 'yellow', hex: '#fff740' },
    { color: 'pink', hex: '#ff7eb9' },
    { color: 'cyan', hex: '#7afcff' },
    { color: 'green', hex: '#feff9c' },
    { color: 'purple', hex: '#e0a6ff' },
];

const CreateTaskModal = ({ onClose, onAdd }) => {
    const [title, setTitle] = useState('');
    const [type, setType] = useState('text'); // 'text' or 'checklist'
    const [description, setDescription] = useState('');
    const [checklistItems, setChecklistItems] = useState([{ id: uuidv4(), text: '', done: false }]);
    const [selectedColor, setSelectedColor] = useState('yellow');
    const [time, setTime] = useState('');

    const handleAddChecklistItem = () => {
        setChecklistItems([...checklistItems, { id: uuidv4(), text: '', done: false }]);
    };

    const updateChecklistItem = (id, text) => {
        setChecklistItems(checklistItems.map(item => item.id === id ? { ...item, text } : item));
    };

    const removeChecklistItem = (id) => {
        if (checklistItems.length > 1) {
            setChecklistItems(checklistItems.filter(item => item.id !== id));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        const newTask = {
            id: uuidv4(),
            title,
            type,
            description: type === 'text' ? description : '',
            checklist: type === 'checklist' ? checklistItems.filter(i => i.text.trim()) : [],
            color: selectedColor,
            time: time, // "HH:mm" format
            rotation: Math.random() * 6 - 3, // Random rotation -3 to 3
            createdAt: Date.now(),
            completed: false, // For whole task
        };

        onAdd(newTask);
        onClose();
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
                position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(5px)',
                zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}
            onClick={onClose}
        >
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                style={{
                    backgroundColor: '#2a2a2a', width: '90%', maxWidth: '500px',
                    padding: '30px', borderRadius: '20px',
                    boxShadow: '0 20px 50px rgba(0,0,0,0.5)', border: '1px solid #444',
                    color: 'white'
                }}
                onClick={e => e.stopPropagation()}
            >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                    <h2>Create New Note</h2>
                    <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#aaa', fontSize: '1.5rem', cursor: 'pointer' }}><FaTimes /></button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '20px' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.9rem', color: '#aaa' }}>Title</label>
                        <input
                            className="handwritten"
                            autoFocus
                            value={title}
                            onChange={e => setTitle(e.target.value)}
                            placeholder="What needs to be done?"
                            style={{
                                width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #444',
                                backgroundColor: '#333', color: 'white', fontSize: '1.2rem'
                            }}
                        />
                    </div>

                    <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
                        <button type="button" onClick={() => setType('text')} style={{
                            flex: 1, padding: '10px', borderRadius: '5px', border: 'none', cursor: 'pointer',
                            backgroundColor: type === 'text' ? '#555' : '#333', color: 'white',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
                        }}>
                            <FaAlignLeft /> Text
                        </button>
                        <button type="button" onClick={() => setType('checklist')} style={{
                            flex: 1, padding: '10px', borderRadius: '5px', border: 'none', cursor: 'pointer',
                            backgroundColor: type === 'checklist' ? '#555' : '#333', color: 'white',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
                        }}>
                            <FaList /> Checklist
                        </button>
                    </div>

                    <div style={{ marginBottom: '20px', maxHeight: '200px', overflowY: 'auto' }}>
                        {type === 'text' ? (
                            <textarea
                                value={description}
                                onChange={e => setDescription(e.target.value)}
                                placeholder="Add details..."
                                style={{
                                    width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #444',
                                    backgroundColor: '#333', color: 'white', minHeight: '100px', fontFamily: 'inherit'
                                }}
                            />
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                {checklistItems.map((item, index) => (
                                    <div key={item.id} style={{ display: 'flex', gap: '10px' }}>
                                        <input
                                            type="text"
                                            value={item.text}
                                            onChange={(e) => updateChecklistItem(item.id, e.target.value)}
                                            placeholder={`Item ${index + 1}`}
                                            style={{ flex: 1, padding: '8px', borderRadius: '5px', border: '1px solid #444', backgroundColor: '#333', color: 'white' }}
                                        />
                                        <button type="button" onClick={() => removeChecklistItem(item.id)} style={{ color: '#ff4b4b', background: 'none', border: 'none', cursor: 'pointer' }}><FaTimes /></button>
                                    </div>
                                ))}
                                <button type="button" onClick={handleAddChecklistItem} style={{
                                    padding: '8px', borderRadius: '5px', border: '1px dashed #555', cursor: 'pointer',
                                    backgroundColor: 'transparent', color: '#aaa', marginTop: '5px'
                                }}>
                                    + Add Item
                                </button>
                            </div>
                        )}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.9rem', color: '#aaa' }}>Color</label>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                {RESULTS.map(c => (
                                    <div
                                        key={c.color}
                                        onClick={() => setSelectedColor(c.color)}
                                        style={{
                                            width: '30px', height: '30px', borderRadius: '50%', backgroundColor: c.hex,
                                            cursor: 'pointer', border: selectedColor === c.color ? '3px solid white' : 'none',
                                            boxShadow: selectedColor === c.color ? '0 0 10px white' : 'none'
                                        }}
                                    />
                                ))}
                            </div>
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.9rem', color: '#aaa' }}>Reminder (Optional)</label>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: '#333', padding: '5px 10px', borderRadius: '5px' }}>
                                <FaClock color="#aaa" />
                                <input
                                    type="time"
                                    value={time}
                                    onChange={e => setTime(e.target.value)}
                                    style={{ background: 'none', border: 'none', color: 'white', fontFamily: 'inherit' }}
                                />
                            </div>
                        </div>
                    </div>

                    <button type="submit" style={{
                        width: '100%', padding: '15px', borderRadius: '10px', border: 'none', cursor: 'pointer',
                        backgroundColor: '#7afcff', color: '#222', fontSize: '1.2rem', fontWeight: 'bold'
                    }}>
                        Create Note
                    </button>
                </form>
            </motion.div>
        </motion.div>
    );
};

export default CreateTaskModal;
