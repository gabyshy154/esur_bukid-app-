// pages/HelpBoard.jsx
import React, { useState } from 'react'
import { useLang } from '../context/LanguageContext'
import { useLocalStorage } from '../hooks/useWeather'
import { SAMPLE_HELP_POSTS } from '../utils/data'
import {
  PageBanner, Card, Button, Badge, SectionTitle,
  Label, Input, Textarea, Select, FormGroup, useToast, Toast,
} from '../components/UI'

const HELP_TYPES_EN  = ['Harvesting', 'Planting', 'Weeding', 'Coconut Work', 'Other']
const HELP_TYPE_KEYS = ['help_harvest', 'help_planting', 'help_weeding', 'help_coconut', 'help_other']

const AVATAR_COLORS = [
  '#2d8c4e', '#1a6fa3', '#c47d0e', '#8b4e2d', '#5a4ea8',
  '#2e8c8c', '#a84e4e', '#4e8c2d',
]

function avatarColor(name) {
  let hash = 0
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash)
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length]
}

function initials(name) {
  return (name || '?').split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
}

export default function HelpBoard() {
  const { t } = useLang()
  const [stored, setStored] = useLocalStorage('bukid_help', [])
  const [name,    setName]    = useState('')
  const [type,    setType]    = useState('Harvesting')
  const [message, setMessage] = useState('')
  const [contact, setContact] = useState('')
  const { msg, showToast } = useToast()

  // Merge user posts + sample posts (user posts appear first)
  const allPosts = [...stored, ...SAMPLE_HELP_POSTS]

  const submit = () => {
    if (!name.trim())    { showToast(t('help_err_name')); return }
    if (!message.trim()) { showToast(t('help_err_msg'));  return }

    const post = {
      id: 'post_' + Date.now(),
      name: name.trim(),
      avatar: initials(name),
      type,
      message: message.trim(),
      contact: contact.trim(),
      time: new Date().toLocaleString('en-PH', { dateStyle: 'medium', timeStyle: 'short' }),
      isSample: false,
    }

    setStored([post, ...stored])
    setName(''); setMessage(''); setContact('')
    showToast(t('help_posted'))
  }

  const removePost = (id) => {
    setStored(stored.filter(p => p.id !== id))
  }

  return (
    <div className="animate-in" style={{ maxWidth: 700 }}>
      <PageBanner icon="🤝" title={t('help_title')} subtitle={t('help_sub')} />

      {/* Post form */}
      <Card style={{ padding: 22, marginBottom: 26 }}>
        <SectionTitle style={{ fontSize: 15, marginBottom: 16 }}>{t('help_post_label')}</SectionTitle>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <FormGroup style={{ marginBottom: 0 }}>
            <Label htmlFor="post-name">Your Name</Label>
            <Input
              id="post-name"
              value={name}
              onChange={setName}
              placeholder={t('help_name_ph')}
              maxLength={40}
            />
          </FormGroup>

          <FormGroup style={{ marginBottom: 0 }}>
            <Label htmlFor="post-type">{t('help_type_label')}</Label>
            <Select id="post-type" value={type} onChange={setType}>
              {HELP_TYPES_EN.map((v, i) => (
                <option key={v} value={v}>{t(HELP_TYPE_KEYS[i])}</option>
              ))}
            </Select>
          </FormGroup>
        </div>

        <FormGroup style={{ marginTop: 14 }}>
          <Label htmlFor="post-msg">{t('help_msg_label')}</Label>
          <Textarea
            id="post-msg"
            value={message}
            onChange={setMessage}
            placeholder={t('help_msg_ph')}
            rows={3}
            maxLength={300}
          />
        </FormGroup>

        <FormGroup>
          <Label htmlFor="post-contact">{t('help_contact_ph')}</Label>
          <Input
            id="post-contact"
            type="tel"
            value={contact}
            onChange={setContact}
            placeholder="e.g. 0917-123-4567"
            maxLength={20}
          />
        </FormGroup>

        <Button onClick={submit} fullWidth size="lg">
          {t('help_post_btn')}
        </Button>
      </Card>

      {/* Posts list */}
      <SectionTitle>{t('help_recent')} ({allPosts.length})</SectionTitle>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {allPosts.map(post => (
          <HelpPostCard
            key={post.id}
            post={post}
            onDelete={!post.isSample ? removePost : undefined}
            t={t}
          />
        ))}
      </div>

      <Toast msg={msg} />
    </div>
  )
}

function HelpPostCard({ post, onDelete, t }) {
  const [showContact, setShowContact] = useState(false)
  const color = avatarColor(post.name)

  const typeKeyMap = {
    'Harvesting':   'help_harvest',
    'Planting':     'help_planting',
    'Weeding':      'help_weeding',
    'Coconut Work': 'help_coconut',
    'Other':        'help_other',
  }
  const typeLabel = t(typeKeyMap[post.type] || 'help_other')

  return (
    <Card style={{
      padding: 0,
      overflow: 'hidden',
      borderLeft: '4px solid var(--amber-500)',
    }}>
      {/* Header */}
      <div style={{
        padding: '14px 18px 12px',
        display: 'flex', alignItems: 'center', gap: 12,
        borderBottom: '1.5px solid var(--border)',
      }}>
        {/* Avatar */}
        <div style={{
          width: 40, height: 40, borderRadius: '50%',
          background: color, color: '#fff',
          fontSize: 14, fontWeight: 700,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}>
          {post.avatar}
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)' }}>{post.name}</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>🕐 {post.time}</div>
        </div>

        <Badge color="amber">{typeLabel}</Badge>

        {onDelete && (
          <button
            onClick={() => onDelete(post.id)}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: 'var(--text-muted)', fontSize: 16, padding: 4,
              borderRadius: 'var(--r-sm)',
            }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--red-600)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
          >
            🗑
          </button>
        )}
      </div>

      {/* Message */}
      <div style={{ padding: '12px 18px' }}>
        <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
          {post.message}
        </p>
      </div>

      {/* Footer */}
      {post.contact && (
        <div style={{
          padding: '10px 18px 14px',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          {showContact ? (
            <div style={{
              display: 'flex', alignItems: 'center', gap: 10,
              background: 'var(--green-50)',
              border: '1.5px solid var(--green-200)',
              borderRadius: 'var(--r-md)',
              padding: '8px 14px',
              flex: 1,
            }}>
              <span style={{ fontSize: 18 }}>📞</span>
              <div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>{t('help_contact_show')}</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--green-800)' }}>{post.contact}</div>
              </div>
              <button
                onClick={() => setShowContact(false)}
                style={{ marginLeft: 'auto', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: 18 }}
              >×</button>
            </div>
          ) : (
            <Button variant="secondary" size="sm" onClick={() => setShowContact(true)}>
              📞 {t('contact')}
            </Button>
          )}
        </div>
      )}
    </Card>
  )
}
