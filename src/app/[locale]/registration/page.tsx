'use client';

import { useState } from 'react';
import { useLocale } from 'next-intl';
import { supabase } from '@/lib/supabase';

const COUNTRIES = [
  'الأردن / Jordan','السعودية / Saudi Arabia','الإمارات / UAE','مصر / Egypt',
  'العراق / Iraq','سوريا / Syria','لبنان / Lebanon','فلسطين / Palestine',
  'الكويت / Kuwait','قطر / Qatar','البحرين / Bahrain','عُمان / Oman',
  'المغرب / Morocco','تونس / Tunisia','الجزائر / Algeria','ليبيا / Libya',
  'السودان / Sudan','اليمن / Yemen','أخرى / Other',
];

export default function RegistrationPage() {
  const locale = useLocale();
  const isAr = locale === 'ar';

  const [form, setForm] = useState({
    name_ar: '', name_en: '', country: '', nationality: '',
    university: '', degree: '', specialization: '',
    membership_type: '', how_heard: '', phone: '', email: '',
    member_id: '', application_date: new Date().toISOString().split('T')[0],
    signature: '', agreed_to_terms: false,
  });
  const [photo, setPhoto] = useState<File | null>(null);
  const [status, setStatus] = useState<'idle'|'loading'|'success'|'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handle = (e: React.ChangeEvent<HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value }));
  };

  const submit = async () => {
    const required = ['name_ar','name_en','country','nationality','university','degree','specialization','membership_type','how_heard','phone','email','application_date'];
    for (const field of required) {
      if (!form[field as keyof typeof form]) {
        setErrorMsg(isAr ? 'يرجى ملء جميع الحقول الإلزامية *' : 'Please fill all required fields *');
        setStatus('error'); return;
      }
    }
    if (!form.agreed_to_terms) {
      setErrorMsg(isAr ? 'يجب الموافقة على الشروط' : 'You must agree to the terms');
      setStatus('error'); return;
    }
    setStatus('loading');

    let photo_url = '';
    if (photo) {
      const ext = photo.name.split('.').pop();
      const fileName = `${Date.now()}.${ext}`;
      const { data: uploadData } = await supabase.storage.from('photos').upload(fileName, photo);
      if (uploadData) {
        const { data: urlData } = supabase.storage.from('photos').getPublicUrl(fileName);
        photo_url = urlData.publicUrl;
      }
    }

    const { error } = await supabase.from('registrations').insert([{ ...form, photo_url }]);
    if (error) {
      setErrorMsg(error.message.includes('unique')
        ? (isAr ? 'هذا البريد الإلكتروني مسجل مسبقاً' : 'This email is already registered')
        : (isAr ? 'حدث خطأ، حاول مجدداً' : 'Something went wrong'));
      setStatus('error');
    } else {
      setStatus('success');
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '0.8rem 1rem',
    background: '#ffffff',
    border: '1px solid #e8dccc',
    borderRadius: '0.65rem', color: '#2b211a',
    WebkitTextFillColor: '#2b211a',
    caretColor: '#e8550a',
    pointerEvents: 'auto',
    position: 'relative',
    zIndex: 10,
    fontSize: '0.92rem', outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    textAlign: isAr ? 'right' : 'left',
    fontFamily: isAr ? 'var(--font-ar)' : 'var(--font-en)',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block', fontSize: '0.82rem', fontWeight: 600,
    color: 'var(--text-secondary)', marginBottom: '0.35rem',
    textAlign: isAr ? 'right' : 'left',
  };

  const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
    <div>
      <label style={labelStyle}>{label}</label>
      {children}
    </div>
  );

  if (status === 'success') return (
    <main style={{ minHeight: '100vh', padding: '8rem 1.5rem 6rem', maxWidth: '680px', margin: '0 auto', display: 'flex', alignItems: 'center' }}>
      <div className="card-warm" style={{ padding: '3.5rem', textAlign: 'center', width: '100%' }}>
        <div style={{ fontSize: '4rem', marginBottom: '1.25rem' }}>🎉</div>
        <h2 style={{ color: 'var(--text-primary)', fontWeight: 700, fontSize: '1.4rem', marginBottom: '0.75rem' }}>
          {isAr ? 'تم تقديم طلبك بنجاح!' : 'Application Submitted!'}
        </h2>
        <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>
          {isAr ? 'شكراً لتقديم طلب الانضمام. سنتواصل معك قريباً.' : 'Thank you for applying. We will be in touch soon.'}
        </p>
      </div>
    </main>
  );

  return (
    <main style={{ minHeight: '100vh', padding: '8rem 1.5rem 6rem', maxWidth: '760px', margin: '0 auto' }}>
      <style>{`.form-input { color: #2b211a !important; background: #ffffff !important; -webkit-text-fill-color: #2b211a !important; caret-color: #e8550a !important; }
.form-input:focus { border-color: rgba(232,85,10,0.5) !important; box-shadow: 0 0 0 3px rgba(232,85,10,0.07) !important; outline: none !important; }
.form-input::placeholder { color: #8a7d72 !important; }
.form-input:-webkit-autofill,
.form-input:-webkit-autofill:hover,
.form-input:-webkit-autofill:focus {
  -webkit-box-shadow: 0 0 0px 1000px #ffffff inset !important;
  -webkit-text-fill-color: #2b211a !important;
  border-color: #e8dccc !important;
}`}</style>

      <div style={{ marginBottom: '2.5rem', textAlign: isAr ? 'right' : 'left' }}>
        <h1 className="section-title">{isAr ? 'التسجيل' : 'Registration'}</h1>
        <div className="section-divider" />
        <p style={{ color: 'var(--text-muted)', marginTop: '0.75rem', fontSize: '0.95rem' }}>
          {isAr ? 'يرجى ملء جميع الحقول المطلوبة *' : 'Please fill all required fields *'}
        </p>
      </div>

      <div className="card-warm" style={{ padding: '2.5rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>

          {/* Name row */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="reg-grid-2">
            <Field label={isAr ? 'الاسم باللغة العربية *' : 'Name in Arabic *'}>
              <input name="name_ar" value={form.name_ar} onChange={handle} className="form-input" style={inputStyle} placeholder="الاسم الكامل بالعربية" />
            </Field>
            <Field label={isAr ? 'الاسم باللغة الإنجليزية *' : 'Name in English *'}>
              <input name="name_en" value={form.name_en} onChange={handle} className="form-input" style={inputStyle} placeholder="Full name in English" />
            </Field>
          </div>

          {/* Country + Nationality */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="reg-grid-2">
            <Field label={isAr ? 'البلد *' : 'Country *'}>
              <select name="country" value={form.country} onChange={handle} className="form-input" style={{ ...inputStyle, cursor: 'pointer' }}>
                <option value="">{isAr ? 'اختر البلد' : 'Select a Country'}</option>
                {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </Field>
            <Field label={isAr ? 'الجنسية *' : 'Nationality *'}>
              <input name="nationality" value={form.nationality} onChange={handle} className="form-input" style={inputStyle} placeholder={isAr ? 'مثال: أردني' : 'e.g. Jordanian'} />
            </Field>
          </div>

          {/* University */}
          <Field label={isAr ? 'الجامعة / المؤسسة *' : 'University / Institution *'}>
            <input name="university" value={form.university} onChange={handle} className="form-input" style={inputStyle} placeholder={isAr ? 'اسم الجامعة أو المؤسسة' : 'University or institution name'} />
          </Field>

          {/* Degree */}
          <Field label={isAr ? 'الدرجة العلمية *' : 'Academic Degree *'}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.6rem' }} className="degree-grid">
              {[
                { val: 'bachelor', ar: 'البكالوريوس', en: 'Bachelor' },
                { val: 'master', ar: 'الماجستير', en: 'Master' },
                { val: 'phd', ar: 'الدكتوراه', en: 'PhD' },
                { val: 'professor', ar: 'بروفيسور', en: 'Professor' },
              ].map(d => (
                <button key={d.val} type="button" onClick={() => setForm(f => ({ ...f, degree: d.val }))}
                  style={{
                    padding: '0.65rem', borderRadius: '0.6rem', fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer',
                    border: `1px solid ${form.degree === d.val ? 'rgba(232,85,10,0.6)' : 'rgba(30,45,61,0.9)'}`,
                    background: form.degree === d.val ? 'rgba(232,85,10,0.12)' : '#ffffff',
                    color: form.degree === d.val ? 'var(--accent-orange)' : '#5c4f44',
                    transition: 'all 0.2s ease',
                  }}>
                  {isAr ? d.ar : d.en}
                </button>
              ))}
            </div>
          </Field>

          {/* Specialization */}
          <Field label={isAr ? 'التخصص *' : 'Specialization *'}>
            <input name="specialization" value={form.specialization} onChange={handle} className="form-input" style={inputStyle} placeholder={isAr ? 'مثال: فلك، فيزياء، جيولوجيا...' : 'e.g. Astronomy, Physics, Geology...'} />
          </Field>

          {/* Membership type */}
          <Field label={isAr ? 'نوع العضوية *' : 'Membership Type *'}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.6rem' }} className="membership-grid">
              {[
                { val: 'active', ar: 'عضو عامل', en: 'Active Member' },
                { val: 'associate', ar: 'عضو منتسب', en: 'Associate Member' },
                { val: 'observer', ar: 'عضو مراقب', en: 'Observer Member' },
                { val: 'honorary', ar: 'عضو شرف', en: 'Honorary Member' },
              ].map(m => (
                <button key={m.val} type="button" onClick={() => setForm(f => ({ ...f, membership_type: m.val }))}
                  style={{
                    padding: '0.65rem', borderRadius: '0.6rem', fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer',
                    border: `1px solid ${form.membership_type === m.val ? 'rgba(232,85,10,0.6)' : 'rgba(30,45,61,0.9)'}`,
                    background: form.membership_type === m.val ? 'rgba(232,85,10,0.12)' : '#ffffff',
                    color: form.membership_type === m.val ? 'var(--accent-orange)' : '#5c4f44',
                    transition: 'all 0.2s ease',
                  }}>
                  {isAr ? m.ar : m.en}
                </button>
              ))}
            </div>
          </Field>

          {/* How heard */}
          <Field label={isAr ? 'كيف سمعت بنا؟ *' : 'How did you hear about us? *'}>
            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              {[
                { val: 'friend', ar: 'صديق', en: 'Friend' },
                { val: 'social', ar: 'تواصل اجتماعي', en: 'Social Media' },
                { val: 'website', ar: 'موقع إلكتروني', en: 'Website' },
              ].map(h => (
                <button key={h.val} type="button" onClick={() => setForm(f => ({ ...f, how_heard: h.val }))}
                  style={{
                    padding: '0.55rem 1.1rem', borderRadius: '9999px', fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer',
                    border: `1px solid ${form.how_heard === h.val ? 'rgba(232,85,10,0.6)' : 'rgba(30,45,61,0.9)'}`,
                    background: form.how_heard === h.val ? 'rgba(232,85,10,0.12)' : '#ffffff',
                    color: form.how_heard === h.val ? 'var(--accent-orange)' : '#5c4f44',
                    transition: 'all 0.2s ease',
                  }}>
                  {isAr ? h.ar : h.en}
                </button>
              ))}
            </div>
          </Field>

          {/* Phone + Email */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="reg-grid-2">
            <Field label={isAr ? 'رقم الهاتف مع رمز الدولة *' : 'Phone with Country Code *'}>
              <input name="phone" value={form.phone} onChange={handle} className="form-input" style={{ ...inputStyle, direction: 'ltr' }} placeholder="+962 7X XXX XXXX" />
            </Field>
            <Field label={isAr ? 'البريد الإلكتروني *' : 'Email Address *'}>
              <input name="email" type="email" value={form.email} onChange={handle} className="form-input" style={{ ...inputStyle, direction: 'ltr' }} placeholder="example@email.com" />
            </Field>
          </div>

          {/* Member ID + Date */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="reg-grid-2">
            <Field label={isAr ? 'رقم المعرف (اختياري)' : 'Member ID (optional)'}>
              <input name="member_id" value={form.member_id} onChange={handle} className="form-input" style={inputStyle} placeholder="JOSMM-XXXX" />
            </Field>
            <Field label={isAr ? 'تاريخ تقديم الطلب *' : 'Application Date *'}>
              <input name="application_date" type="date" value={form.application_date} onChange={handle} className="form-input" style={{ ...inputStyle, direction: 'ltr' }} />
            </Field>
          </div>

          {/* Signature */}
          <Field label={isAr ? 'التوقيع (الاسم كتوقيع)' : 'Signature (type your name)'}>
            <input name="signature" value={form.signature} onChange={handle} className="form-input" style={{ ...inputStyle, fontStyle: 'italic' }} placeholder={isAr ? 'اكتب اسمك كتوقيع' : 'Type your name as signature'} />
          </Field>

          {/* Photo upload */}
          <Field label={isAr ? 'صورة شخصية *' : 'Personal Photo *'}>
            <label style={{
              display: 'flex', alignItems: 'center', gap: '1rem',
              padding: '0.8rem 1rem', borderRadius: '0.65rem', cursor: 'pointer',
              border: '1px dashed rgba(232,85,10,0.3)',
              background: 'rgba(232,85,10,0.03)',
              transition: 'all 0.2s ease',
              flexDirection: isAr ? 'row-reverse' : 'row',
            }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-orange)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                {photo ? photo.name : (isAr ? 'اختر صورة شخصية' : 'Attach File — No File Selected')}
              </span>
              <input type="file" accept="image/*" style={{ display: 'none' }} onChange={e => setPhoto(e.target.files?.[0] || null)} />
            </label>
          </Field>

          {/* Terms */}
          <div style={{
            padding: '1rem', borderRadius: '0.65rem',
            background: 'rgba(232,85,10,0.04)',
            border: '1px solid rgba(232,85,10,0.15)',
          }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', marginBottom: '0.75rem', textAlign: isAr ? 'right' : 'left', lineHeight: 1.6 }}>
              {isAr ? 'بعد اطلاعي على الشروط والأحكام الخاصة بالجمعية الأردنية للشهب والنيازك:' : 'After reviewing the terms and conditions of the Jordanian Society for Meteors and Meteorites:'}
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexDirection: isAr ? 'row-reverse' : 'row' }}>
              {[
                { val: true, ar: 'أوافق', en: 'I Agree' },
                { val: false, ar: 'لا أوافق', en: 'I Disagree' },
              ].map(opt => (
                <button key={String(opt.val)} type="button"
                  onClick={() => setForm(f => ({ ...f, agreed_to_terms: opt.val }))}
                  style={{
                    padding: '0.55rem 1.5rem', borderRadius: '9999px', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer',
                    border: `1px solid ${form.agreed_to_terms === opt.val ? 'rgba(232,85,10,0.6)' : 'rgba(30,45,61,0.9)'}`,
                    background: form.agreed_to_terms === opt.val ? 'rgba(232,85,10,0.12)' : '#ffffff',
                    color: form.agreed_to_terms === opt.val ? 'var(--accent-orange)' : '#5c4f44',
                    transition: 'all 0.2s ease',
                  }}>
                  {isAr ? opt.ar : opt.en}
                </button>
              ))}
            </div>
          </div>

          {/* Error */}
          {status === 'error' && (
            <div style={{ padding: '0.85rem 1rem', background: 'rgba(200,57,30,0.08)', border: '1px solid rgba(200,57,30,0.25)', borderRadius: '0.65rem', color: '#e8550a', fontSize: '0.875rem', textAlign: isAr ? 'right' : 'left' }}>
              ⚠️ {errorMsg}
            </div>
          )}

          {/* Submit */}
          <button onClick={submit} disabled={status === 'loading'} className="btn-glow btn-primary"
            style={{ width: '100%', justifyContent: 'center', fontSize: '1rem', padding: '0.95rem', marginTop: '0.5rem', opacity: status === 'loading' ? 0.7 : 1 }}>
            {status === 'loading' ? (isAr ? 'جارٍ الإرسال...' : 'Submitting...') : (isAr ? '✦ إرسال الطلب' : '✦ Submit Application')}
          </button>

        </div>
      </div>
    </main>
  );
}
