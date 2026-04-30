// pages/Tasks.jsx
import React, { useState } from 'react'
import { useLang } from '../context/LanguageContext'
import { useLocalStorage } from '../hooks/useWeather'
import { TASK_TYPES, TASK_COLORS } from '../utils/data'
import {
  PageBanner, Card, Button, Badge, SectionTitle,
  Label, Input, Select, FormGroup, EmptyState, useToast, Toast,
} from '../components/UI'

export default function Tasks() {
  const { t } = useLang()
  const [tasks, setTasks] = useLocalStorage('bukid_tasks', [])
  const [name, setName]   = useState('')
  const [type, setType]   = useState('plant')
  const [date, setDate]   = useState('')
  const { msg, showToast } = useToast()

  const active = tasks.filter(t => !t.done)
  const done   = tasks.filter(t => t.done)

  const addTask = () => {
    if (!name.trim()) { showToast(t('tasks_err_name')); return }
    const next = [
      { id: 'task_' + Date.now(), name: name.trim(), type, date, done: false },
      ...tasks,
    ]
    setTasks(next)
    setName('')
    setDate('')
    showToast(t('tasks_added'))
  }

  const toggle = (id) => {
    setTasks(tasks.map(tk => tk.id === id ? { ...tk, done: !tk.done } : tk))
  }

  const remove = (id) => {
    setTasks(tasks.filter(tk => tk.id !== id))
    showToast(t('tasks_deleted'))
  }

  return (
    <div className="animate-in" style={{ maxWidth: 700 }}>
      <PageBanner icon="📋" title={t('tasks_title')} subtitle={t('tasks_sub')} />

      {/* Add form */}
      <Card style={{ padding: 22, marginBottom: 26 }}>
        <SectionTitle style={{ fontSize: 15, marginBottom: 16 }}>{t('tasks_add_label')}</SectionTitle>

        <FormGroup>
          <Label htmlFor="task-name">{t('tasks_title').split(' ')[0]} Name</Label>
          <Input
            id="task-name"
            value={name}
            onChange={setName}
            placeholder={t('tasks_name_ph')}
            maxLength={80}
          />
        </FormGroup>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 16 }}>
          <FormGroup style={{ marginBottom: 0 }}>
            <Label htmlFor="task-type">{t('tasks_type')}</Label>
            <Select id="task-type" value={type} onChange={setType}>
              {TASK_TYPES.map(tt => (
                <option key={tt.value} value={tt.value}>{t(tt.labelKey)}</option>
              ))}
            </Select>
          </FormGroup>

          <FormGroup style={{ marginBottom: 0 }}>
            <Label htmlFor="task-date">{t('tasks_date')}</Label>
            <Input
              id="task-date"
              type="date"
              value={date}
              onChange={setDate}
            />
          </FormGroup>
        </div>

        <Button onClick={addTask} fullWidth size="lg">
          {t('tasks_add_btn')}
        </Button>
      </Card>

      {/* Active tasks */}
      <SectionTitle>{t('tasks_active')} ({active.length})</SectionTitle>

      {active.length === 0 ? (
        <EmptyState icon="✅" title={t('tasks_empty')} subtitle={t('tasks_empty_sub')} />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 28 }}>
          {active.map(task => (
            <TaskItem key={task.id} task={task} onToggle={toggle} onDelete={remove} t={t} />
          ))}
        </div>
      )}

      {/* Done tasks */}
      {done.length > 0 && (
        <>
          <SectionTitle style={{ marginTop: 8 }}>{t('tasks_done')} ({done.length})</SectionTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {done.map(task => (
              <TaskItem key={task.id} task={task} onToggle={toggle} onDelete={remove} t={t} isDone />
            ))}
          </div>
        </>
      )}

      <Toast msg={msg} />
    </div>
  )
}

function TaskItem({ task, onToggle, onDelete, t, isDone }) {
  const typeColor = TASK_COLORS[task.type] || '#9ca3af'
  const typeLabel = t(TASK_TYPES.find(tt => tt.value === task.type)?.labelKey || 'task_other')

  return (
    <Card style={{
      padding: '14px 18px',
      display: 'flex', alignItems: 'center', gap: 14,
      opacity: isDone ? 0.6 : 1,
      borderLeft: `4px solid ${typeColor}`,
      transition: 'opacity 0.2s',
    }}>
      {/* Checkbox */}
      <button
        onClick={() => onToggle(task.id)}
        style={{
          width: 28, height: 28, borderRadius: '50%',
          border: `2px solid ${isDone ? typeColor : 'var(--border-strong)'}`,
          background: isDone ? typeColor : 'var(--white)',
          cursor: 'pointer', flexShrink: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 14, color: '#fff',
          transition: 'all 0.15s',
        }}
      >
        {isDone ? '✓' : ''}
      </button>

      {/* Content */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontSize: 16, fontWeight: 600,
          color: 'var(--text-primary)',
          textDecoration: isDone ? 'line-through' : 'none',
          overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
        }}>
          {task.name}
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 4, alignItems: 'center', flexWrap: 'wrap' }}>
          <Badge color="green" style={{ fontSize: 11 }}>{typeLabel}</Badge>
          {task.date && (
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>📅 {task.date}</span>
          )}
        </div>
      </div>

      {/* Delete */}
      <button
        onClick={() => onDelete(task.id)}
        title={t('delete')}
        style={{
          background: 'none', border: 'none', cursor: 'pointer',
          color: 'var(--text-muted)', fontSize: 18, padding: 4,
          borderRadius: 'var(--r-sm)', flexShrink: 0,
          transition: 'color 0.15s',
        }}
        onMouseEnter={e => e.currentTarget.style.color = 'var(--red-600)'}
        onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
      >
        🗑
      </button>
    </Card>
  )
}
