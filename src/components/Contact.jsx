import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Github, Instagram, Linkedin, Mail } from 'lucide-react'
import { useReveal } from '../hooks'

const EMAIL_ADDRESS = 'ahmadrafiin467@gmail.com'

const SOCIAL_LINKS = [
  { Icon: Github, name: 'GitHub', handle: '@Raafx', href: 'https://github.com/Raafx' },
  { Icon: Linkedin, name: 'LinkedIn', handle: 'Ahmad Rafi Irsyad Nugraha', href: 'https://www.linkedin.com/in/ahmad-rafi-irsyad-nugraha-4b002a2b2' },
  { Icon: Instagram, name: 'Instagram', handle: '@rafisyd', href: 'https://www.instagram.com/rafisyd?bqrl=NXY4MW53M2tpczVy' },
]

export default function Contact() {
  const ref = useReveal()
  const [copyStatus, setCopyStatus] = useState('idle')

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('error')
    }
  }

  return (
    <section id="contact" className="sec" ref={ref}>
      <div className="wrap contact-layout reveal" data-reveal="right">
        <span className="contact-pixel contact-pixel-one" aria-hidden="true" />
        <span className="contact-pixel contact-pixel-two" aria-hidden="true" />

        <div className="contact-intro">
          <span className="contact-kicker">CONTACT // OPEN CHANNEL</span>
          <h2 className="sec-title">Let's Connect!</h2>
          <p className="sec-sub">Have an interesting idea or opportunity? Feel free to reach out!</p>

          <button className="contact-email-card" type="button" data-copy-status={copyStatus} onClick={copyEmail}>
            <span className="contact-email-icon"><Mail size={21} /></span>
            <span className="contact-email-copy">
              <span className="contact-card-label">QUICK COPY EMAIL</span>
              <span className="contact-email-address">{EMAIL_ADDRESS}</span>
            </span>
            <span className="contact-copy-action">
              {copyStatus === 'copied' ? <Check size={18} /> : <Copy size={18} />}
              {copyStatus === 'copied' ? 'Copied!' : 'Copy'}
            </span>
          </button>
          <span className="contact-copy-feedback" aria-live="polite">
            {copyStatus === 'error' ? 'Could not copy. Please copy the address above.' : ''}
          </span>
        </div>

        <div className="contact-channels" aria-label="Social channels">
          {SOCIAL_LINKS.map(({ Icon, name, handle, href }, index) => (
            <a
              key={name}
              className="contact-social-card"
              href={href}
              target="_blank"
              rel="noreferrer"
              style={{ '--d': `${index * 100}ms` }}
            >
              <span className="contact-social-icon"><Icon size={21} /></span>
              <span className="contact-social-copy">
                <span className="contact-card-label">{name}</span>
                <span className="contact-social-handle">{handle}</span>
              </span>
              <ArrowUpRight className="contact-social-arrow" size={20} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
