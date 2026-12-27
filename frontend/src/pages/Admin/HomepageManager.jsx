import { useEffect, useState } from 'react';
import { homepageApi, settingsApi } from '@/services/adminApi';
import { useSiteSettings } from '@/context/SiteSettingsContext';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import HomepageSectionEditor from './HomepageSectionEditor';

export default function HomepageManager() {
  useDocumentTitle('Homepage CMS | BrandShaala');
  const { refreshSettings } = useSiteSettings();
  const [sections, setSections] = useState([]);
  const [expandedKey, setExpandedKey] = useState(null);
  const [drafts, setDrafts] = useState({});
  const [loading, setLoading] = useState(true);
  const [savingKey, setSavingKey] = useState(null);
  const [contactDraft, setContactDraft] = useState({
    whatsappNumber: '',
    contactPhone: '',
    contactEmail: '',
  });
  const [savingSettings, setSavingSettings] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  async function load() {
    setLoading(true);
    try {
      const [res, settingsRes] = await Promise.all([
        homepageApi.list(),
        settingsApi.get(),
      ]);
      const list = res.items || [];
      setSections(list);
      const map = {};
      list.forEach((sec) => {
        map[sec.key] = {
          label: sec.label,
          visible: sec.visible,
          content: sec.content || {},
        };
      });
      setDrafts(map);
      if (settingsRes?.item) {
        setContactDraft({
          whatsappNumber: settingsRes.item.whatsappNumber || '',
          contactPhone: settingsRes.item.contactPhone || '',
          contactEmail: settingsRes.item.contactEmail || '',
        });
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleSaveSettings(e) {
    e.preventDefault();
    setError('');
    setNotice('');
    setSavingSettings(true);
    try {
      await settingsApi.update(contactDraft);
      await refreshSettings();
      setNotice('Global contact settings saved.');
    } catch (err) {
      setError(err.message);
    } finally {
      setSavingSettings(false);
    }
  }

  function updateDraft(key, patch) {
    setDrafts((prev) => ({
      ...prev,
      [key]: { ...prev[key], ...patch },
    }));
  }

  async function handleSave(sec) {
    setError('');
    setNotice('');
    const draft = drafts[sec.key];
    setSavingKey(sec.key);
    try {
      await homepageApi.update(sec.key, {
        label: draft.label,
        visible: draft.visible,
        content: draft.content,
      });
      setNotice(`Saved "${draft.label}".`);
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setSavingKey(null);
    }
  }

  async function handleToggleVisible(sec) {
    setError('');
    try {
      await homepageApi.update(sec.key, { visible: !sec.visible });
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function move(index, delta) {
    const nextIdx = index + delta;
    if (nextIdx < 0 || nextIdx >= sections.length) return;
    const reordered = [...sections];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(nextIdx, 0, moved);
    setSections(reordered);
    try {
      await homepageApi.reorder(reordered.map((s) => s.key));
    } catch (err) {
      setError(err.message);
      await load();
    }
  }

  return (
    <div>
      <div className="admin-header">
        <div>
          <h1>Homepage Management</h1>
          <p>
            Manage global contact details and each section&apos;s text, images,
            buttons, links, visibility, and display order.
          </p>
        </div>
      </div>

      {error && (
        <div className="admin-alert admin-alert--error" role="alert">
          {error}
        </div>
      )}
      {notice && (
        <div className="admin-alert admin-alert--success" role="status">
          {notice}
        </div>
      )}

      {/* Global Contact Settings (CMS-first, .env fallback) */}
      <form
        className="admin-card"
        style={{ marginBottom: 20, display: 'flex', flexDirection: 'column', gap: 14 }}
        onSubmit={handleSaveSettings}
      >
        <div>
          <strong style={{ fontSize: 16 }}>Global Contact Settings</strong>
          <p style={{ margin: '4px 0 0', fontSize: 13, color: '#526360' }}>
            Controls phone number, WhatsApp links, and email across Navbar,
            Footer, Privacy Policy, and Homepage. Leave blank to fall back to{' '}
            <code>frontend/.env</code>.
          </p>
        </div>
        <div className="admin-form-grid">
          <div className="admin-field">
            <label>WhatsApp Number (digits with country code)</label>
            <input
              type="text"
              placeholder="e.g. 918448441277"
              value={contactDraft.whatsappNumber}
              onChange={(e) =>
                setContactDraft({
                  ...contactDraft,
                  whatsappNumber: e.target.value,
                })
              }
            />
          </div>
          <div className="admin-field">
            <label>Display Phone Number</label>
            <input
              type="text"
              placeholder="e.g. +91 8448441277"
              value={contactDraft.contactPhone}
              onChange={(e) =>
                setContactDraft({
                  ...contactDraft,
                  contactPhone: e.target.value,
                })
              }
            />
          </div>
          <div className="admin-field">
            <label>Contact Email</label>
            <input
              type="email"
              placeholder="ajay.adlakha@infinityadvt.com"
              value={contactDraft.contactEmail}
              onChange={(e) =>
                setContactDraft({
                  ...contactDraft,
                  contactEmail: e.target.value,
                })
              }
            />
          </div>
        </div>
        <div className="admin-form-actions">
          <button type="submit" className="admin-btn" disabled={savingSettings}>
            {savingSettings ? 'Saving…' : 'Save Contact Settings'}
          </button>
        </div>
      </form>

      {loading ? (
        <div className="admin-empty">Loading homepage sections…</div>
      ) : sections.length === 0 ? (
        <div className="admin-empty">
          No homepage sections found. Run <code>npm run seed:cms</code> inside{' '}
          <code>backend/</code> to initialize all 12 sections.
        </div>
      ) : (
        <div className="admin-section-list">
          {sections.map((sec, idx) => {
            const isOpen = expandedKey === sec.key;
            const draft = drafts[sec.key] || {
              label: sec.label,
              visible: sec.visible,
              content: sec.content || {},
            };
            return (
              <div className="admin-section-card" key={sec.key}>
                <div className="admin-section-card__head">
                  <div className="admin-section-card__title">
                    <span>{sec.label}</span>
                    <span
                      className={`admin-badge admin-badge--${sec.visible ? 'published' : 'draft'}`}
                    >
                      {sec.visible ? 'Visible' : 'Hidden'}
                    </span>
                  </div>
                  <div className="admin-row-actions">
                    <button
                      type="button"
                      className="admin-btn admin-btn--ghost admin-btn--sm"
                      onClick={() => handleToggleVisible(sec)}
                    >
                      {sec.visible ? 'Hide' : 'Show'}
                    </button>
                    <button
                      type="button"
                      className="admin-btn admin-btn--sm"
                      onClick={() => setExpandedKey(isOpen ? null : sec.key)}
                    >
                      {isOpen ? 'Close' : 'Edit'}
                    </button>
                  </div>
                </div>

                {isOpen && (
                  <div className="admin-section-card__body">
                    <div className="admin-form-grid">
                      <div className="admin-field">
                        <label>Section Name</label>
                        <input
                          type="text"
                          value={draft.label}
                          onChange={(e) =>
                            updateDraft(sec.key, { label: e.target.value })
                          }
                        />
                      </div>
                      <div className="admin-field">
                        <label>Visibility</label>
                        <select
                          value={draft.visible ? 'true' : 'false'}
                          onChange={(e) =>
                            updateDraft(sec.key, {
                              visible: e.target.value === 'true',
                            })
                          }
                        >
                          <option value="true">Visible on site</option>
                          <option value="false">Hidden</option>
                        </select>
                      </div>
                    </div>

                    <HomepageSectionEditor
                      sectionKey={sec.key}
                      content={draft.content}
                      onChange={(content) => updateDraft(sec.key, { content })}
                    />

                    <div className="admin-form-actions">
                      <button
                        type="button"
                        className="admin-btn admin-btn--ghost"
                        onClick={() => setExpandedKey(null)}
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        className="admin-btn"
                        disabled={savingKey === sec.key}
                        onClick={() => handleSave(sec)}
                      >
                        {savingKey === sec.key ? 'Saving…' : 'Save Section'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
