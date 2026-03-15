import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'

export default function AuthPage() {
  const nav = useNavigate()
  const { doLogin, doRegister, loginUser, toast, t } = useApp()
  const [tab, setTab] = useState('l')
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(false)
  const [lEmail, setLE] = useState('')
  const [lPass,  setLP] = useState('')
  const [rName,  setRN] = useState('')
  const [rPhone, setRPh] = useState('')
  const [rEmail, setRE] = useState('')
  const [rPass,  setRP] = useState('')

  async function onLogin(e) {
    e.preventDefault(); setErr('')
    if (!lEmail.trim()) { setErr(t('errEmail')); return }
    if (!lPass.trim())  { setErr(t('errPass'));  return }
    setLoading(true)
    try { await doLogin(lEmail.trim(), lPass); nav('/', { replace:true }) }
    catch(ex) { setErr(ex.message==='network' ? t('errNet') : t('errAuth')) }
    finally { setLoading(false) }
  }

  async function onReg(e) {
    e.preventDefault(); setErr('')
    if (!rName.trim())          { setErr(t('errName'));     return }
    if (!rEmail.includes('@'))  { setErr(t('errEmailFmt')); return }
    if (rPass.length < 6)       { setErr(t('errPassLen'));  return }
    setLoading(true)
    try { await doRegister(rName.trim(), rPhone.trim(), rEmail.trim(), rPass); nav('/', { replace:true }) }
    catch { setErr(t('errReg')) }
    finally { setLoading(false) }
  }

  function demo() {
    loginUser({ name:'Элдос', email:'eldoszusupov95@gmail.com', phone:'+996509134424', avatar:`https://api.dicebear.com/7.x/initials/svg?seed=Элдос`, id:'demo' })
    toast('👋 ' + t('welcome') + ' Элдос!')
    nav('/', { replace:true })
  }

  const inp = (v, set, type, ph, onEnter) => (
    <input value={v} onChange={e=>set(e.target.value)} type={type} placeholder={ph}
      onKeyDown={e=>e.key==='Enter'&&onEnter&&onEnter(e)}
      style={{ width:'100%', padding:'11px 12px 11px 40px', borderRadius:10, border:'1.5px solid var(--bd)', background:'var(--bg)', fontSize:14, color:'var(--ink)', outline:'none', transition:'border-color .18s' }}
      onFocus={e=>e.target.style.borderColor='var(--g)'}
      onBlur={e=>e.target.style.borderColor='var(--bd)'}
    />
  )
  const Row = ({ icon, children }) => (
    <div style={{ position:'relative', marginBottom:10 }}>
      <span style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', fontSize:15, pointerEvents:'none' }}>{icon}</span>
      {children}
    </div>
  )

  return (
    <div style={{ width:'100%', height:'100%', background:'linear-gradient(160deg,#16A34A,#15803D 45%,#14532D)', display:'flex', alignItems:'center', justifyContent:'center', padding:20, overflowY:'auto' }}>
      <div style={{ background:'var(--card)', borderRadius:28, padding:'26px 22px', width:'100%', maxWidth:360, boxShadow:'0 24px 60px rgba(0,0,0,.28)', animation:'popIn .5s cubic-bezier(.34,1.56,.64,1)' }}>

        {/* Logo */}
        <div style={{ textAlign:'center', marginBottom:4 }}>
          <div style={{ fontSize:30, fontWeight:900, color:'var(--g)' }}>{t('appName')}</div>
          <div style={{ fontSize:12, color:'var(--mu)', marginTop:2 }}>{t('appTag')}</div>
        </div>

        {/* Tabs */}
        <div style={{ display:'flex', background:'var(--bg)', borderRadius:50, padding:3, margin:'17px 0 14px', gap:3 }}>
          {[['l',t('login')],['r',t('register')]].map(([id,lbl]) => (
            <button key={id} onClick={()=>{setTab(id);setErr('')}} style={{ flex:1, padding:9, border:'none', cursor:'pointer', borderRadius:50, fontSize:13, fontWeight:800, transition:'all .2s', background:tab===id?'var(--g)':'transparent', color:tab===id?'#fff':'var(--mu)', boxShadow:tab===id?'0 3px 10px rgba(22,163,74,.4)':'none' }}>{lbl}</button>
          ))}
        </div>

        {/* Error */}
        {err && <div style={{ fontSize:12, color:'var(--r)', marginBottom:10, textAlign:'center', background:'#fef2f2', border:'1px solid #fecaca', borderRadius:8, padding:'8px 12px' }}>{err}</div>}

        {/* Login form */}
        {tab === 'l' && (
          <form onSubmit={onLogin}>
            <Row icon="📧">{inp(lEmail, setLE, 'email',    t('emailPh'))}</Row>
            <Row icon="🔒">{inp(lPass,  setLP, 'password', t('passPh'), onLogin)}</Row>
            <button type="submit" disabled={loading} style={gBtn}>
              {loading ? '⏳ ' + t('wait') : t('loginBtn')}
            </button>
            <div style={{ display:'flex', alignItems:'center', gap:10, margin:'12px 0', color:'var(--mu)', fontSize:12 }}>
              <div style={{ flex:1, height:1, background:'var(--bd)' }}/><span>же / или</span><div style={{ flex:1, height:1, background:'var(--bd)' }}/>
            </div>
            <button type="button" onClick={demo} style={oBtn}>{t('demoBtn')}</button>
          </form>
        )}

        {/* Register form */}
        {tab === 'r' && (
          <form onSubmit={onReg}>
            <Row icon="👤">{inp(rName, setRN, 'text', t('namePh'))}</Row>
            <div style={{ display:'flex', gap:8, marginBottom:10 }}>
              <div style={{ background:'var(--bg)', border:'1.5px solid var(--bd)', borderRadius:10, padding:'11px 12px', fontSize:12, fontWeight:700, display:'flex', alignItems:'center', gap:4, height:46, flexShrink:0 }}>🇰🇬 +996</div>
              <div style={{ position:'relative', flex:1 }}>
                <span style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', fontSize:15, pointerEvents:'none' }}>📱</span>
                <input value={rPhone} onChange={e=>setRPh(e.target.value)} type="tel" placeholder={t('phonePh')} style={{ width:'100%', padding:'11px 12px 11px 40px', borderRadius:10, border:'1.5px solid var(--bd)', background:'var(--bg)', fontSize:14, color:'var(--ink)', outline:'none' }} onFocus={e=>e.target.style.borderColor='var(--g)'} onBlur={e=>e.target.style.borderColor='var(--bd)'}/>
              </div>
            </div>
            <Row icon="📧">{inp(rEmail, setRE, 'email',    t('emailOpt'))}</Row>
            <Row icon="🔒">{inp(rPass,  setRP, 'password', t('passPh')+' (мин. 6)', onReg)}</Row>
            <button type="submit" disabled={loading} style={gBtn}>
              {loading ? '⏳ ' + t('wait') : t('regBtn')}
            </button>
          </form>
        )}

        <div style={{ textAlign:'center', fontSize:11, color:'var(--mu)', marginTop:12, lineHeight:1.5 }}>
          {t('agreeWith')} <a href="#!" style={{ color:'var(--g)' }}>{t('terms')}</a> {t('agreeLink')}
        </div>
      </div>
    </div>
  )
}

const gBtn = { width:'100%', padding:13, borderRadius:50, border:'none', background:'var(--g)', color:'#fff', fontSize:15, fontWeight:800, cursor:'pointer', marginTop:2, display:'flex', alignItems:'center', justifyContent:'center', gap:8 }
const oBtn = { width:'100%', padding:12, borderRadius:50, border:'1.5px solid var(--g)', background:'transparent', color:'var(--g)', fontSize:14, fontWeight:700, cursor:'pointer' }
