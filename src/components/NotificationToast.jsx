import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBell } from 'react-icons/fa';

const NotificationToast = ({ message, onClose }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 5000);
        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <motion.div
            initial={{ opacity: 0, y: -50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -20, x: '-50%' }}
            style={{
                position: 'fixed',
                top: '20px',
                left: '50%',
                zIndex: 1000,
                backgroundColor: '#fff',
                color: '#333',
                padding: '15px 25px',
                borderRadius: '50px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                minWidth: '300px',
                border: '1px solid #eee'
            }}
        >
            <div style={{
                backgroundColor: '#ff4b4b',
                color: 'white',
                padding: '8px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                <FaBell />
            </div>
            <div>
                <h4 style={{ margin: 0, fontSize: '1rem' }}>Reminder!</h4>
                <p style={{ margin: 0, fontSize: '0.9rem', color: '#666' }}>{message}</p>
            </div>
        </motion.div>
    );
};

export default NotificationToast;
