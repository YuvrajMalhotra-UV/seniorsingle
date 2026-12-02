import { useState } from 'react';
import { Check, Copy, HeartHandshake, ShieldCheck } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionDivider';
import { useAccessibility } from '../context/AccessibilityContext';
import { DONATION_INFO, SITE_INFO } from '../data/siteContent';

const FUND_ACCENTS = ['#1E7B4F', '#F58220', '#0284C7'];

export function DonatePage() {
  const { language } = useAccessibility();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 3000);
    } catch {
      setCopiedKey(key);
    }
  };

  return (
    <div className="bg-[var(--bg-peach)] py-16 lg:py-24">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 space-y-12">
        <Reveal>
          <SectionHeading
            eyebrow={language === 'hi' ? 'सहयोग एवं दान' : 'SUPPORT SENIORS SINGLE'}
            eyebrowColor="var(--color-accent)"
            title={
              language === 'hi'
                ? 'अकेले वरिष्ठों के सम्मान और स्वास्थ्य में सहयोग दें'
                : 'Donate to Support Single Senior Citizens'
            }
            subtitle={
              language === 'hi'
                ? 'आपका हर छोटा-बड़ा योगदान स्वास्थ्य शिविरों, कानूनी मदद और मासिक मिलन कार्यक्रमों को निःशुल्क बनाए रखने में मदद करता है।'
                : 'Your generosity keeps our health camps, legal Will clinics, and community gatherings free and welcoming for every elder.'
            }
          />
        </Reveal>

        <section aria-labelledby="funds-heading" className="space-y-6">
          <h2 id="funds-heading" className="text-[30px] sm:text-[36px] font-extrabold">
            {language === 'hi' ? 'आपकी सहायता का उपयोग कहाँ होता है' : 'How Your Contribution Is Used'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DONATION_INFO.fundAllocations.map((item, idx) => (
              <Reveal key={item.title.en} delayMs={idx * 90}>
                <Card hoverable topAccentColor={FUND_ACCENTS[idx % FUND_ACCENTS.length]} className="h-full">
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center mb-4 text-white"
                    style={{ backgroundColor: FUND_ACCENTS[idx % FUND_ACCENTS.length] }}
                  >
                    <HeartHandshake className="w-8 h-8" aria-hidden="true" />
                  </div>
                  <h3 className="text-[23px] font-extrabold mb-2">{item.title[language]}</h3>
                  <p className="text-[19px] text-[var(--text-secondary)]">{item.detail[language]}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </section>

        <div id="donate-payment-section" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <Card topAccentColor="#1E7B4F">
              <h2 className="text-[28px] sm:text-[34px] font-extrabold mb-6">
                {language === 'hi' ? 'बैंक खाता एवं यूपीआई विवरण' : 'Bank Transfer & UPI Details'}
              </h2>

              <dl className="divide-y divide-[var(--border-hairline)] text-[19px]">
                <div className="py-4 space-y-1">
                  <dt className="font-bold text-[var(--text-secondary)]">
                    {language === 'hi' ? 'खाताधारक का नाम' : 'Account Name'}
                  </dt>
                  <dd className="text-[21px] font-extrabold">{DONATION_INFO.accountName}</dd>
                </div>

                <div className="py-4 space-y-1">
                  <dt className="font-bold text-[var(--text-secondary)]">
                    {language === 'hi' ? 'बैंक एवं शाखा' : 'Bank & Branch'}
                  </dt>
                  <dd className="text-[21px] font-extrabold">{DONATION_INFO.bankName}</dd>
                </div>

                <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <dt className="font-bold text-[var(--text-secondary)]">
                      {language === 'hi' ? 'खाता संख्या (Account Number)' : 'Account Number'}
                    </dt>
                    <dd className="text-[23px] font-extrabold tabular-nums">{DONATION_INFO.accountNumber}</dd>
                  </div>
                  <Button
                    variant={copiedKey === 'account' ? 'primary' : 'outline'}
                    onClick={() => handleCopy('account', DONATION_INFO.accountNumber)}
                  >
                    {copiedKey === 'account' ? (
                      <>
                        <Check className="w-5 h-5" aria-hidden="true" />
                        <span>{language === 'hi' ? 'कॉपी हो गया!' : 'Copied!'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-5 h-5" aria-hidden="true" />
                        <span>{language === 'hi' ? 'खाता नंबर कॉपी करें' : 'Copy Account No.'}</span>
                      </>
                    )}
                  </Button>
                </div>

                <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <dt className="font-bold text-[var(--text-secondary)]">IFSC Code</dt>
                    <dd className="text-[23px] font-extrabold tabular-nums">{DONATION_INFO.ifscCode}</dd>
                  </div>
                  <Button
                    variant={copiedKey === 'ifsc' ? 'primary' : 'outline'}
                    onClick={() => handleCopy('ifsc', DONATION_INFO.ifscCode)}
                  >
                    {copiedKey === 'ifsc' ? (
                      <>
                        <Check className="w-5 h-5" aria-hidden="true" />
                        <span>{language === 'hi' ? 'कॉपी हो गया!' : 'Copied!'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-5 h-5" aria-hidden="true" />
                        <span>{language === 'hi' ? 'IFSC कॉपी करें' : 'Copy IFSC'}</span>
                      </>
                    )}
                  </Button>
                </div>

                <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <dt className="font-bold text-[var(--text-secondary)]">UPI ID</dt>
                    <dd className="text-[23px] font-extrabold">{DONATION_INFO.upiId}</dd>
                  </div>
                  <Button
                    variant={copiedKey === 'upi' ? 'primary' : 'saffron'}
                    onClick={() => handleCopy('upi', DONATION_INFO.upiId)}
                  >
                    {copiedKey === 'upi' ? (
                      <>
                        <Check className="w-5 h-5" aria-hidden="true" />
                        <span>{language === 'hi' ? 'कॉपी हो गया!' : 'Copied!'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-5 h-5" aria-hidden="true" />
                        <span>{language === 'hi' ? 'UPI ID कॉपी करें' : 'Copy UPI ID'}</span>
                      </>
                    )}
                  </Button>
                </div>
              </dl>
            </Card>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <Card topAccentColor="#F58220" className="flex flex-col items-center text-center space-y-4">
              <h2 className="text-[26px] font-extrabold">
                {language === 'hi' ? 'स्कैन करके दान करें (UPI QR)' : 'Scan UPI QR Code'}
              </h2>
              <p className="text-[18px] text-[var(--text-secondary)]">
                {language === 'hi'
                  ? 'किसी भी UPI ऐप (GPay, PhonePe, Paytm, BHIM) से स्कैन करें।'
                  : 'Works with BHIM, Google Pay, PhonePe, or Paytm.'}
              </p>

              <div
                className="w-60 h-60 rounded-2xl border-2 border-[var(--border-hairline)] bg-white p-4 flex flex-col items-center justify-center"
                aria-label="Placeholder UPI QR Code for Seniors Single"
              >
                <svg viewBox="0 0 120 120" className="w-44 h-44 text-[#1F2933]" fill="currentColor">
                  <rect x="8" y="8" width="32" height="32" rx="4" fill="none" stroke="currentColor" strokeWidth="6" />
                  <rect x="17" y="17" width="14" height="14" />
                  <rect x="80" y="8" width="32" height="32" rx="4" fill="none" stroke="currentColor" strokeWidth="6" />
                  <rect x="89" y="17" width="14" height="14" />
                  <rect x="8" y="80" width="32" height="32" rx="4" fill="none" stroke="currentColor" strokeWidth="6" />
                  <rect x="17" y="89" width="14" height="14" />
                  <rect x="52" y="14" width="8" height="8" />
                  <rect x="64" y="24" width="8" height="16" />
                  <rect x="48" y="48" width="24" height="24" rx="3" />
                  <rect x="14" y="54" width="16" height="8" />
                  <rect x="84" y="54" width="22" height="8" />
                  <rect x="54" y="86" width="12" height="22" />
                  <rect x="78" y="80" width="12" height="12" />
                  <rect x="96" y="96" width="14" height="14" />
                </svg>
                <span className="mt-2 text-[18px] font-bold text-[#1F2933]">QR Placeholder (TODO)</span>
              </div>

              <p className="text-[18px] font-extrabold text-[var(--color-primary)]">{DONATION_INFO.upiId}</p>
            </Card>

            <Card muted>
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-7 h-7 shrink-0 text-[var(--color-primary)] mt-1" aria-hidden="true" />
                <div className="space-y-2">
                  <h3 className="text-[22px] font-extrabold">
                    {language === 'hi' ? 'पारदर्शिता एवं रसीद' : 'Receipts & 80G Tax Exemption'}
                  </h3>
                  <p className="text-[18px] text-[var(--text-secondary)]">
                    {SITE_INFO.registration.section80G}.{' '}
                    {language === 'hi'
                      ? 'दान के बाद रसीद के लिए कृपया अपना नाम और ट्रांजैक्शन नंबर हमें ईमेल या व्हाट्सएप करें।'
                      : 'After donating, please share your name and transaction ID by email or WhatsApp to receive your official receipt.'}
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
