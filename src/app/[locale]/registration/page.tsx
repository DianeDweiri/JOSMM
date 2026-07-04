'use client';

import { useState, useCallback } from 'react';
import { useLocale } from 'next-intl';
import { supabase } from '@/lib/supabase';

const COUNTRIES = [
  'الأردن / Jordan','السعودية / Saudi Arabia','الإمارات / UAE','مصر / Egypt',
  'العراق / Iraq','سوريا / Syria','لبنان / Lebanon','فلسطين / Palestine',
  'الكويت / Kuwait','قطر / Qatar','البحرين / Bahrain','عُمان / Oman',
  'المغرب / Morocco','تونس / Tunisia','الجزائر / Algeria','ليبيا / Libya',
  'السودان / Sudan','اليمن / Yemen','أخرى / Other',
];

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '0.85rem 1rem',
  background: '#fff',
  border: '1px solid #ddd',
  borderRadius: '0.65rem',
  color: '#222',
  fontSize: '0.95rem',
  outline: 'none',
  boxSizing: 'border-box',
  fontFamily: 'inherit',
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: '0.82rem',
  fontWeight: 600,
  color: '#5c4f44',
  marginBottom: '0.35rem',
};

export default function RegistrationPage() {
  const locale = useLocale();
  const isAr = locale === 'ar';

  const [nameAr, setNameAr] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [country, setCountry] = useState('');
  const [nationality, setNationality] = useState('');
  const [university, setUniversity] = useState('');
  const [degree, setDegree] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [membershipType, setMembershipType] = useState('');
  const [howHeard, setHowHeard] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [memberId, setMemberId] = useState('');
  const [applicationDate, setApplicationDate] = useState(new Date().toISOString().split('T')[0]);
  const [signature, setSignature] = useState('');
  const [photo, setPhoto] = useState<File | null>(null);
  const [agreed, setAgreed] = useState<boolean | null>(null);
  const [status, setStatus] = useState<'idle'|'loading'|'success'|'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const submit = useCallback(async () => {
    if (!nameAr || !nameEn || !country || !nationality || !university || !degree || !specialization || !membershipType || !howHeard || !phone || !email) {
      setErrorMsg(isAr ? 'يرجى ملء جميع الحقول الإلزامية *' : 'Please fill all required fields *');
      setStatus('error');
      return;
    }
    if (agreed !== true) {
      setErrorMsg(isAr ? 'يجب الموافقة على الشروط' : 'You must agree to the terms');
      setStatus('error');
      return;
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

    const { error } = await supabase.from('registrations').insert([{
      name_ar: nameAr, name_en: nameEn, country, nationality,
      university, degree, specialization, membership_type: membershipType,
      how_heard: howHeard, phone, email, member_id: memberId,
      application_date: applicationDate, signature, photo_url,
      agreed_to_terms: agreed,
    }]);

    if (error) {
      setErrorMsg(error.message.includes('unique')
        ? (isAr ? 'هذا البريد الإلكتروني مسجل مسبقاً' : 'This email is already registered')
        : (isAr ? 'حدث خطأ، حاول مجدداً' : 'Something went wrong'));
      setStatus('error');
    } else {
      setStatus('success');
    }
  }, [nameAr, nameEn, country, nationality, university, degree, specialization, membershipType, howHeard, phone, email, memberId, applicationDate, signature, photo, agreed, isAr]);

  const ToggleGroup = ({ options, value, onChange }: {
    options: { val: string; ar: string; en: string }[];
    value: string;
    onChange: (v: string) => void;
  }) => (
    <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
      {options.map(o => (
        <button key={o.val} type="button" onClick={() => onChange(o.val)} style={{
          padding: '0.6rem 1.1rem', borderRadius: '9999px',
          fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer',
          border: `1.5px solid ${value === o.val ? '#e8550a' : '#ddd'}`,
          background: value === o.val ? 'rgba(232,85,10,0.08)' : '#fff',
          color: value === o.val ? '#e8550a' : '#5c4f44',
          transition: 'all 0.2s ease',
        }}>
          {isAr ? o.ar : o.en}
        </button>
      ))}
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
          {isAr ? 'شكراً لانضمامك! سنتواصل معك قريباً.' : 'Thank you for joining us! We will be in touch soon.'}
        </p>
      </div>
    </main>
  );

  return (
    <main style={{ minHeight: '100vh', padding: '8rem 1.5rem 6rem', maxWidth: '760px', margin: '0 auto' }}>
      <div style={{ marginBottom: '2.5rem', textAlign: isAr ? 'right' : 'left' }}>
        <h1 className="section-title">{isAr ? 'التسجيل' : 'Registration'}</h1>
        <div className="section-divider" />
        <p style={{ color: 'var(--text-muted)', marginTop: '0.75rem', fontSize: '0.95rem' }}>
          {isAr ? 'يرجى ملء جميع الحقول المطلوبة *' : 'Please fill all required fields *'}
        </p>
      </div>

      <div className="card-warm" style={{ padding: '2.5rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

          {/* Names */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ ...labelStyle, textAlign: isAr ? 'right' : 'left' }}>
                {isAr ? 'الاسم باللغة العربية *' : 'Name in Arabic *'}
              </label>
              <input
                type="text" value={nameAr}
                onChange={e => setNameAr(e.target.value)}
                style={{ ...inputStyle, textAlign: 'right' }}
                placeholder="الاسم الكامل بالعربية"
              />
            </div>
            <div>
              <label style={{ ...labelStyle, textAlign: isAr ? 'right' : 'left' }}>
                {isAr ? 'الاسم باللغة الإنجليزية *' : 'Name in English *'}
              </label>
              <input
                type="text" value={nameEn}
                onChange={e => setNameEn(e.target.value)}
                style={{ ...inputStyle, textAlign: 'left' }}
                placeholder="Full name in English"
              />
            </div>
          </div>

          {/* Country + Nationality */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ ...labelStyle, textAlign: isAr ? 'right' : 'left' }}>
                {isAr ? 'البلد *' : 'Country *'}
              </label>
              <select value={country} onChange={e => setCountry(e.target.value)}
                style={{ ...inputStyle, cursor: 'pointer', textAlign: isAr ? 'right' : 'left' }}>
                <option value="">{isAr ? 'اختر البلد' : 'Select a Country'}</option>
                {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label style={{ ...labelStyle, textAlign: isAr ? 'right' : 'left' }}>
                {isAr ? 'الجنسية *' : 'Nationality *'}
              </label>
              <input type="text" value={nationality}
                onChange={e => setNationality(e.target.value)}
                style={{ ...inputStyle, textAlign: isAr ? 'right' : 'left' }}
                placeholder={isAr ? 'مثال: أردني' : 'e.g. Jordanian'}
              />
            </div>
          </div>

          {/* University */}
          <div>
            <label style={{ ...labelStyle, textAlign: isAr ? 'right' : 'left' }}>
              {isAr ? 'الجامعة / المؤسسة *' : 'University / Institution *'}
            </label>
            <input type="text" value={university}
              onChange={e => setUniversity(e.target.value)}
              style={{ ...inputStyle, textAlign: isAr ? 'right' : 'left' }}
              placeholder={isAr ? 'اسم الجامعة أو المؤسسة' : 'University or institution name'}
            />
          </div>

          {/* Degree */}
          <div>
            <label style={{ ...labelStyle, textAlign: isAr ? 'right' : 'left' }}>
              {isAr ? 'الدرجة العلمية *' : 'Academic Degree *'}
            </label>
            <ToggleGroup
              value={degree} onChange={setDegree}
              options={[
                { val: 'bachelor', ar: 'البكالوريوس', en: 'Bachelor' },
                { val: 'master', ar: 'الماجستير', en: 'Master' },
                { val: 'phd', ar: 'الدكتوراه', en: 'PhD' },
                { val: 'professor', ar: 'بروفيسور', en: 'Professor' },
              ]}
            />
          </div>

          {/* Specialization */}
          <div>
            <label style={{ ...labelStyle, textAlign: isAr ? 'right' : 'left' }}>
              {isAr ? 'التخصص *' : 'Specialization *'}
            </label>
            <input type="text" value={specialization}
              onChange={e => setSpecialization(e.target.value)}
              style={{ ...inputStyle, textAlign: isAr ? 'right' : 'left' }}
              placeholder={isAr ? 'مثال: فلك، فيزياء...' : 'e.g. Astronomy, Physics...'}
            />
          </div>

          {/* Membership */}
          <div>
            <label style={{ ...labelStyle, textAlign: isAr ? 'right' : 'left' }}>
              {isAr ? 'نوع العضوية *' : 'Membership Type *'}
            </label>
            <ToggleGroup
              value={membershipType} onChange={setMembershipType}
              options={[
                { val: 'active', ar: 'عضو عامل', en: 'Active Member' },
                { val: 'associate', ar: 'عضو منتسب', en: 'Associate Member' },
                { val: 'observer', ar: 'عضو مراقب', en: 'Observer Member' },
                { val: 'honorary', ar: 'عضو شرف', en: 'Honorary Member' },
              ]}
            />
          </div>

          {/* How heard */}
          <div>
            <label style={{ ...labelStyle, textAlign: isAr ? 'right' : 'left' }}>
              {isAr ? 'كيف سمعت بنا؟ *' : 'How did you hear about us? *'}
            </label>
            <ToggleGroup
              value={howHeard} onChange={setHowHeard}
              options={[
                { val: 'friend', ar: 'صديق', en: 'Friend' },
                { val: 'social', ar: 'تواصل اجتماعي', en: 'Social Media' },
                { val: 'website', ar: 'موقع إلكتروني', en: 'Website' },
              ]}
            />
          </div>

          {/* Phone + Email */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ ...labelStyle, textAlign: isAr ? 'right' : 'left' }}>
                {isAr ? 'رقم الهاتف مع رمز الدولة *' : 'Phone with Country Code *'}
              </label>
              <input type="tel" value={phone}
                onChange={e => setPhone(e.target.value)}
                style={{ ...inputStyle, direction: 'ltr' }}
                placeholder="+962 7X XXX XXXX"
              />
            </div>
            <div>
              <label style={{ ...labelStyle, textAlign: isAr ? 'right' : 'left' }}>
                {isAr ? 'البريد الإلكتروني *' : 'Email Address *'}
              </label>
              <input type="email" value={email}
                onChange={e => setEmail(e.target.value)}
                style={{ ...inputStyle, direction: 'ltr' }}
                placeholder="example@email.com"
              />
            </div>
          </div>

          {/* Member ID + Date */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ ...labelStyle, textAlign: isAr ? 'right' : 'left' }}>
                {isAr ? 'رقم المعرف (اختياري)' : 'Member ID (optional)'}
              </label>
              <input type="text" value={memberId}
                onChange={e => setMemberId(e.target.value)}
                style={{ ...inputStyle, textAlign: isAr ? 'right' : 'left' }}
                placeholder="JOSMM-XXXX"
              />
            </div>
            <div>
              <label style={{ ...labelStyle, textAlign: isAr ? 'right' : 'left' }}>
                {isAr ? 'تاريخ تقديم الطلب *' : 'Application Date *'}
              </label>
              <input type="date" value={applicationDate}
                onChange={e => setApplicationDate(e.target.value)}
                style={{ ...inputStyle, direction: 'ltr' }}
              />
            </div>
          </div>

          {/* Signature */}
          <div>
            <label style={{ ...labelStyle, textAlign: isAr ? 'right' : 'left' }}>
              {isAr ? 'التوقيع (الاسم كتوقيع)' : 'Signature (type your name)'}
            </label>
            <input type="text" value={signature}
              onChange={e => setSignature(e.target.value)}
              style={{ ...inputStyle, fontStyle: 'italic', textAlign: isAr ? 'right' : 'left' }}
              placeholder={isAr ? 'اكتب اسمك كتوقيع' : 'Type your name as signature'}
            />
          </div>

          {/* Photo */}
          <div>
            <label style={{ ...labelStyle, textAlign: isAr ? 'right' : 'left' }}>
              {isAr ? 'صورة شخصية' : 'Personal Photo'}
            </label>
            <label style={{
              display: 'flex', alignItems: 'center', gap: '0.75rem',
              padding: '0.85rem 1rem', borderRadius: '0.65rem', cursor: 'pointer',
              border: '1.5px dashed #ddd', background: '#fafafa',
              flexDirection: isAr ? 'row-reverse' : 'row',
            }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e8550a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="17 8 12 3 7 8"/>
                <line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
              <span style={{ color: '#8a7d72', fontSize: '0.875rem' }}>
                {photo ? photo.name : (isAr ? 'اختر صورة شخصية' : 'Choose a photo')}
              </span>
              <input type="file" accept="image/*" style={{ display: 'none' }}
                onChange={e => setPhoto(e.target.files?.[0] || null)} />
            </label>
          </div>

          {/* Terms */}
          <div style={{
            padding: '1rem 1.25rem', borderRadius: '0.75rem',
            background: 'rgba(232,85,10,0.04)', border: '1px solid rgba(232,85,10,0.15)',
          }}>
            <p style={{ color: '#5c4f44', fontSize: '0.85rem', marginBottom: '0.85rem', textAlign: isAr ? 'right' : 'left', lineHeight: 1.6 }}>
              {isAr ? 'بعد اطلاعي على الشروط والأحكام الخاصة بالجمعية الأردنية للشهب والنيازك:' : 'After reviewing the terms and conditions of the Jordanian Society for Meteors and Meteorites:'}
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexDirection: isAr ? 'row-reverse' : 'row' }}>
              {[
                { val: true, ar: 'أوافق', en: 'I Agree' },
                { val: false, ar: 'لا أوافق', en: 'I Disagree' },
              ].map(opt => (
                <button key={String(opt.val)} type="button"
                  onClick={() => setAgreed(opt.val)}
                  style={{
                    padding: '0.55rem 1.5rem', borderRadius: '9999px',
                    fontSize: '0.875rem', fontWeight: 600, cursor: 'pointer',
                    border: `1.5px solid ${agreed === opt.val ? '#e8550a' : '#ddd'}`,
                    background: agreed === opt.val ? 'rgba(232,85,10,0.08)' : '#fff',
                    color: agreed === opt.val ? '#e8550a' : '#5c4f44',
                    transition: 'all 0.2s ease',
                  }}>
                  {isAr ? opt.ar : opt.en}
                </button>
              ))}
            </div>
          </div>

          {/* Error */}
          {status === 'error' && (
            <div style={{
              padding: '0.85rem 1rem', background: 'rgba(200,57,30,0.06)',
              border: '1px solid rgba(200,57,30,0.2)', borderRadius: '0.65rem',
              color: '#c8391e', fontSize: '0.875rem', textAlign: isAr ? 'right' : 'left',
            }}>
              ⚠️ {errorMsg}
            </div>
          )}

          {/* Submit */}
          <button onClick={submit} disabled={status === 'loading'}
            className="btn-glow btn-primary"
            style={{ width: '100%', justifyContent: 'center', fontSize: '1rem', padding: '0.95rem', opacity: status === 'loading' ? 0.7 : 1 }}>
            {status === 'loading'
              ? (isAr ? 'جارٍ الإرسال...' : 'Submitting...')
              : (isAr ? '✦ إرسال الطلب' : '✦ Submit Application')}
          </button>

        </div>
      </div>
    </main>
  );
}
