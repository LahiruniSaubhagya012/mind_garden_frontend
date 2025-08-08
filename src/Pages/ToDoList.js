import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from '../Component/Navbar';
import './todolist.css';
import background from '../assets/bg.jpg';

function ToDoList() {
  const [groups, setGroups] = useState([]);
  const [groupTitle, setGroupTitle] = useState('');
  const [taskInputs, setTaskInputs] = useState([{ task: '', dueDate: '' }]);

  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!token) return;
    fetchGroups();
  }, []);

  const fetchGroups = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/todogroup', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setGroups(res.data);
    } catch (err) {
      console.error('Error fetching groups:', err);
    }
  };

  const addTaskRow = () => {
    setTaskInputs([...taskInputs, { task: '', dueDate: '' }]);
  };

  const handleTaskInputChange = (index, field, value) => {
    const updated = [...taskInputs];
    updated[index][field] = value;
    setTaskInputs(updated);
  };

  const addGroup = async () => {
    const tasks = taskInputs.filter((t) => t.task.trim() !== '');
    if (!groupTitle.trim() || tasks.length === 0) return;

    try {
      await axios.post(
        'http://localhost:5000/api/todogroup',
        { title: groupTitle, tasks },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setGroupTitle('');
      setTaskInputs([{ task: '', dueDate: '' }]);
      fetchGroups();
    } catch (err) {
      console.error('Error adding group:', err.response?.data || err.message);
    }
  };

  const toggleGroupStatus = async (groupId, allCompleted) => {
    try {
      await axios.put(
        `http://localhost:5000/api/todogroup/${groupId}`,
        { completed: !allCompleted },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchGroups();
    } catch (err) {
      console.error('Error updating group status:', err);
    }
  };

  const deleteGroup = async (groupId) => {
    try {
      await axios.delete(`http://localhost:5000/api/todogroup/${groupId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setGroups((prev) => prev.filter((g) => g._id !== groupId));
    } catch (err) {
      console.error('Error deleting group:', err);
    }
  };

  const backgroundStyle = {
    backgroundImage: `url(${background})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed',
    minHeight: '100vh',
  };

  return (
    <div style={backgroundStyle}>
      <Navbar />
      <div className="todo-page">
        <h2>My Task Groups</h2>

        <div className="todo-inputs">
          <input
            type="text"
            placeholder="Group title..."
            value={groupTitle}
            onChange={(e) => setGroupTitle(e.target.value)}
          />
          {taskInputs.map((task, index) => (
            <div key={index} className="task-row">
              <input
                type="text"
                placeholder={`Task ${index + 1}`}
                value={task.task}
                onChange={(e) =>
                  handleTaskInputChange(index, 'task', e.target.value)
                }
              />
              <input
                type="date"
                value={task.dueDate}
                onChange={(e) =>
                  handleTaskInputChange(index, 'dueDate', e.target.value)
                }
              />
            </div>
          ))}
          <button onClick={addTaskRow}>+ Add Another Task</button>
          <button onClick={addGroup}>Save Task Group</button>
        </div>

        <div>
  <div className="paper-style-container">

    {groups.map((group) => (
      <div className="group-block" key={group._id}>
        <h2 className="group-title">
            {group.title}
            <button
                className="delete-btn"
                onClick={() => deleteGroup(group._id)}
                title="Delete group"
              >
              🗑
            </button>
            </h2>
        <ul className="lined-list">
          {group.tasks.map((t, i) => (
            <li key={i}>
              <label>
                <input type="checkbox" checked={t.completed} readOnly />
                <span className="task-line">{t.task}</span>
              </label>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
</div>

      </div>
    </div>
  );
}

export default ToDoList;
