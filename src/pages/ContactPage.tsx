import { AlertCircle, CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionDivider';
import { useAccessibility } from '../context/AccessibilityContext';
import { buildWhatsAppUrl } from '../data/chatbot';
import { SITE_INFO } from '../data/siteContent';

export function ContactPage() {
  const { language } = useAccessibility();

  return (
    <div className="bg-[var(--bg-sky)] py-16 lg:py-24">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 space-y-12">
        {/* Emergency Strip */}
        <Reveal>
          <section aria-labelledby="urgent-help-heading">
            <Card topAccentColor="#F58220">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <h2
                    id="urgent-help-heading"
                    className="text-[28px] sm:text-[32px] font-extrabold text-[var(--color-accent)] flex items-center gap-3"
                  >
                    <AlertCircle className="w-8 h-8 shrink-0" aria-hidden="true" />
                    <span>{language === 'hi' ? 'क्या आपको तुरंत मदद चाहिए?' : 'Need urgent help?'}</span>
                  </h2>
                  <p className="text-[19px] text-[var(--text-primary)]">
                    {language === 'hi'
                      ? 'किसी स्वास्थ्य, सुरक्षा या आपात स्थिति में तुरंत हमारे ट्रस्टी नंबर या राष्ट्रीय वरिष्ठ हेल्पलाइन पर कॉल करें।'
                      : 'For urgent support, tap below to speak directly with our duty trustee or the toll-free National Elder Line.'}
                  </p>
                </div>

                <div className="flex flex-wrap gap-4">
                  <Button href={SITE_INFO.trusteeEmergencyHref} variant="saffron">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                    <span>
                      {language === 'hi'
                        ? `ट्रस्टी सहायता: ${SITE_INFO.trusteeEmergencyDisplay}`
                        : `Trustee Help: ${SITE_INFO.trusteeEmergencyDisplay}`}
                    </span>
                  </Button>
                  <Button href={SITE_INFO.nationalHelplineHref} variant="primary">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                    <span>{SITE_INFO.nationalHelplineDisplay}</span>
                  </Button>
                </div>
              </div>
            </Card>
          </section>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <Card topAccentColor="#1E7B4F" className="h-full flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <SectionHeading
                  eyebrow={language === 'hi' ? 'सदस्यता और बातचीत' : 'JOIN OR TALK TO US'}
                  title={
                    language === 'hi'
                      ? 'सदस्य बनने या बात करने के लिए कॉल करें'
                      : 'Call Us to Become a Member or Ask Anything'
                  }
                  subtitle={
                    language === 'hi'
                      ? 'सीनियर्स सिंगल से जुड़ने के लिए कोई ऑनलाइन फॉर्म भरने की जरूरत नहीं है। बस नीचे दिए गए नंबर पर कॉल करें।'
                      : 'There is no online form to fill at Seniors Single. Simply call us—our friendly senior coordinator will welcome you personally.'
                  }
                />

                <div className="rounded-2xl border-2 border-[var(--color-primary)] bg-[var(--bg-mint)] p-6 sm:p-8 space-y-5">
                  <p className="text-[20px] font-bold text-[var(--text-primary)]">
                    {language === 'hi'
                      ? 'जब आप कॉल करते हैं तो क्या होता है:'
                      : 'What happens when you call us:'}
                  </p>
                  <ul className="space-y-3 text-[19px] text-[var(--text-primary)]">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 shrink-0 text-[var(--color-primary)] mt-1" aria-hidden="true" />
                      <span>
                        {language === 'hi'
                          ? 'आप किसी वास्तविक वरिष्ठ समन्वयक से सीधे और आराम से बात करते हैं—कोई कागजी झंझट नहीं।'
                          : 'You speak directly with a caring senior coordinator—no complicated forms or paperwork.'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 shrink-0 text-[var(--color-primary)] mt-1" aria-hidden="true" />
                      <span>
                        {language === 'hi'
                          ? 'अकेले रहने वाले 60+ आयु के सभी वरिष्ठ नागरिक (विधवा/विधुर, अविवाहित या अलग रहने वाले) सदस्य बन सकते हैं।'
                          : 'Single seniors aged 60+ (widowed, separated, divorced, unmarried, or without children nearby) are warmly welcomed.'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 shrink-0 text-[var(--color-primary)] mt-1" aria-hidden="true" />
                      <span>
                        {language === 'hi'
                          ? 'आप वसीयत, आरटीआई, स्वास्थ्य शिविर या पुस्तिकाओं के बारे में भी फोन पर सहज मार्गदर्शन पा सकते हैं।'
                          : 'You can also call or WhatsApp if you want someone to calmly explain our Will or RTI guides, health camps, or printed booklets.'}
                      </span>
                    </li>
                  </ul>

                  <div className="pt-2 flex flex-wrap gap-4">
                    <Button href={SITE_INFO.phoneHref} variant="saffron">
                      <Phone className="w-5 h-5" aria-hidden="true" />
                      <span>
                        {language === 'hi'
                          ? `अभी कॉल करें: ${SITE_INFO.phoneDisplay}`
                          : `Call Us Now: ${SITE_INFO.phoneDisplay}`}
                      </span>
                    </Button>
                    <Button
                      href={buildWhatsAppUrl(language)}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="primary"
                    >
                      <MessageCircle className="w-5 h-5" aria-hidden="true" />
                      <span>{language === 'hi' ? 'व्हाट्सएप पर संदेश भेजें' : 'Message on WhatsApp'}</span>
                    </Button>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-4 flex items-start gap-3 text-[18px] text-[var(--text-secondary)]">
                <Clock className="w-6 h-6 shrink-0 text-[var(--color-primary)] mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-bold text-[var(--text-primary)]">
                    {language === 'hi' ? 'कार्यालय और फोन समय:' : 'Phone & Office Hours:'}
                  </p>
                  <p>{SITE_INFO.officeHours[language]}</p>
                </div>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <Card topAccentColor="#0284C7">
              <h2 className="text-[28px] font-extrabold mb-5">
                {language === 'hi' ? 'सीधा संपर्क विवरण' : 'Reach Us Directly'}
              </h2>

              <div className="space-y-5 text-[19px]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-6 h-6 shrink-0 text-[var(--color-primary)] mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-bold">{language === 'hi' ? 'कार्यालय का पता' : 'Office Address'}</p>
                    <p className="text-[var(--text-secondary)]">{SITE_INFO.address[language]}</p>
                    <p className="text-[18px] text-[var(--color-primary)] font-bold mt-1">
                      {SITE_INFO.officeHours[language]}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-6 h-6 shrink-0 text-[var(--color-primary)] mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-bold">{language === 'hi' ? 'संपर्क फोन' : 'Contact Phone'}</p>
                    <a
                      href={SITE_INFO.phoneHref}
                      className="text-[21px] font-extrabold text-[var(--color-primary)] hover:underline"
                    >
                      {SITE_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-6 h-6 shrink-0 text-[var(--color-primary)] mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-bold">{language === 'hi' ? 'ईमेल' : 'Email'}</p>
                    <a href={`mailto:${SITE_INFO.email}`} className="font-bold hover:underline">
                      {SITE_INFO.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-6 flex flex-wrap gap-3">
                <Button href={SITE_INFO.phoneHref} variant="primary" className="w-full sm:w-auto">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                  <span>{language === 'hi' ? 'कॉल करें' : 'Call Us Now'}</span>
                </Button>
                <Button
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="saffron"
                  className="w-full sm:w-auto"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  <span>{language === 'hi' ? 'व्हाट्सएप करें' : 'WhatsApp Us'}</span>
                </Button>
              </div>
            </Card>

            <Card>
              <h2 className="text-[24px] font-extrabold mb-4">
                {language === 'hi' ? 'कार्यालय का मानचित्र' : 'Location Map'}
              </h2>
              <div className="rounded-xl overflow-hidden border border-[var(--border-hairline)]">
                <iframe
                  title="Seniors Single Office Location Map"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=77.2750%2C28.6250%2C77.3150%2C28.6550&layer=mapnik"
                  className="w-full h-64 border-0"
                  loading="lazy"
                />
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
