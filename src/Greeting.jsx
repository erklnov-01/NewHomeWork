import React, { useState } from 'react';
import './App.css';

function Greeting(props) {
    const [task, setTask] = useState('');
    const [tasks, setTasks] = useState([]);

    const styles = {
        page: {
            display: 'flex',
            justifyContent: 'center',
            backgroundColor: '#eef2ff',
            padding: '24px',
            borderRadius:'20px',
        },
        card: {
            width: '500px',
            maxWidth: '520px',
            backgroundColor: '#ffffff',
            borderRadius: '24px',
            padding: '32px',
        },
        title: {
            margin: 0,
            color: '#111827',
        },
        subtitle: {
            margin: 0,
            marginBottom: '24px',
            color: '#4b5563',
            fontSize: '1rem',
            lineHeight: 1.5,
        },
        inputRow: {
            display: 'grid',
            gridTemplateColumns: '1fr auto',
            gap: '14px',
            marginBottom: '20px',
        },
        input: {
            width: '380px',
            padding: '14px 16px',
            borderRadius: '14px',
            border: '1px solid #d1d5db',
            color: '#111827',
            outline: 'none',
        },
        button: {
            padding: '14px 20px',
            borderRadius: '14px',
            border: 'none',
            backgroundColor: '#4f46e5',
            color: '#ffffff',
            cursor: 'pointer',
        },
        list: {
            listStyle: 'none',
            padding: 0,
            margin: 0,
            display: 'grid',
            gap: '12px',
        },
        listItem: {
            backgroundColor: '#f8fafc',
            borderRadius: '16px',
            padding: '14px 18px',
            color: '#1f2937',
        },
    };

    function handleAddTask() {
        if (!task.trim()) return;
        setTasks(prevTasks => [...prevTasks, task.trim()]);
        setTask('');
    }

    function handleEnterKey(event) {
        if (event.key === 'Enter') {
            handleAddTask();
        }
    }

    return (
        <div style={styles.page}>
            <div style={styles.card}>
                <h1 style={styles.title}>{props.name}</h1>
                <div style={styles.inputRow}>
                    <input
                        type="text"
                        value={task}
                        onChange={e => setTask(e.target.value)}
                        onKeyDown={handleEnterKey}
                        placeholder="Add a task"
                        style={styles.input}
                    />
                    <button style={styles.button} onClick={handleAddTask}>
                        Add
                    </button>
                </div>
                <ul style={styles.list}>
                    {tasks.map((item, index) => (
                        <li key={index} style={styles.listItem}>
                            {item}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default Greeting;