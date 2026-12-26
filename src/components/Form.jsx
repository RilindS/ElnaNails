import { useState } from 'react'
import { biz } from '../data/config'

// Each valid submission is emailed through Web3Forms.
export default function Form({ fields, initial = {}, button, done, subject }) {
  const [v, setV] = useState(initial), [err, setErr] = useState({}), [sent, setSent] = useState(false)
  const [busy, setBusy] = useState(false), [fail, setFail] = useState('')
  const now = new Date(), today = new Date(now - now.getTimezoneOffset() * 6e4).toISOString().slice(0, 10)
  async function onSubmit(e) {
    e.preventDefault()
    const x = {}
    fields.forEach(([k, label, type, optional]) => {
      const s = (v[k] || '').trim()
      if (!s && !optional) x[k] = `Enter ${label.toLowerCase()}`
      else if (type === 'email' && s && !/^\S+@\S+\.\S+$/.test(s)) x[k] = 'Enter a valid email, like name@site.com'
      else if (type === 'tel' && s && !/^\+?[\d\s()-]{7,}$/.test(s)) x[k] = 'Enter a valid phone number'
      else if (type === 'date' && s && s < today) x[k] = 'Choose today or a later date'
    })
    setErr(x); setFail('')
    if (Object.keys(x).length || busy) return
    if (!biz.web3formsKey) return setFail('Online sending is not set up yet. Please call or email us.')
    setBusy(true)
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...v, access_key: biz.web3formsKey, from_name: 'ElnaNails website', subject: v.subject ? `${subject}: ${v.subject}` : subject }),
      })
      if (!(await res.json()).success) throw new Error()
      setV(initial); setSent(true)
    } catch {
      setFail('Your message was not sent. Try again, or call or email us.')
    } finally { setBusy(false) }
  }
  if (sent) return <div className="success" role="status"><h3>Sent</h3><p>{done}</p><button className="btn ghost" onClick={() => setSent(false)}>Send another</button></div>
  return <form onSubmit={onSubmit} noValidate>
    {fields.map(([k, label, type, optional, options]) => {
      const p = { id: k, value: v[k] || '', onChange: e => setV({ ...v, [k]: e.target.value }), 'aria-invalid': !!err[k] }
      return <label key={k} htmlFor={k}>{label}{optional && ' (optional)'}
        {options ? <select {...p}><option value="">Choose one</option>{options.map(o => <option key={o}>{o}</option>)}</select>
          : type === 'area' ? <textarea rows="4" {...p} /> : <input type={type} min={type === 'date' ? today : undefined} {...p} />}
        {err[k] && <small role="alert">{err[k]}</small>}
      </label>
    })}
    {fail && <small role="alert">{fail}</small>}
    <button className="btn" disabled={busy}>{busy ? 'Sending…' : button}</button>
  </form>
}
