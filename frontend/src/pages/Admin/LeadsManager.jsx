import { useEffect, useState } from 'react';
import { leadsApi } from '@/services/adminApi';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import AdminTable from '@/components/admin/AdminTable';
import ConfirmDialog from '@/components/admin/ConfirmDialog';

export default function LeadsManager() {
  useDocumentTitle('Diagnosis Leads | BrandShaala CMS');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  async function load() {
    setLoading(true);
    try {
      const res = await leadsApi.list();
      setItems(res.items || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleDelete() {
    if (!deleteTarget) return;
    setError('');
    try {
      await leadsApi.remove(deleteTarget._id);
      setDeleteTarget(null);
      setNotice('Lead deleted.');
      await load();
    } catch (err) {
      setError(err.message);
      setDeleteTarget(null);
    }
  }

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'company', label: 'Company' },
    { key: 'phone', label: 'Phone' },
    {
      key: 'website',
      label: 'Website',
      render: (row) => row.website || '—',
    },
    {
      key: 'emailSent',
      label: 'Email',
      render: (row) => (
        <span
          className={`admin-badge admin-badge--${row.emailSent ? 'published' : 'draft'}`}
        >
          {row.emailSent ? 'Sent' : 'Not sent'}
        </span>
      ),
    },
    {
      key: 'createdAt',
      label: 'Date',
      render: (row) => new Date(row.createdAt).toLocaleDateString(),
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => (
        <button
          type="button"
          className="admin-btn admin-btn--danger admin-btn--sm"
          onClick={() => setDeleteTarget(row)}
        >
          Delete
        </button>
      ),
    },
  ];

  return (
    <div>
      <div className="admin-header">
        <div>
          <h1>Diagnosis Leads</h1>
          <p>
            Submissions from the Brand Clarity Score form on the Homepage. Email
            notifications send automatically once SMTP env vars are set in{' '}
            <code>backend/.env</code>.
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

      {loading ? (
        <div className="admin-empty">Loading leads…</div>
      ) : (
        <AdminTable
          columns={columns}
          rows={items}
          emptyText="No diagnosis leads yet."
        />
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete lead?"
        message={`Remove diagnosis request from "${deleteTarget?.name || ''}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
