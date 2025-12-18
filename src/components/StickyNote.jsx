import React from 'react';
import { motion } from 'framer-motion';
import { FaCheck, FaTrash, FaClock, FaRegSquare, FaRegCheckSquare } from 'react-icons/fa';

const StickyNote = ({ task, onComplete, onDelete, onUpdateChecklist, isOverdue }) => {
    const colors = {
        yellow: 'var(--note-yellow)',
        pink: 'var(--note-pink)',
        cyan: 'var(--note-cyan)',
        green: 'var(--note-green)',
        purple: 'var(--note-purple)',
    };

    const bgColor = colors[task.color] || colors.yellow;
    const textColor = '#222';

    // Calculate check progress
    const progress = task.type === 'checklist'
        ? Math.round((task.checklist.filter(i => i.done).length / task.checklist.length) * 100) || 0
        : 0;

    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
                opacity: 1,
                scale: 1,
                boxShadow: isOverdue ? '0 0 20px rgba(255, 75, 75, 0.8)' : '5px 5px 15px rgba(0,0,0,0.2)'
            }}
            exit={{ opacity: 0, scale: 0.5 }}
            whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
            style={{
                backgroundColor: bgColor,
                color: textColor,
                width: '280px',
                minHeight: '280px',
                padding: '20px',
                borderRadius: '2px 2px 15px 2px',
                boxShadow: '5px 5px 15px rgba(0,0,0,0.2)',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transform: `rotate(${task.rotation}deg)`,
            }}
            className="sticky-note"
        >
            <div className="handwritten" style={{ fontSize: '1.4rem', fontWeight: 'bold', marginBottom: '10px', textDecoration: task.completed ? 'line-through' : 'none' }}>
                {task.title}
            </div>

            <div className="handwritten" style={{ flexGrow: 1, fontSize: '1.1rem', lineHeight: '1.4', overflowY: 'auto', maxHeight: '200px' }}>
                {task.type === 'text' ? (
                    <p>{task.description}</p>
                ) : (
                    <ul style={{ listStyle: 'none' }}>
                        {task.checklist.map((item) => (
                            <li key={item.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '5px', cursor: 'pointer' }} onClick={() => onUpdateChecklist(task.id, item.id)}>
                                {item.done ? <FaRegCheckSquare /> : <FaRegSquare />}
                                <span style={{ textDecoration: item.done ? 'line-through' : 'none', opacity: item.done ? 0.6 : 1 }}>{item.text}</span>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            {task.type === 'checklist' && (
                <div style={{ height: '4px', background: 'rgba(0,0,0,0.1)', margin: '10px 0', borderRadius: '2px', overflow: 'hidden' }}>
                    <div style={{ width: `${progress}%`, height: '100%', background: '#222', transition: 'width 0.3s ease' }}></div>
                </div>
            )}

            <div style={{ marginTop: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.9rem', opacity: 0.8, color: isOverdue ? '#d32f2f' : 'inherit', fontWeight: isOverdue ? 'bold' : 'normal' }}>
                    {task.time && <><FaClock /> <span>{task.time}</span></>}
                    {isOverdue && <span>OVERDUE!</span>}
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => onComplete(task.id)}
                        style={{ background: 'none', border: '2px solid #222', borderRadius: '50%', padding: '5px', cursor: 'pointer', color: '#222' }}>
                        <FaCheck />
                    </motion.button>
                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => onDelete(task.id)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#d32f2f', fontSize: '1.1rem' }}>
                        <FaTrash />
                    </motion.button>
                </div>
            </div>
        </motion.div>
    );
};


export default StickyNote;
