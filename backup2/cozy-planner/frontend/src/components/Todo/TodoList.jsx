import React, { useEffect, useMemo, useState } from 'react';
import { createTask, deleteTask, listTasks, updateTask } from '../../services/taskService.js';
import './Todo.css';

export default function TodoList() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [newTask, setNewTask] = useState('');

  const [editingId, setEditingId] = useState(null);
  const [editingValue, setEditingValue] = useState('');

  const refresh = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await listTasks();
      // backend skeleton returns 501 json; but for real API it should be an array
      const arr = Array.isArray(res) ? res : (res?.data || []);
      setTasks(arr);
    } catch (e) {
      setError(e?.message || 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  const normalizedTasks = useMemo(() => {
    // support various shapes
    return tasks.map((t) => ({
      id: t.id ?? t._id ?? t.task_id,
      task: t.task ?? t.title ?? t.text,
      status: t.status ?? t.done ?? false
    }));
  }, [tasks]);

  const onAdd = async () => {
    const value = newTask.trim();
    if (!value) return;

    setError('');
    try {
      await createTask({ task: value, status: 0 });
      setNewTask('');
      await refresh();
    } catch (e) {
      setError(e?.message || 'Failed to add task');
    }
  };

  const onStartEdit = (t) => {
    setEditingId(t.id);
    setEditingValue(t.task || '');
  };

  const onCancelEdit = () => {
    setEditingId(null);
    setEditingValue('');
  };

  const onSaveEdit = async (id) => {
    const value = editingValue.trim();
    if (!value) return;

    setError('');
    try {
      await updateTask(id, { task: value, status: 0 });
      onCancelEdit();
      await refresh();
    } catch (e) {
      setError(e?.message || 'Failed to update task');
    }
  };

  const onDelete = async (id) => {
    setError('');
    try {
      await deleteTask(id);
      await refresh();
    } catch (e) {
      setError(e?.message || 'Failed to delete task');
    }
  };

  return (
    <div className="todoPage">
      <div className="todoHeader">
        <h2>My Tasks</h2>
      </div>

      <div className="todoAddRow">
        <input
          className="todoInput"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add a task..."
          onKeyDown={(e) => {
            if (e.key === 'Enter') onAdd();
          }}
        />
        <button className="todoButton" onClick={onAdd} disabled={loading}>
          Add
        </button>
      </div>

      {error && <div className="todoError">{error}</div>}
      {loading && <div className="todoLoading">Loading...</div>}

      {!loading && !error && normalizedTasks.length === 0 && (
        <div className="todoEmpty">No tasks yet.</div>
      )}

      {!loading && !error && normalizedTasks.length > 0 && (
        <ul className="todoList">
          {normalizedTasks.map((t) => (
            <li key={t.id ?? t.task} className="todoItem">
              <div className="todoItemMain">
                {editingId === t.id ? (
                  <input
                    className="todoEditInput"
                    value={editingValue}
                    onChange={(e) => setEditingValue(e.target.value)}
                  />
                ) : (
                  <span className="todoText">{t.task}</span>
                )}
              </div>

              <div className="todoItemActions">
                {editingId === t.id ? (
                  <>
                    <button className="todoButton todoButtonSmall" onClick={() => onSaveEdit(t.id)}>
                      Save
                    </button>
                    <button className="todoButton todoButtonSmall todoButtonGhost" onClick={onCancelEdit}>
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button className="todoButton todoButtonSmall" onClick={() => onStartEdit(t)}>
                      Edit
                    </button>
                    <button
                      className="todoButton todoButtonSmall todoButtonGhost"
                      onClick={() => onDelete(t.id)}
                    >
                      Delete
                    </button>
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

