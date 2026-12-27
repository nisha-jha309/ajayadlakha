import { lazy, Suspense } from 'react';
import MediaField from '@/components/admin/MediaField';

const LazyIconPicker = lazy(() => import('@/components/admin/IconPicker'));

function IconField({ label, value, onChange }) {
  return (
    <Suspense
      fallback={
        <div className="admin-field">
          <label>{label}</label>
          <span style={{ fontSize: 12, color: '#526360' }}>Loading icons…</span>
        </div>
      }
    >
      <LazyIconPicker label={label} value={value} onChange={onChange} />
    </Suspense>
  );
}

function TextInput({ label, value, onChange, placeholder = '' }) {
  return (
    <div className="admin-field">
      <label>{label}</label>
      <input
        type="text"
        value={value || ''}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

function TextArea({ label, value, onChange, rows = 3 }) {
  return (
    <div className="admin-field">
      <label>{label}</label>
      <textarea
        rows={rows}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

function StringList({ label, addLabel, items = [], onChange }) {
  return (
    <div className="admin-array-box">
      <div className="admin-array-box__head">
        <strong>{label}</strong>
        <button
          type="button"
          className="admin-btn admin-btn--ghost admin-btn--sm"
          onClick={() => onChange([...items, ''])}
        >
          + {addLabel}
        </button>
      </div>
      {items.map((item, idx) => (
        <div
          key={idx}
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr auto',
            gap: 8,
            alignItems: 'center',
          }}
        >
          <input
            type="text"
            style={{
              width: '100%',
              padding: '9px 12px',
              border: '1px solid #c6d4cf',
              borderRadius: 6,
              fontSize: 14,
            }}
            value={item}
            onChange={(e) =>
              onChange(items.map((v, i) => (i === idx ? e.target.value : v)))
            }
          />
          <button
            type="button"
            className="admin-btn admin-btn--danger admin-btn--sm"
            onClick={() => onChange(items.filter((_, i) => i !== idx))}
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}

function ObjectList({ label, addLabel, items = [], emptyItem, onChange, renderItem }) {
  function update(idx, patch) {
    onChange(items.map((item, i) => (i === idx ? { ...item, ...patch } : item)));
  }

  return (
    <div className="admin-array-box">
      <div className="admin-array-box__head">
        <strong>{label}</strong>
        <button
          type="button"
          className="admin-btn admin-btn--ghost admin-btn--sm"
          onClick={() => onChange([...items, { ...emptyItem }])}
        >
          + {addLabel}
        </button>
      </div>
      {items.map((item, idx) => (
        <div
          key={idx}
          className="admin-card"
          style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}
        >
          {renderItem(item, idx, (patch) => update(idx, patch))}
          <div>
            <button
              type="button"
              className="admin-btn admin-btn--danger admin-btn--sm"
              onClick={() => onChange(items.filter((_, i) => i !== idx))}
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function HomepageSectionEditor({ sectionKey, content = {}, onChange }) {
  const set = (field, val) => onChange({ ...content, [field]: val });

  switch (sectionKey) {
    case 'hero':
      return (
        <>
          <TextInput label="Eyebrow" value={content.eyebrow} onChange={(v) => set('eyebrow', v)} />
          <div className="admin-form-grid">
            <TextInput label="Heading" value={content.heading} onChange={(v) => set('heading', v)} />
            <TextInput label="Highlighted Heading" value={content.headingAccent} onChange={(v) => set('headingAccent', v)} />
          </div>
          <TextArea label="Description" value={content.description} onChange={(v) => set('description', v)} />
          <div className="admin-form-grid">
            <TextInput label="Button Text" value={content.ctaLabel} onChange={(v) => set('ctaLabel', v)} />
            <TextInput label="Button Link" value={content.ctaHref} onChange={(v) => set('ctaHref', v)} />
            <TextInput label="Proof Number (e.g. 30+)" value={content.proofNumber} onChange={(v) => set('proofNumber', v)} />
            <TextInput label="Proof Title" value={content.proofTitle} onChange={(v) => set('proofTitle', v)} />
            <TextInput label="Proof Subtitle" value={content.proofSubtitle} onChange={(v) => set('proofSubtitle', v)} />
            <TextInput label="Portrait Alt Text" value={content.portraitAlt} onChange={(v) => set('portraitAlt', v)} />
            <TextInput label="Credential Name" value={content.credentialName} onChange={(v) => set('credentialName', v)} />
            <TextInput label="Credential Subtitle" value={content.credentialSubtitle} onChange={(v) => set('credentialSubtitle', v)} />
          </div>
          <MediaField label="Portrait Image URL" value={content.portraitUrl} onChange={(v) => set('portraitUrl', v)} />
        </>
      );

    case 'trust':
      return (
        <>
          <TextInput label="Eyebrow" value={content.eyebrow} onChange={(v) => set('eyebrow', v)} />
          <ObjectList
            label="Client Brands"
            addLabel="Add Brand"
            items={content.brands}
            emptyItem={{ name: '', logoUrl: '' }}
            onChange={(v) => set('brands', v)}
            renderItem={(brand, _i, update) => (
              <div className="admin-form-grid">
                <TextInput label="Brand Name" value={brand.name} onChange={(v) => update({ name: v })} />
                <MediaField label="Logo" value={brand.logoUrl} acceptTypes={['image', 'svg']} onChange={(v) => update({ logoUrl: v })} />
              </div>
            )}
          />
        </>
      );

    case 'challenge':
      return (
        <>
          <TextInput label="Eyebrow" value={content.eyebrow} onChange={(v) => set('eyebrow', v)} />
          <TextInput label="Heading" value={content.heading} onChange={(v) => set('heading', v)} />
          <TextArea label="Lead Text" value={content.lead} onChange={(v) => set('lead', v)} />
          <StringList
            label="Questions"
            addLabel="Add Question"
            items={content.questions}
            onChange={(v) => set('questions', v)}
          />
        </>
      );

    case 'diagnosis':
      return (
        <>
          <TextInput label="Eyebrow" value={content.eyebrow} onChange={(v) => set('eyebrow', v)} />
          <TextInput label="Heading" value={content.heading} onChange={(v) => set('heading', v)} />
          <TextArea label="Description" value={content.description} onChange={(v) => set('description', v)} />
          <div className="admin-form-grid">
            <TextInput label="Submit Button Text" value={content.buttonLabel} onChange={(v) => set('buttonLabel', v)} />
            <TextInput label="WhatsApp Message Prefix" value={content.whatsappPrefix} onChange={(v) => set('whatsappPrefix', v)} />
          </div>
        </>
      );

    case 'benefits':
      return (
        <>
          <div className="admin-form-grid">
            <TextInput label="Eyebrow" value={content.eyebrow} onChange={(v) => set('eyebrow', v)} />
            <TextInput label="Heading" value={content.heading} onChange={(v) => set('heading', v)} />
          </div>
          <ObjectList
            label="Benefit Cards"
            addLabel="Add Card"
            items={content.cards}
            emptyItem={{ title: '', text: '', iconKey: 'valuation' }}
            onChange={(v) => set('cards', v)}
            renderItem={(card, _i, update) => (
              <>
                <div className="admin-form-grid">
                  <TextInput label="Title" value={card.title} onChange={(v) => update({ title: v })} />
                  <IconField label="Icon" value={card.iconKey} onChange={(v) => update({ iconKey: v })} />
                </div>
                <TextArea label="Description" rows={2} value={card.text} onChange={(v) => update({ text: v })} />
              </>
            )}
          />
        </>
      );

    case 'framework':
      return (
        <>
          <TextInput label="Eyebrow" value={content.eyebrow} onChange={(v) => set('eyebrow', v)} />
          <TextInput label="Heading" value={content.heading} onChange={(v) => set('heading', v)} />
          <TextArea label="Lead Text" value={content.lead} onChange={(v) => set('lead', v)} />
          <ObjectList
            label="Framework Steps"
            addLabel="Add Step"
            items={content.steps}
            emptyItem={{ num: '', title: '', text: '', iconKey: '' }}
            onChange={(v) => set('steps', v)}
            renderItem={(step, _i, update) => (
              <>
                <div className="admin-form-grid">
                  <TextInput label="Step Number (e.g. 01)" value={step.num} onChange={(v) => update({ num: v })} />
                  <IconField label="Icon" value={step.iconKey} onChange={(v) => update({ iconKey: v })} />
                </div>
                <TextInput label="Title" value={step.title} onChange={(v) => update({ title: v })} />
                <TextArea label="Description" rows={2} value={step.text} onChange={(v) => update({ text: v })} />
              </>
            )}
          />
        </>
      );

    case 'manual':
      return (
        <>
          <TextInput label="Eyebrow" value={content.eyebrow} onChange={(v) => set('eyebrow', v)} />
          <TextInput label="Heading" value={content.heading} onChange={(v) => set('heading', v)} />
          <TextArea label="Lead Text" value={content.lead} onChange={(v) => set('lead', v)} />
          <ObjectList
            label="Pricing Plans"
            addLabel="Add Plan"
            items={content.plans}
            emptyItem={{
              name: '',
              price: '',
              featured: false,
              ctaLabel: 'Enquire on WhatsApp ↗',
              whatsappNumber: '',
              enquiry: '',
              items: [],
            }}
            onChange={(v) => set('plans', v)}
            renderItem={(plan, _i, update) => (
              <>
                <div className="admin-form-grid">
                  <TextInput label="Plan Name" value={plan.name} onChange={(v) => update({ name: v })} />
                  <TextInput label="Price" value={plan.price} onChange={(v) => update({ price: v })} />
                  <TextInput label="Button Text" value={plan.ctaLabel} placeholder="Enquire on WhatsApp ↗" onChange={(v) => update({ ctaLabel: v })} />
                  <TextInput label="Plan WhatsApp Number (optional)" value={plan.whatsappNumber} placeholder="Uses section number if blank" onChange={(v) => update({ whatsappNumber: v })} />
                  <TextInput label="WhatsApp Enquiry Text" value={plan.enquiry} onChange={(v) => update({ enquiry: v })} />
                  <div className="admin-field">
                    <label>Highlighted / Featured</label>
                    <select
                      value={plan.featured ? 'true' : 'false'}
                      onChange={(e) => update({ featured: e.target.value === 'true' })}
                    >
                      <option value="false">No</option>
                      <option value="true">Yes (Dark card)</option>
                    </select>
                  </div>
                </div>
                <StringList
                  label="Plan Features"
                  addLabel="Add Feature"
                  items={plan.items}
                  onChange={(v) => update({ items: v })}
                />
              </>
            )}
          />
          <div className="admin-form-grid">
            <TextInput label="Workshop Title" value={content.workshopTitle} onChange={(v) => set('workshopTitle', v)} />
            <TextInput label="Workshop Button Text" value={content.workshopCtaLabel} onChange={(v) => set('workshopCtaLabel', v)} />
            <TextInput
              label="WhatsApp Phone Number"
              value={content.whatsappNumber}
              placeholder="919210299959"
              onChange={(v) => set('whatsappNumber', v)}
            />
          </div>
          <TextArea label="Workshop Description" rows={2} value={content.workshopText} onChange={(v) => set('workshopText', v)} />
          <TextInput label="Delivered For Note" value={content.deliveredNote} onChange={(v) => set('deliveredNote', v)} />
        </>
      );

    case 'about':
      return (
        <>
          <TextInput label="Eyebrow" value={content.eyebrow} onChange={(v) => set('eyebrow', v)} />
          <TextInput label="Heading" value={content.heading} onChange={(v) => set('heading', v)} />
          <TextArea label="Quote / Lead" rows={2} value={content.lead} onChange={(v) => set('lead', v)} />
          <div className="admin-form-grid">
            <TextInput label="Name" value={content.name} onChange={(v) => set('name', v)} />
            <TextInput label="Button Text" value={content.ctaLabel} onChange={(v) => set('ctaLabel', v)} />
            <TextInput label="Button Link" value={content.ctaHref} onChange={(v) => set('ctaHref', v)} />
          </div>
          <StringList
            label="Bio Paragraphs"
            addLabel="Add Paragraph"
            items={content.bioParagraphs}
            onChange={(v) => set('bioParagraphs', v)}
          />
        </>
      );

    case 'book':
      return (
        <>
          <TextInput label="Eyebrow" value={content.eyebrow} onChange={(v) => set('eyebrow', v)} />
          <TextInput label="Heading" value={content.heading} onChange={(v) => set('heading', v)} />
          <TextArea label="Description" value={content.lead} onChange={(v) => set('lead', v)} />
          <div className="admin-form-grid">
            <TextInput label="Button Text" value={content.ctaLabel} onChange={(v) => set('ctaLabel', v)} />
            <TextInput
              label="WhatsApp Phone Number"
              value={content.whatsappNumber}
              placeholder="919210299959"
              onChange={(v) => set('whatsappNumber', v)}
            />
            <TextInput label="WhatsApp Order Message" value={content.whatsappMessage} onChange={(v) => set('whatsappMessage', v)} />
            <TextInput label="Cover Image Alt Text" value={content.coverImageAlt} onChange={(v) => set('coverImageAlt', v)} />
          </div>
          <MediaField label="Book Cover Image URL" value={content.coverImageUrl} onChange={(v) => set('coverImageUrl', v)} />
        </>
      );

    case 'testimonials':
      return (
        <>
          <TextInput label="Eyebrow" value={content.eyebrow} onChange={(v) => set('eyebrow', v)} />
          <ObjectList
            label="Testimonial Slides"
            addLabel="Add Testimonial"
            items={content.slides}
            emptyItem={{ quote: '', avatarUrl: '', name: '', role: '' }}
            onChange={(v) => set('slides', v)}
            renderItem={(slide, _i, update) => (
              <>
                <TextArea label="Quote" rows={2} value={slide.quote} onChange={(v) => update({ quote: v })} />
                <div className="admin-form-grid">
                  <TextInput label="Client Name" value={slide.name} placeholder="e.g. Sougat Chatterjee" onChange={(v) => update({ name: v })} />
                  <TextInput label="Role / Company" value={slide.role} placeholder="e.g. CEO, Apollo Hospitals" onChange={(v) => update({ role: v })} />
                </div>
                <MediaField label="Client Photo URL" value={slide.avatarUrl} onChange={(v) => update({ avatarUrl: v })} />
              </>
            )}
          />
        </>
      );

    case 'insights':
      return (
        <>
          <div className="admin-form-grid">
            <TextInput label="Eyebrow" value={content.eyebrow} onChange={(v) => set('eyebrow', v)} />
            <TextInput label="Heading" value={content.heading} onChange={(v) => set('heading', v)} />
            <TextInput label="Button Text" value={content.ctaLabel} onChange={(v) => set('ctaLabel', v)} />
            <TextInput label="Button Link" value={content.ctaHref} onChange={(v) => set('ctaHref', v)} />
          </div>
          <ObjectList
            label="Featured Articles"
            addLabel="Add Article"
            items={content.articles}
            emptyItem={{ category: '', title: '', iconKey: '' }}
            onChange={(v) => set('articles', v)}
            renderItem={(art, _i, update) => (
              <div className="admin-form-grid">
                <TextInput label="Category" value={art.category} onChange={(v) => update({ category: v })} />
                <TextInput label="Title" value={art.title} onChange={(v) => update({ title: v })} />
                <IconField label="Icon" value={art.iconKey} onChange={(v) => update({ iconKey: v })} />
              </div>
            )}
          />
        </>
      );

    case 'contact':
      return (
        <>
          <TextInput label="Eyebrow" value={content.eyebrow} onChange={(v) => set('eyebrow', v)} />
          <TextInput label="Heading" value={content.heading} onChange={(v) => set('heading', v)} />
          <TextArea label="Description" value={content.lead} onChange={(v) => set('lead', v)} />
          <div className="admin-form-grid">
            <TextInput label="Primary Button Text" value={content.primaryLabel} onChange={(v) => set('primaryLabel', v)} />
            <TextInput label="Primary Button Link" value={content.primaryHref} onChange={(v) => set('primaryHref', v)} />
            <TextInput label="Secondary Button Text" value={content.secondaryLabel} onChange={(v) => set('secondaryLabel', v)} />
            <TextInput label="Secondary Button Link" value={content.secondaryHref} onChange={(v) => set('secondaryHref', v)} />
          </div>
        </>
      );

    default:
      return (
        <p style={{ fontSize: 13, color: '#526360', margin: 0 }}>
          No custom form fields defined for section <code>{sectionKey}</code>.
        </p>
      );
  }
}
