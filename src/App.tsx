import { useState, useRef } from 'react';

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800;900&family=Open+Sans:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&display=swap');`;

// Tech Torque brand palette
const C = {
  bg: '#F7F8FA',
  white: '#FFFFFF',
  navy: '#1A1F36',
  navyLight: '#2D3452',
  orange: '#E8440A',
  orangeHover: '#C93A08',
  orangeLight: '#FFF0EB',
  orangeBorder: '#E8440A33',
  border: '#E2E5ED',
  borderFocus: '#E8440A',
  text: '#1A1F36',
  textSecondary: '#4A5068',
  textMuted: '#8A90A8',
  green: '#0ABF7A',
  greenLight: '#E8FBF3',
  inputBg: '#FFFFFF',
  sectionBg: '#F0F2F7',
};

const EXPERTISE_OPTIONS = [
  'AI & Machine Learning',
  'SaaS & Software',
  'Entrepreneurship',
  'Sales & Revenue',
  'Marketing & Growth',
  'Leadership & Management',
  'Fundraising & VC',
  'Bootstrapping',
  'Product Management',
  'Cybersecurity',
  'Fintech',
  'Health Tech',
  'E-Commerce',
  'Digital Transformation',
  'Future of Work',
  'Mental Health & Wellness',
  'Personal Branding',
  'B2B Strategy',
  'Content Marketing',
  'Public Speaking',
];

// ── Replace this URL with your Make.com Webhook URL after setup ───────────────
const WEBHOOK_URL =
  'https://hook.us2.make.com/a3e96k1inpt92qdgpakiztpssmpqspo1';

const STEPS = [
  'Basics',
  'Expertise',
  'Online Presence',
  'Experience',
  'Media & Clips',
  'Availability',
];

function ProgressBar({ step }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 0,
        marginBottom: 32,
      }}
    >
      {STEPS.map((s, i) => (
        <div
          key={s}
          style={{
            display: 'flex',
            alignItems: 'center',
            flex: i < STEPS.length - 1 ? 1 : 'none',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background:
                  i < step ? C.green : i === step ? C.orange : C.border,
                color: i <= step ? '#fff' : C.textMuted,
                fontFamily: "'Montserrat'",
                fontWeight: 700,
                fontSize: 13,
                transition: 'all 0.3s',
                flexShrink: 0,
              }}
            >
              {i < step ? '✓' : i + 1}
            </div>
            <span
              style={{
                fontSize: 10,
                fontFamily: "'Open Sans'",
                color: i === step ? C.orange : i < step ? C.green : C.textMuted,
                fontWeight: i === step ? 600 : 400,
                whiteSpace: 'nowrap',
              }}
            >
              {s}
            </span>
          </div>
          {i < STEPS.length - 1 && (
            <div
              style={{
                flex: 1,
                height: 2,
                background: i < step ? C.green : C.border,
                margin: '0 4px',
                marginBottom: 22,
                transition: 'background 0.3s',
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}

function InputField({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  required,
  hint,
}) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ marginBottom: 20 }}>
      <label
        style={{
          display: 'block',
          fontFamily: "'Montserrat'",
          fontWeight: 600,
          fontSize: 13,
          color: C.navy,
          marginBottom: 6,
        }}
      >
        {label} {required && <span style={{ color: C.orange }}>*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: '100%',
          padding: '11px 14px',
          borderRadius: 8,
          border: `1.5px solid ${focused ? C.orange : C.border}`,
          fontFamily: "'Open Sans'",
          fontSize: 14,
          color: C.text,
          background: C.inputBg,
          outline: 'none',
          boxSizing: 'border-box',
          transition: 'border-color 0.2s',
        }}
      />
      {hint && (
        <div
          style={{
            fontFamily: "'Open Sans'",
            fontSize: 11,
            color: C.textMuted,
            marginTop: 4,
          }}
        >
          {hint}
        </div>
      )}
    </div>
  );
}

function TextArea({
  label,
  value,
  onChange,
  placeholder,
  rows = 4,
  required,
  hint,
}) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ marginBottom: 20 }}>
      <label
        style={{
          display: 'block',
          fontFamily: "'Montserrat'",
          fontWeight: 600,
          fontSize: 13,
          color: C.navy,
          marginBottom: 6,
        }}
      >
        {label} {required && <span style={{ color: C.orange }}>*</span>}
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: '100%',
          padding: '11px 14px',
          borderRadius: 8,
          border: `1.5px solid ${focused ? C.orange : C.border}`,
          fontFamily: "'Open Sans'",
          fontSize: 14,
          color: C.text,
          background: C.inputBg,
          outline: 'none',
          resize: 'vertical',
          boxSizing: 'border-box',
          transition: 'border-color 0.2s',
          lineHeight: 1.6,
        }}
      />
      {hint && (
        <div
          style={{
            fontFamily: "'Open Sans'",
            fontSize: 11,
            color: C.textMuted,
            marginTop: 4,
          }}
        >
          {hint}
        </div>
      )}
    </div>
  );
}

// ── Preview Panel ─────────────────────────────────────────────────────────────
function ProfilePreview({ data, aiProfile, generating }) {
  const initials = (data.firstName || '?')[0] + (data.lastName || '?')[0];
  const hue = ((data.firstName || 'A').charCodeAt(0) * 40) % 360;

  return (
    <div
      style={{
        position: 'sticky',
        top: 24,
        display: 'flex',
        flexDirection: 'column',
        gap: 0,
        borderRadius: 16,
        overflow: 'hidden',
        boxShadow: '0 8px 40px #1A1F3618',
        border: `1px solid ${C.border}`,
      }}
    >
      {/* Preview header */}
      <div
        style={{
          background: C.navy,
          padding: '14px 20px',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <div style={{ display: 'flex', gap: 6 }}>
          {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => (
            <div
              key={c}
              style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                background: c,
              }}
            />
          ))}
        </div>
        <div
          style={{
            flex: 1,
            background: '#2D3452',
            borderRadius: 4,
            padding: '4px 12px',
            fontFamily: "'Open Sans'",
            fontSize: 11,
            color: '#8A90A8',
          }}
        >
          podrevup.com/guest/{data.firstName?.toLowerCase() || 'your'}-
          {data.lastName?.toLowerCase() || 'name'}
        </div>
      </div>

      {/* Profile card */}
      <div
        style={{
          background: C.white,
          padding: 0,
          overflowY: 'auto',
          maxHeight: 'calc(100vh - 180px)',
        }}
      >
        {/* Hero banner */}
        <div
          style={{
            background: `linear-gradient(135deg, ${C.navy} 0%, #2D3452 100%)`,
            padding: '28px 24px 22px',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: '50%',
              background: `hsl(${hue},55%,50%)`,
              margin: '0 auto 12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: "'Montserrat'",
              fontWeight: 800,
              fontSize: 26,
              color: '#fff',
              border: '3px solid rgba(255,255,255,0.2)',
            }}
          >
            {initials}
          </div>
          <div
            style={{
              fontFamily: "'Montserrat'",
              fontWeight: 800,
              fontSize: 18,
              color: '#fff',
              marginBottom: 4,
            }}
          >
            {data.firstName || 'Your'} {data.lastName || 'Name'}
          </div>
          <div
            style={{
              fontFamily: "'Open Sans'",
              fontSize: 13,
              color: '#A8B0CC',
              marginBottom: 12,
            }}
          >
            {data.title || 'Your Title Here'}
          </div>
          <div
            style={{
              display: 'flex',
              gap: 6,
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            {(data.expertise || []).slice(0, 3).map((e) => (
              <span
                key={e}
                style={{
                  fontSize: 10,
                  padding: '3px 10px',
                  borderRadius: 20,
                  background: 'rgba(232,68,10,0.25)',
                  color: '#FF8A6A',
                  fontFamily: "'Open Sans'",
                  fontWeight: 600,
                }}
              >
                {e}
              </span>
            ))}
          </div>
        </div>

        <div style={{ padding: '20px 24px' }}>
          {/* AI bio */}
          {generating ? (
            <div
              style={{
                background: C.orangeLight,
                border: `1px solid ${C.orangeBorder}`,
                borderRadius: 10,
                padding: 16,
                marginBottom: 16,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <div
                style={{
                  fontSize: 18,
                  animation: 'spin 1s linear infinite',
                  display: 'inline-block',
                }}
              >
                ⟳
              </div>
              <div
                style={{
                  fontFamily: "'Open Sans'",
                  fontSize: 13,
                  color: C.orange,
                }}
              >
                AI is crafting your speaker bio…
              </div>
            </div>
          ) : aiProfile ? (
            <div style={{ marginBottom: 16 }}>
              <div
                style={{
                  fontFamily: "'Montserrat'",
                  fontWeight: 700,
                  fontSize: 12,
                  color: C.orange,
                  textTransform: 'uppercase',
                  letterSpacing: 0.8,
                  marginBottom: 8,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <span>✨</span> AI-Generated Speaker Bio
              </div>
              <p
                style={{
                  fontFamily: "'Open Sans'",
                  fontSize: 13,
                  color: C.textSecondary,
                  lineHeight: 1.7,
                  margin: 0,
                }}
              >
                {aiProfile}
              </p>
            </div>
          ) : (
            <div
              style={{
                background: C.sectionBg,
                borderRadius: 10,
                padding: 16,
                marginBottom: 16,
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: 28, marginBottom: 6 }}>✨</div>
              <div
                style={{
                  fontFamily: "'Open Sans'",
                  fontSize: 12,
                  color: C.textMuted,
                }}
              >
                Your AI-generated speaker bio will appear here as you fill out
                the form
              </div>
            </div>
          )}

          {/* Stats row */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gap: 8,
              marginBottom: 16,
            }}
          >
            {[
              [
                '🎙️',
                data.pastPodcasts?.filter((p) => p.trim()).length || 0,
                'Podcasts',
              ],
              ['🌍', data.languages?.length || 0, 'Languages'],
              ['📍', data.location || '—', 'Location'],
            ].map(([icon, val, lbl]) => (
              <div
                key={lbl}
                style={{
                  background: C.sectionBg,
                  borderRadius: 8,
                  padding: '10px 6px',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: 16, marginBottom: 2 }}>{icon}</div>
                <div
                  style={{
                    fontFamily: "'Montserrat'",
                    fontWeight: 700,
                    fontSize: 13,
                    color: C.navy,
                    marginBottom: 1,
                  }}
                >
                  {val}
                </div>
                <div
                  style={{
                    fontFamily: "'Open Sans'",
                    fontSize: 10,
                    color: C.textMuted,
                  }}
                >
                  {lbl}
                </div>
              </div>
            ))}
          </div>

          {/* Past podcasts */}
          {(data.pastPodcasts || []).some((p) => p.trim()) && (
            <div style={{ marginBottom: 16 }}>
              <div
                style={{
                  fontFamily: "'Montserrat'",
                  fontWeight: 700,
                  fontSize: 12,
                  color: C.navy,
                  textTransform: 'uppercase',
                  letterSpacing: 0.8,
                  marginBottom: 8,
                }}
              >
                Previously On
              </div>
              {data.pastPodcasts
                .filter((p) => p.trim())
                .map((p, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '6px 0',
                      borderBottom: `1px solid ${C.border}`,
                    }}
                  >
                    <span style={{ fontSize: 14 }}>🎙️</span>
                    <span
                      style={{
                        fontFamily: "'Open Sans'",
                        fontSize: 13,
                        color: C.textSecondary,
                      }}
                    >
                      {p}
                    </span>
                  </div>
                ))}
            </div>
          )}

          {/* Links */}
          <div
            style={{
              display: 'flex',
              gap: 8,
              flexWrap: 'wrap',
              marginBottom: 16,
            }}
          >
            {data.linkedin && (
              <a
                href="#"
                style={{
                  fontSize: 11,
                  padding: '5px 12px',
                  borderRadius: 20,
                  background: '#EEF2FF',
                  color: '#4267B2',
                  fontFamily: "'Open Sans'",
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                💼 LinkedIn
              </a>
            )}
            {data.website && (
              <a
                href="#"
                style={{
                  fontSize: 11,
                  padding: '5px 12px',
                  borderRadius: 20,
                  background: C.sectionBg,
                  color: C.textSecondary,
                  fontFamily: "'Open Sans'",
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                🌐 Website
              </a>
            )}
            {data.twitter && (
              <a
                href="#"
                style={{
                  fontSize: 11,
                  padding: '5px 12px',
                  borderRadius: 20,
                  background: '#E8F5FD',
                  color: '#1DA1F2',
                  fontFamily: "'Open Sans'",
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                🐦 Twitter
              </a>
            )}
          </div>

          {/* CTA */}
          <div
            style={{
              background: `linear-gradient(135deg, ${C.orange}, #C93A08)`,
              borderRadius: 12,
              padding: '18px 20px',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontFamily: "'Montserrat'",
                fontWeight: 800,
                fontSize: 14,
                color: '#fff',
                marginBottom: 4,
              }}
            >
              Want to get booked on podcasts?
            </div>
            <div
              style={{
                fontFamily: "'Open Sans'",
                fontSize: 12,
                color: 'rgba(255,255,255,0.85)',
                marginBottom: 12,
              }}
            >
              Pod RevUp matches you with the right shows and sends AI-crafted
              pitches automatically.
            </div>
            <div
              style={{
                background: '#fff',
                borderRadius: 8,
                padding: '9px 16px',
                fontFamily: "'Montserrat'",
                fontWeight: 700,
                fontSize: 12,
                color: C.orange,
                display: 'inline-block',
              }}
            >
              Start Getting Booked →
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Step Components ──────────────────────────────────────────────────────────
function StepBasics({ data, update }) {
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <InputField
          label="First Name"
          value={data.firstName || ''}
          onChange={(v) => update('firstName', v)}
          placeholder="Sarah"
          required
        />
        <InputField
          label="Last Name"
          value={data.lastName || ''}
          onChange={(v) => update('lastName', v)}
          placeholder="Chen"
          required
        />
      </div>
      <InputField
        label="Email Address"
        value={data.email || ''}
        onChange={(v) => update('email', v)}
        placeholder="sarah@example.com"
        type="email"
        required
        hint="We'll send your profile link here"
      />
      <InputField
        label="Professional Title"
        value={data.title || ''}
        onChange={(v) => update('title', v)}
        placeholder="e.g. 3x Founder & AI Entrepreneur"
        required
      />
      <InputField
        label="Location"
        value={data.location || ''}
        onChange={(v) => update('location', v)}
        placeholder="e.g. Sydney, Australia"
      />
      <TextArea
        label="Short Bio"
        value={data.bio || ''}
        onChange={(v) => update('bio', v)}
        placeholder="Tell us about yourself in a few sentences. What do you do, who do you help, and what makes you interesting?"
        rows={4}
        required
        hint="Our AI will enhance this into a polished speaker bio"
      />
    </div>
  );
}

function StepExpertise({ data, update }) {
  const selected = data.expertise || [];
  function toggle(topic) {
    if (selected.includes(topic))
      update(
        'expertise',
        selected.filter((t) => t !== topic)
      );
    else if (selected.length < 6) update('expertise', [...selected, topic]);
  }
  return (
    <div>
      <div
        style={{
          fontFamily: "'Open Sans'",
          fontSize: 14,
          color: C.textSecondary,
          marginBottom: 20,
          lineHeight: 1.6,
        }}
      >
        Select up to <strong>6 topics</strong> you can speak about confidently
        on a podcast. These help us match you with the right shows.
      </div>
      <div
        style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 24 }}
      >
        {EXPERTISE_OPTIONS.map((topic) => {
          const isSelected = selected.includes(topic);
          return (
            <button
              key={topic}
              onClick={() => toggle(topic)}
              style={{
                padding: '8px 16px',
                borderRadius: 24,
                border: `1.5px solid ${isSelected ? C.orange : C.border}`,
                background: isSelected ? C.orangeLight : C.white,
                color: isSelected ? C.orange : C.textSecondary,
                fontFamily: "'Open Sans'",
                fontWeight: isSelected ? 600 : 400,
                fontSize: 13,
                cursor: 'pointer',
                transition: 'all 0.15s',
              }}
            >
              {isSelected ? '✓ ' : ''}
              {topic}
            </button>
          );
        })}
      </div>
      <InputField
        label="Other topics (optional)"
        value={data.otherTopics || ''}
        onChange={(v) => update('otherTopics', v)}
        placeholder="Any niche expertise not listed above?"
        hint={`${selected.length}/6 topics selected`}
      />
    </div>
  );
}

function StepOnlinePresence({ data, update }) {
  return (
    <div>
      <div
        style={{
          fontFamily: "'Open Sans'",
          fontSize: 14,
          color: C.textSecondary,
          marginBottom: 20,
          lineHeight: 1.6,
        }}
      >
        Add your online profiles. We'll pull in relevant data to enrich your
        guest profile automatically.
      </div>
      <InputField
        label="LinkedIn URL"
        value={data.linkedin || ''}
        onChange={(v) => update('linkedin', v)}
        placeholder="linkedin.com/in/yourname"
        hint="We'll import your work history and headline"
      />
      <InputField
        label="Website or Blog"
        value={data.website || ''}
        onChange={(v) => update('website', v)}
        placeholder="www.yourwebsite.com"
      />
      <InputField
        label="Twitter / X"
        value={data.twitter || ''}
        onChange={(v) => update('twitter', v)}
        placeholder="@yourhandle"
      />
      <InputField
        label="Instagram"
        value={data.instagram || ''}
        onChange={(v) => update('instagram', v)}
        placeholder="@yourhandle"
      />
      <InputField
        label="YouTube Channel"
        value={data.youtube || ''}
        onChange={(v) => update('youtube', v)}
        placeholder="youtube.com/c/yourchannel"
      />
      <div style={{ marginBottom: 20 }}>
        <label
          style={{
            display: 'block',
            fontFamily: "'Montserrat'",
            fontWeight: 600,
            fontSize: 13,
            color: C.navy,
            marginBottom: 6,
          }}
        >
          Languages Spoken
        </label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {[
            'English',
            'Mandarin',
            'Spanish',
            'French',
            'German',
            'Hindi',
            'Arabic',
            'Portuguese',
            'Japanese',
            'Other',
          ].map((lang) => {
            const langs = data.languages || [];
            const sel = langs.includes(lang);
            return (
              <button
                key={lang}
                onClick={() =>
                  update(
                    'languages',
                    sel ? langs.filter((l) => l !== lang) : [...langs, lang]
                  )
                }
                style={{
                  padding: '6px 14px',
                  borderRadius: 20,
                  border: `1.5px solid ${sel ? C.orange : C.border}`,
                  background: sel ? C.orangeLight : C.white,
                  color: sel ? C.orange : C.textSecondary,
                  fontFamily: "'Open Sans'",
                  fontSize: 13,
                  cursor: 'pointer',
                  fontWeight: sel ? 600 : 400,
                }}
              >
                {sel ? '✓ ' : ''}
                {lang}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function StepExperience({ data, update }) {
  const podcasts = data.pastPodcasts || ['', '', ''];
  function updatePodcast(i, v) {
    const arr = [...podcasts];
    arr[i] = v;
    update('pastPodcasts', arr);
  }
  return (
    <div>
      <div
        style={{
          fontFamily: "'Open Sans'",
          fontSize: 14,
          color: C.textSecondary,
          marginBottom: 20,
          lineHeight: 1.6,
        }}
      >
        Previous podcast appearances build trust with hosts. Add any shows
        you've been on — even local or small podcasts count.
      </div>
      <div style={{ marginBottom: 20 }}>
        <label
          style={{
            display: 'block',
            fontFamily: "'Montserrat'",
            fontWeight: 600,
            fontSize: 13,
            color: C.navy,
            marginBottom: 10,
          }}
        >
          Previous Podcast Appearances
        </label>
        {podcasts.map((p, i) => (
          <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
            <span style={{ paddingTop: 11, color: C.textMuted, fontSize: 14 }}>
              🎙️
            </span>
            <input
              value={p}
              onChange={(e) => updatePodcast(i, e.target.value)}
              placeholder={`Podcast name ${i + 1}`}
              style={{
                flex: 1,
                padding: '10px 14px',
                borderRadius: 8,
                border: `1.5px solid ${C.border}`,
                fontFamily: "'Open Sans'",
                fontSize: 14,
                color: C.text,
                background: C.inputBg,
                outline: 'none',
                boxSizing: 'border-box',
              }}
            />
          </div>
        ))}
        <button
          onClick={() => update('pastPodcasts', [...podcasts, ''])}
          style={{
            background: 'none',
            border: `1.5px dashed ${C.border}`,
            borderRadius: 8,
            padding: '8px 16px',
            color: C.textMuted,
            fontFamily: "'Open Sans'",
            fontSize: 13,
            cursor: 'pointer',
            width: '100%',
          }}
        >
          + Add another podcast
        </button>
      </div>
      <TextArea
        label="Speaking Topics / Key Messages"
        value={data.keyMessages || ''}
        onChange={(v) => update('keyMessages', v)}
        placeholder="What are the 2-3 key messages or stories you love sharing on podcasts?"
        rows={3}
      />
      <TextArea
        label="Notable Achievements"
        value={data.achievements || ''}
        onChange={(v) => update('achievements', v)}
        placeholder="Awards, press coverage, book published, company milestones…"
        rows={3}
        hint="These help hosts justify booking you to their audience"
      />
    </div>
  );
}

function StepMedia({ data, update }) {
  return (
    <div>
      <div
        style={{
          fontFamily: "'Open Sans'",
          fontSize: 14,
          color: C.textSecondary,
          marginBottom: 20,
          lineHeight: 1.6,
        }}
      >
        Clips and media dramatically increase your chances of getting booked.
        Add links to any recordings of you speaking.
      </div>
      <InputField
        label="Best Podcast Clip (YouTube or direct link)"
        value={data.clip1 || ''}
        onChange={(v) => update('clip1', v)}
        placeholder="https://youtube.com/..."
        hint="A 2-5 minute clip showing your best podcast moment"
      />
      <InputField
        label="Second Clip (optional)"
        value={data.clip2 || ''}
        onChange={(v) => update('clip2', v)}
        placeholder="https://youtube.com/..."
      />
      <InputField
        label="Keynote / Talk Recording (optional)"
        value={data.keynote || ''}
        onChange={(v) => update('keynote', v)}
        placeholder="https://youtube.com/..."
      />
      <InputField
        label="Press Kit or Media Page URL (optional)"
        value={data.pressKit || ''}
        onChange={(v) => update('pressKit', v)}
        placeholder="https://..."
        hint="If you have a dedicated speaker page or one-sheet"
      />
      <TextArea
        label="Headshot URL or describe your photo"
        value={data.headshot || ''}
        onChange={(v) => update('headshot', v)}
        placeholder="Paste a link to a professional headshot (LinkedIn photo URL works great)"
        rows={2}
        hint="A professional headshot significantly boosts your profile"
      />
    </div>
  );
}

function StepAvailability({ data, update }) {
  return (
    <div>
      <div
        style={{
          fontFamily: "'Open Sans'",
          fontSize: 14,
          color: C.textSecondary,
          marginBottom: 20,
          lineHeight: 1.6,
        }}
      >
        Let podcast hosts know when and how you're available to record.
      </div>
      <div style={{ marginBottom: 20 }}>
        <label
          style={{
            display: 'block',
            fontFamily: "'Montserrat'",
            fontWeight: 600,
            fontSize: 13,
            color: C.navy,
            marginBottom: 10,
          }}
        >
          Recording Format
        </label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {[
            'Video (Zoom/Teams)',
            'Audio Only',
            'In-Person (local)',
            'In-Person (travel)',
          ].map((opt) => {
            const sel = (data.formats || []).includes(opt);
            return (
              <button
                key={opt}
                onClick={() => {
                  const f = data.formats || [];
                  update(
                    'formats',
                    sel ? f.filter((x) => x !== opt) : [...f, opt]
                  );
                }}
                style={{
                  padding: '8px 16px',
                  borderRadius: 24,
                  border: `1.5px solid ${sel ? C.orange : C.border}`,
                  background: sel ? C.orangeLight : C.white,
                  color: sel ? C.orange : C.textSecondary,
                  fontFamily: "'Open Sans'",
                  fontSize: 13,
                  cursor: 'pointer',
                  fontWeight: sel ? 600 : 400,
                }}
              >
                {sel ? '✓ ' : ''}
                {opt}
              </button>
            );
          })}
        </div>
      </div>
      <div style={{ marginBottom: 20 }}>
        <label
          style={{
            display: 'block',
            fontFamily: "'Montserrat'",
            fontWeight: 600,
            fontSize: 13,
            color: C.navy,
            marginBottom: 10,
          }}
        >
          Timezone
        </label>
        <select
          value={data.timezone || ''}
          onChange={(e) => update('timezone', e.target.value)}
          style={{
            width: '100%',
            padding: '11px 14px',
            borderRadius: 8,
            border: `1.5px solid ${C.border}`,
            fontFamily: "'Open Sans'",
            fontSize: 14,
            color: data.timezone ? C.text : C.textMuted,
            background: C.white,
            outline: 'none',
            boxSizing: 'border-box',
          }}
        >
          <option value="">Select timezone…</option>
          {[
            'AEST (UTC+10)',
            'AEDT (UTC+11)',
            'JST (UTC+9)',
            'SGT (UTC+8)',
            'IST (UTC+5:30)',
            'CET (UTC+1)',
            'GMT (UTC+0)',
            'EST (UTC-5)',
            'CST (UTC-6)',
            'MST (UTC-7)',
            'PST (UTC-8)',
          ].map((tz) => (
            <option key={tz} value={tz}>
              {tz}
            </option>
          ))}
        </select>
      </div>
      <TextArea
        label="Availability Notes"
        value={data.availability || ''}
        onChange={(v) => update('availability', v)}
        placeholder="e.g. Available weekdays 9am–5pm AEST. Lead time of 1 week preferred."
        rows={3}
      />
      <div
        style={{
          background: C.orangeLight,
          border: `1px solid ${C.orangeBorder}`,
          borderRadius: 12,
          padding: '16px 20px',
        }}
      >
        <div
          style={{
            fontFamily: "'Montserrat'",
            fontWeight: 700,
            fontSize: 13,
            color: C.orange,
            marginBottom: 6,
          }}
        >
          🎉 Almost done!
        </div>
        <div
          style={{
            fontFamily: "'Open Sans'",
            fontSize: 13,
            color: C.textSecondary,
            lineHeight: 1.6,
          }}
        >
          Once you submit, our AI will generate your polished speaker profile
          instantly. You'll get a shareable URL you can send to podcast hosts.
        </div>
      </div>
    </div>
  );
}

// ── Generated Profile View ───────────────────────────────────────────────────
function GeneratedProfilePage({ data, aiProfile }) {
  const initials = (data.firstName?.[0] || '?') + (data.lastName?.[0] || '?');
  const hue = ((data.firstName || 'A').charCodeAt(0) * 40) % 360;
  const profileUrl = `podrevup.com/guest/${data.firstName?.toLowerCase()}-${data.lastName?.toLowerCase()}`;

  return (
    <div
      style={{
        minHeight: '100vh',
        background: C.bg,
        fontFamily: "'Open Sans', sans-serif",
      }}
    >
      {/* Nav */}
      <div
        style={{
          background: C.white,
          borderBottom: `1px solid ${C.border}`,
          padding: '14px 40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div
          style={{
            fontFamily: "'Montserrat'",
            fontWeight: 900,
            fontSize: 20,
            color: C.navy,
          }}
        >
          Pod <span style={{ color: C.orange }}>RevUp</span>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button
            onClick={() => navigator.clipboard?.writeText(profileUrl)}
            style={{
              background: C.sectionBg,
              border: `1px solid ${C.border}`,
              borderRadius: 8,
              padding: '8px 16px',
              fontFamily: "'Montserrat'",
              fontWeight: 600,
              fontSize: 13,
              color: C.navyLight,
              cursor: 'pointer',
            }}
          >
            🔗 Copy Profile Link
          </button>
          <button
            style={{
              background: C.orange,
              border: 'none',
              borderRadius: 8,
              padding: '8px 20px',
              fontFamily: "'Montserrat'",
              fontWeight: 700,
              fontSize: 13,
              color: '#fff',
              cursor: 'pointer',
            }}
          >
            Upgrade to Pro →
          </button>
        </div>
      </div>

      <div style={{ maxWidth: 860, margin: '0 auto', padding: '40px 24px' }}>
        {/* Success banner */}
        <div
          style={{
            background: C.greenLight,
            border: `1px solid ${C.green}44`,
            borderRadius: 12,
            padding: '16px 24px',
            marginBottom: 32,
            display: 'flex',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <div style={{ fontSize: 28 }}>🎉</div>
          <div>
            <div
              style={{
                fontFamily: "'Montserrat'",
                fontWeight: 700,
                fontSize: 15,
                color: C.green,
                marginBottom: 2,
              }}
            >
              Your profile is live!
            </div>
            <div
              style={{
                fontFamily: "'Open Sans'",
                fontSize: 13,
                color: C.textSecondary,
              }}
            >
              Share this URL with podcast hosts:{' '}
              <strong style={{ color: C.navy }}>{profileUrl}</strong>
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 320px',
            gap: 28,
            alignItems: 'start',
          }}
        >
          {/* Main profile */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Header */}
            <div
              style={{
                background: C.white,
                borderRadius: 16,
                overflow: 'hidden',
                boxShadow: '0 2px 16px #1A1F3610',
                border: `1px solid ${C.border}`,
              }}
            >
              <div
                style={{
                  background: `linear-gradient(135deg, ${C.navy}, #2D3452)`,
                  padding: '36px 32px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 24,
                }}
              >
                <div
                  style={{
                    width: 88,
                    height: 88,
                    borderRadius: '50%',
                    background: `hsl(${hue},55%,50%)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: "'Montserrat'",
                    fontWeight: 800,
                    fontSize: 32,
                    color: '#fff',
                    border: '3px solid rgba(255,255,255,0.2)',
                    flexShrink: 0,
                  }}
                >
                  {initials}
                </div>
                <div>
                  <h1
                    style={{
                      fontFamily: "'Montserrat'",
                      fontWeight: 900,
                      fontSize: 26,
                      color: '#fff',
                      margin: '0 0 4px',
                    }}
                  >
                    {data.firstName} {data.lastName}
                  </h1>
                  <div
                    style={{
                      fontFamily: "'Open Sans'",
                      fontSize: 15,
                      color: '#A8B0CC',
                      marginBottom: 14,
                    }}
                  >
                    {data.title}
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {(data.expertise || []).map((e) => (
                      <span
                        key={e}
                        style={{
                          fontSize: 11,
                          padding: '3px 10px',
                          borderRadius: 20,
                          background: 'rgba(232,68,10,0.3)',
                          color: '#FF9070',
                          fontFamily: "'Open Sans'",
                          fontWeight: 600,
                        }}
                      >
                        {e}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* AI Bio */}
            <div
              style={{
                background: C.white,
                borderRadius: 16,
                padding: '24px 28px',
                boxShadow: '0 2px 16px #1A1F3610',
                border: `1px solid ${C.border}`,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  marginBottom: 14,
                }}
              >
                <span style={{ fontSize: 16 }}>✨</span>
                <span
                  style={{
                    fontFamily: "'Montserrat'",
                    fontWeight: 700,
                    fontSize: 13,
                    color: C.orange,
                    textTransform: 'uppercase',
                    letterSpacing: 0.8,
                  }}
                >
                  AI-Generated Speaker Bio
                </span>
              </div>
              <p
                style={{
                  fontFamily: "'Open Sans'",
                  fontSize: 15,
                  color: C.textSecondary,
                  lineHeight: 1.8,
                  margin: 0,
                }}
              >
                {aiProfile}
              </p>
            </div>

            {/* Key messages */}
            {data.keyMessages && (
              <div
                style={{
                  background: C.white,
                  borderRadius: 16,
                  padding: '24px 28px',
                  boxShadow: '0 2px 16px #1A1F3610',
                  border: `1px solid ${C.border}`,
                }}
              >
                <div
                  style={{
                    fontFamily: "'Montserrat'",
                    fontWeight: 700,
                    fontSize: 13,
                    color: C.navy,
                    textTransform: 'uppercase',
                    letterSpacing: 0.8,
                    marginBottom: 12,
                  }}
                >
                  💡 Key Messages
                </div>
                <p
                  style={{
                    fontFamily: "'Open Sans'",
                    fontSize: 14,
                    color: C.textSecondary,
                    lineHeight: 1.7,
                    margin: 0,
                  }}
                >
                  {data.keyMessages}
                </p>
              </div>
            )}

            {/* Past podcasts */}
            {(data.pastPodcasts || []).some((p) => p.trim()) && (
              <div
                style={{
                  background: C.white,
                  borderRadius: 16,
                  padding: '24px 28px',
                  boxShadow: '0 2px 16px #1A1F3610',
                  border: `1px solid ${C.border}`,
                }}
              >
                <div
                  style={{
                    fontFamily: "'Montserrat'",
                    fontWeight: 700,
                    fontSize: 13,
                    color: C.navy,
                    textTransform: 'uppercase',
                    letterSpacing: 0.8,
                    marginBottom: 14,
                  }}
                >
                  🎙️ Previously Featured On
                </div>
                <div
                  style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
                >
                  {data.pastPodcasts
                    .filter((p) => p.trim())
                    .map((p, i) => (
                      <div
                        key={i}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 12,
                          padding: '10px 14px',
                          background: C.sectionBg,
                          borderRadius: 10,
                        }}
                      >
                        <div
                          style={{
                            width: 36,
                            height: 36,
                            borderRadius: 8,
                            background: `hsl(${i * 60},50%,50%)`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: 18,
                          }}
                        >
                          🎙️
                        </div>
                        <span
                          style={{
                            fontFamily: "'Open Sans'",
                            fontSize: 14,
                            color: C.text,
                            fontWeight: 500,
                          }}
                        >
                          {p}
                        </span>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* Media clips */}
            {(data.clip1 || data.clip2) && (
              <div
                style={{
                  background: C.white,
                  borderRadius: 16,
                  padding: '24px 28px',
                  boxShadow: '0 2px 16px #1A1F3610',
                  border: `1px solid ${C.border}`,
                }}
              >
                <div
                  style={{
                    fontFamily: "'Montserrat'",
                    fontWeight: 700,
                    fontSize: 13,
                    color: C.navy,
                    textTransform: 'uppercase',
                    letterSpacing: 0.8,
                    marginBottom: 14,
                  }}
                >
                  🎬 Media & Clips
                </div>
                <div
                  style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
                >
                  {[data.clip1, data.clip2, data.keynote]
                    .filter(Boolean)
                    .map((clip, i) => (
                      <a
                        key={i}
                        href={clip}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 12,
                          padding: '12px 16px',
                          background: C.sectionBg,
                          borderRadius: 10,
                          textDecoration: 'none',
                        }}
                      >
                        <div
                          style={{
                            width: 36,
                            height: 36,
                            borderRadius: 8,
                            background: '#FF000015',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: 18,
                          }}
                        >
                          ▶️
                        </div>
                        <span
                          style={{
                            fontFamily: "'Open Sans'",
                            fontSize: 13,
                            color: C.orange,
                            wordBreak: 'break-all',
                          }}
                        >
                          {clip}
                        </span>
                      </a>
                    ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Contact info */}
            <div
              style={{
                background: C.white,
                borderRadius: 16,
                padding: '20px 22px',
                boxShadow: '0 2px 16px #1A1F3610',
                border: `1px solid ${C.border}`,
              }}
            >
              <div
                style={{
                  fontFamily: "'Montserrat'",
                  fontWeight: 700,
                  fontSize: 13,
                  color: C.navy,
                  textTransform: 'uppercase',
                  letterSpacing: 0.8,
                  marginBottom: 14,
                }}
              >
                Connect
              </div>
              <div
                style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
              >
                {data.linkedin && (
                  <a
                    href="#"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      textDecoration: 'none',
                      fontFamily: "'Open Sans'",
                      fontSize: 13,
                      color: '#4267B2',
                    }}
                  >
                    <span>💼</span> LinkedIn
                  </a>
                )}
                {data.website && (
                  <a
                    href="#"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      textDecoration: 'none',
                      fontFamily: "'Open Sans'",
                      fontSize: 13,
                      color: C.orange,
                    }}
                  >
                    <span>🌐</span> {data.website}
                  </a>
                )}
                {data.twitter && (
                  <a
                    href="#"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      textDecoration: 'none',
                      fontFamily: "'Open Sans'",
                      fontSize: 13,
                      color: '#1DA1F2',
                    }}
                  >
                    <span>🐦</span> {data.twitter}
                  </a>
                )}
              </div>
            </div>

            {/* Details */}
            <div
              style={{
                background: C.white,
                borderRadius: 16,
                padding: '20px 22px',
                boxShadow: '0 2px 16px #1A1F3610',
                border: `1px solid ${C.border}`,
              }}
            >
              <div
                style={{
                  fontFamily: "'Montserrat'",
                  fontWeight: 700,
                  fontSize: 13,
                  color: C.navy,
                  textTransform: 'uppercase',
                  letterSpacing: 0.8,
                  marginBottom: 14,
                }}
              >
                Details
              </div>
              {data.location && (
                <div
                  style={{
                    display: 'flex',
                    gap: 8,
                    marginBottom: 10,
                    fontFamily: "'Open Sans'",
                    fontSize: 13,
                    color: C.textSecondary,
                  }}
                >
                  <span>📍</span>
                  {data.location}
                </div>
              )}
              {data.timezone && (
                <div
                  style={{
                    display: 'flex',
                    gap: 8,
                    marginBottom: 10,
                    fontFamily: "'Open Sans'",
                    fontSize: 13,
                    color: C.textSecondary,
                  }}
                >
                  <span>🕐</span>
                  {data.timezone}
                </div>
              )}
              {(data.formats || []).length > 0 && (
                <div
                  style={{
                    display: 'flex',
                    gap: 8,
                    marginBottom: 10,
                    fontFamily: "'Open Sans'",
                    fontSize: 13,
                    color: C.textSecondary,
                  }}
                >
                  <span>🎥</span>
                  {data.formats.join(', ')}
                </div>
              )}
              {(data.languages || []).length > 0 && (
                <div
                  style={{
                    display: 'flex',
                    gap: 8,
                    fontFamily: "'Open Sans'",
                    fontSize: 13,
                    color: C.textSecondary,
                  }}
                >
                  <span>🌍</span>
                  {data.languages.join(', ')}
                </div>
              )}
            </div>

            {/* CTA upgrade */}
            <div
              style={{
                background: `linear-gradient(160deg, ${C.navy}, #2D3452)`,
                borderRadius: 16,
                padding: '22px',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: 32, marginBottom: 10 }}>🚀</div>
              <div
                style={{
                  fontFamily: "'Montserrat'",
                  fontWeight: 800,
                  fontSize: 16,
                  color: '#fff',
                  marginBottom: 8,
                }}
              >
                Get Booked on Podcasts
              </div>
              <div
                style={{
                  fontFamily: "'Open Sans'",
                  fontSize: 12,
                  color: '#A8B0CC',
                  marginBottom: 16,
                  lineHeight: 1.6,
                }}
              >
                Pod RevUp finds matching shows and sends AI-crafted pitches on
                your behalf — automatically.
              </div>
              <button
                style={{
                  width: '100%',
                  background: C.orange,
                  border: 'none',
                  borderRadius: 10,
                  padding: '12px',
                  fontFamily: "'Montserrat'",
                  fontWeight: 800,
                  fontSize: 14,
                  color: '#fff',
                  cursor: 'pointer',
                }}
              >
                Start for Free →
              </button>
              <div
                style={{
                  fontFamily: "'Open Sans'",
                  fontSize: 11,
                  color: '#6A70A0',
                  marginTop: 8,
                }}
              >
                No credit card required
              </div>
            </div>

            {/* Powered by */}
            <div
              style={{
                textAlign: 'center',
                fontFamily: "'Open Sans'",
                fontSize: 11,
                color: C.textMuted,
              }}
            >
              Profile powered by{' '}
              <span style={{ color: C.orange, fontWeight: 600 }}>
                Pod RevUp
              </span>{' '}
              ·{' '}
              <a href="#" style={{ color: C.orange, textDecoration: 'none' }}>
                Create your free profile
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [aiProfile, setAiProfile] = useState('');
  const [generating, setGenerating] = useState(false);

  function update(key, val) {
    setData((d) => ({ ...d, [key]: val }));
  }

  async function generateAIBio(finalData) {
    setGenerating(true);
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [
            {
              role: 'user',
              content: `Write a compelling, professional speaker bio for a podcast guest profile page. Use this information:

Name: ${finalData.firstName} ${finalData.lastName}
Title: ${finalData.title}
Raw bio: ${finalData.bio}
Expertise: ${(finalData.expertise || []).join(', ')}
Key messages: ${finalData.keyMessages || ''}
Achievements: ${finalData.achievements || ''}
Past podcasts: ${(finalData.pastPodcasts || []).filter((p) => p).join(', ')}
Location: ${finalData.location || ''}

Write a 3-paragraph speaker bio in third person. First paragraph: who they are and what they're known for. Second paragraph: their expertise and what they bring to a podcast audience. Third paragraph: why podcast hosts should book them. Keep it warm, credible, and compelling. Aim for 180-220 words total. Do not use generic filler phrases.`,
            },
          ],
        }),
      });
      const d = await res.json();
      setAiProfile(d.content?.[0]?.text || 'Bio generation failed.');
    } catch {
      setAiProfile(
        `${finalData.firstName} ${finalData.lastName} is a ${
          finalData.title
        } with deep expertise in ${(finalData.expertise || [])
          .slice(0, 3)
          .join(', ')}. ${finalData.bio}`
      );
    }
    setGenerating(false);
  }

  async function handleSubmit() {
    setSubmitted(true);
    // Send data to Make.com webhook → Google Sheet + email alert
    if (
      WEBHOOK_URL !==
      'https://hook.us2.make.com/a3e96k1inpt92qdgpakiztpssmpqspo1'
    ) {
      try {
        await fetch(WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            submitted_at: new Date().toISOString(),
            first_name: data.firstName || '',
            last_name: data.lastName || '',
            email: data.email || '',
            title: data.title || '',
            location: data.location || '',
            timezone: data.timezone || '',
            expertise: (data.expertise || []).join(', '),
            other_topics: data.otherTopics || '',
            bio: data.bio || '',
            key_messages: data.keyMessages || '',
            achievements: data.achievements || '',
            linkedin: data.linkedin || '',
            website: data.website || '',
            twitter: data.twitter || '',
            languages: (data.languages || []).join(', '),
            past_podcasts: (data.pastPodcasts || [])
              .filter((p) => p.trim())
              .join(', '),
            clip_1: data.clip1 || '',
            clip_2: data.clip2 || '',
            formats: (data.formats || []).join(', '),
            availability: data.availability || '',
            profile_url:
              'podrevup.com/guest/' +
              (data.firstName || '').toLowerCase() +
              '-' +
              (data.lastName || '').toLowerCase(),
          }),
        });
      } catch (e) {
        console.warn('Webhook failed:', e);
      }
    }
    await generateAIBio(data);
  }

  const stepComponents = [
    <StepBasics data={data} update={update} />,
    <StepExpertise data={data} update={update} />,
    <StepOnlinePresence data={data} update={update} />,
    <StepExperience data={data} update={update} />,
    <StepMedia data={data} update={update} />,
    <StepAvailability data={data} update={update} />,
  ];

  if (submitted)
    return (
      <GeneratedProfilePage
        data={data}
        aiProfile={aiProfile}
        generating={generating}
      />
    );

  return (
    <>
      <style>
        {FONTS}
        {`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: ${C.bg}; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: ${C.bg}; } ::-webkit-scrollbar-thumb { background: ${C.border}; border-radius: 3px; }
      `}
      </style>

      {/* Top nav */}
      <div
        style={{
          background: C.white,
          borderBottom: `1px solid ${C.border}`,
          padding: '14px 40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'sticky',
          top: 0,
          zIndex: 100,
        }}
      >
        <div
          style={{
            fontFamily: "'Montserrat'",
            fontWeight: 900,
            fontSize: 20,
            color: C.navy,
          }}
        >
          Pod <span style={{ color: C.orange }}>RevUp</span>
        </div>
        <div
          style={{
            fontFamily: "'Open Sans'",
            fontSize: 13,
            color: C.textMuted,
          }}
        >
          Build your free podcast guest profile
        </div>
        <a
          href="https://www.techtorque.co"
          style={{
            fontFamily: "'Montserrat'",
            fontWeight: 600,
            fontSize: 13,
            color: C.orange,
            textDecoration: 'none',
          }}
        >
          techtorque.co ↗
        </a>
      </div>

      {/* Hero */}
      {step === 0 && (
        <div
          style={{
            background: `linear-gradient(135deg, ${C.navy} 0%, #2D3452 100%)`,
            padding: '52px 40px',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              display: 'inline-block',
              background: 'rgba(232,68,10,0.2)',
              border: '1px solid rgba(232,68,10,0.4)',
              borderRadius: 24,
              padding: '6px 18px',
              fontFamily: "'Montserrat'",
              fontWeight: 600,
              fontSize: 12,
              color: '#FF8A6A',
              marginBottom: 18,
              letterSpacing: 0.8,
              textTransform: 'uppercase',
            }}
          >
            Free Podcast Guest Profile
          </div>
          <h1
            style={{
              fontFamily: "'Montserrat'",
              fontWeight: 900,
              fontSize: 36,
              color: '#fff',
              marginBottom: 14,
              lineHeight: 1.2,
            }}
          >
            Get Booked on the{' '}
            <span style={{ color: C.orange }}>Right Podcasts</span>
          </h1>
          <p
            style={{
              fontFamily: "'Open Sans'",
              fontSize: 16,
              color: '#A8B0CC',
              maxWidth: 520,
              margin: '0 auto 24px',
              lineHeight: 1.7,
            }}
          >
            Build your free AI-powered speaker profile in under 5 minutes. Share
            it with podcast hosts and let Pod RevUp match you with shows that
            fit your expertise.
          </p>
          <div
            style={{
              display: 'flex',
              gap: 24,
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            {[
              '✓ Free forever',
              '✓ AI-written bio',
              '✓ Shareable profile URL',
              '✓ Matched to podcasts',
            ].map((f) => (
              <span
                key={f}
                style={{
                  fontFamily: "'Open Sans'",
                  fontSize: 13,
                  color: '#A8B0CC',
                  fontWeight: 500,
                }}
              >
                {f}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Main form area */}
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 24px' }}>
        <ProgressBar step={step} />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 380px',
            gap: 32,
            alignItems: 'start',
          }}
        >
          {/* Form card */}
          <div
            style={{
              background: C.white,
              borderRadius: 16,
              padding: '32px 36px',
              boxShadow: '0 4px 24px #1A1F3610',
              border: `1px solid ${C.border}`,
              animation: 'fadeIn 0.25s ease',
            }}
            key={step}
          >
            <div
              style={{
                fontFamily: "'Montserrat'",
                fontWeight: 800,
                fontSize: 20,
                color: C.navy,
                marginBottom: 4,
              }}
            >
              {STEPS[step]}
            </div>
            <div
              style={{
                fontFamily: "'Open Sans'",
                fontSize: 14,
                color: C.textMuted,
                marginBottom: 28,
              }}
            >
              {
                [
                  'Tell us who you are',
                  'What can you speak about?',
                  'Where can hosts find you?',
                  'Your podcast history',
                  'Show hosts what you sound like',
                  'When are you available?',
                ][step]
              }
            </div>

            {stepComponents[step]}

            {/* Nav buttons */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginTop: 28,
                paddingTop: 24,
                borderTop: `1px solid ${C.border}`,
              }}
            >
              <button
                onClick={() => setStep((s) => s - 1)}
                disabled={step === 0}
                style={{
                  background: 'none',
                  border: `1.5px solid ${C.border}`,
                  borderRadius: 8,
                  padding: '11px 24px',
                  fontFamily: "'Montserrat'",
                  fontWeight: 600,
                  fontSize: 14,
                  color: step === 0 ? C.textMuted : C.navyLight,
                  cursor: step === 0 ? 'default' : 'pointer',
                }}
              >
                ← Back
              </button>
              {step < STEPS.length - 1 ? (
                <button
                  onClick={() => setStep((s) => s + 1)}
                  style={{
                    background: C.orange,
                    border: 'none',
                    borderRadius: 8,
                    padding: '11px 28px',
                    fontFamily: "'Montserrat'",
                    fontWeight: 700,
                    fontSize: 14,
                    color: '#fff',
                    cursor: 'pointer',
                  }}
                >
                  Continue →
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  style={{
                    background: C.orange,
                    border: 'none',
                    borderRadius: 8,
                    padding: '11px 28px',
                    fontFamily: "'Montserrat'",
                    fontWeight: 700,
                    fontSize: 14,
                    color: '#fff',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  ✨ Generate My Profile
                </button>
              )}
            </div>
          </div>

          {/* Live preview */}
          <ProfilePreview
            data={data}
            aiProfile={aiProfile}
            generating={generating}
          />
        </div>
      </div>
    </>
  );
}
