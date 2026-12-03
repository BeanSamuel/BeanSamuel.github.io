
export const ExperienceList = ({ data }) => (
  <div>
    {data.map((item, idx) => (
      <div key={idx} className="timeline-item">
        <h3 style={{ marginBottom: '0.3rem' }}>{item.title}</h3>
        <p className="meta" style={{ marginBottom: '1rem' }}>
          <b>{item.company}</b> · {item.period}
        </p>
        <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-main)' }}>
          {item.description.map((desc, dIdx) => (
            <li key={dIdx} style={{ marginBottom: '0.5rem' }}>{desc}</li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);

export const EducationList = ({ data }) => (
  <div>
    {data.map((item, idx) => (
      <div key={idx} className="timeline-item">
        <h3>{item.institution}</h3>
        <p className="meta" style={{ margin: '0.5rem 0' }}>
          {item.department} · {item.period}
        </p>
        <p>{item.details}</p>
      </div>
    ))}
  </div>
);

export const PublicationList = ({ data }) => (
  <div>
    {data.map((item, idx) => (
      <div key={idx} className="card">
        <h4 style={{ color: 'var(--text-head)', fontSize: '1.1rem', marginBottom: '0.5rem' }}>{item.title}</h4>
        <p className="meta" style={{ marginBottom: '0.5rem' }}>{item.authors}</p>
        <p style={{ fontSize: '0.95rem' }}>
          {item.year} · <i>{item.venue}</i>
        </p>
        {item.link && (
          <a href={item.link} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', marginTop: '0.75rem', fontSize: '0.9rem' }}>
            Read paper ↗
          </a>
        )}
      </div>
    ))}
  </div>
);

export const WritingList = ({ data }) => (
  <div>
    {data.map((item, idx) => (
      <div key={idx} className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
          <div>
            <h4 style={{ color: 'var(--text-head)', fontSize: '1.15rem', margin: 0 }}>{item.title}</h4>
            <p className="meta" style={{ marginTop: '0.25rem' }}>
              {item.subtitle} · {item.platform}
            </p>
          </div>
          {item.views && (
            <div style={{ textAlign: 'right', flexShrink: 0 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.4rem', fontWeight: 700, color: 'var(--text-head)', lineHeight: 1.1 }}>
                {item.views}
              </div>
              <div className="meta" style={{ fontSize: '0.75rem' }}>
                readers
              </div>
            </div>
          )}
        </div>

        {item.description && (
          <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem', marginTop: '1rem' }}>
            {item.description}
          </p>
        )}

        {item.topics && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '1rem' }}>
            {item.topics.map((topic, tIdx) => (
              <span
                key={tIdx}
                style={{
                  color: 'var(--text-dim)',
                  fontSize: '0.8rem',
                  border: '1px solid var(--border-strong)',
                  padding: '0.15rem 0.55rem',
                  borderRadius: '3px',
                  whiteSpace: 'nowrap'
                }}
              >
                {topic}
              </span>
            ))}
          </div>
        )}

        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          style={{ display: 'inline-block', marginTop: '1.25rem', fontSize: '0.9rem' }}
        >
          Read on {item.platform} ↗
        </a>
      </div>
    ))}
  </div>
);

export const ProjectList = ({ data }) => (
  <div>
    {data.map((item, idx) => (
      <div key={idx} className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
          <h4 style={{ color: 'var(--text-head)', fontSize: '1.05rem', margin: 0 }}>{item.name}</h4>
          <span style={{
            color: 'var(--text-dim)',
            fontSize: '0.8rem',
            border: '1px solid var(--border-strong)',
            padding: '0.15rem 0.55rem',
            borderRadius: '3px',
            whiteSpace: 'nowrap'
          }}>{item.tag}</span>
        </div>
        {item.description && (
          <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem', marginTop: '0.8rem', marginBottom: 0 }}>
            {item.description}
          </p>
        )}
      </div>
    ))}
  </div>
);
