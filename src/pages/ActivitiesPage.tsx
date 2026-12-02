import { useMemo, useState } from 'react';
import { Images, MapPin, Users } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionDivider';
import { useAccessibility } from '../context/AccessibilityContext';
import { ACTIVITIES_DATA, ActivityEvent } from '../data/siteContent';

const EVENT_TYPES: Array<'All' | ActivityEvent['type']> = [
  'All',
  'Birthdays',
  'Music Evenings',
  'Poetry',
  'Tambola',
  'Tours & Picnics',
];

const TYPE_ACCENTS: Record<ActivityEvent['type'], string> = {
  Birthdays: '#1E7B4F',
  'Music Evenings': '#F58220',
  Poetry: '#0369A1',
  Tambola: '#BE185D',
  'Tours & Picnics': '#B45309',
};

export function ActivitiesPage() {
  const { language } = useAccessibility();
  const [typeFilter, setTypeFilter] = useState<'All' | ActivityEvent['type']>('All');
  const [monthFilter, setMonthFilter] = useState<string>('All');

  const availableMonths = useMemo(() => {
    const months = Array.from(new Set(ACTIVITIES_DATA.map((e) => e.month)));
    return ['All', ...months];
  }, []);

  const filteredEvents = useMemo(() => {
    return ACTIVITIES_DATA.filter((evt) => {
      if (typeFilter !== 'All' && evt.type !== typeFilter) return false;
      if (monthFilter !== 'All' && evt.month !== monthFilter) return false;
      return true;
    });
  }, [monthFilter, typeFilter]);

  return (
    <div className="bg-[var(--bg-sky)] py-16 lg:py-24 min-h-[75vh]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 space-y-10">
        <Reveal>
          <SectionHeading
            eyebrow={language === 'hi' ? 'स्मृतियाँ एवं आयोजन' : 'PAST GATHERINGS ARCHIVE'}
            eyebrowColor="#0369A1"
            title={language === 'hi' ? 'हमारे पिछले कार्यक्रम और झलकियाँ' : 'Moments We Celebrated Together'}
            subtitle={
              language === 'hi'
                ? 'जन्मदिन समारोह, संगीत संध्या, कविता गोष्ठी, तंबोला और पिकनिक—सीनियर्स सिंगल के पिछले आयोजनों का विवरण देखें।'
                : 'Explore highlights from our past birthday celebrations, music evenings, poetry circles, tambola, and picnics.'
            }
          />
        </Reveal>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pb-6 border-b border-[var(--border-hairline)]">
          <div
            role="group"
            aria-label={language === 'hi' ? 'कार्यक्रम का प्रकार चुनें' : 'Filter by activity type'}
            className="flex flex-wrap gap-3"
          >
            {EVENT_TYPES.map((type) => {
              const active = typeFilter === type;
              return (
                <button
                  key={type}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setTypeFilter(type)}
                  className={`senior-transition min-h-[52px] px-5 py-2.5 rounded-xl border-2 font-extrabold text-[18px] cursor-pointer ${
                    active
                      ? 'bg-[var(--color-saffron)] text-[var(--text-on-saffron)] border-[var(--color-saffron)] shadow-sm'
                      : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-hairline)] hover:border-[var(--color-primary)]'
                  }`}
                >
                  {type === 'All' ? (language === 'hi' ? 'सभी प्रकार' : 'All Activities') : type}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <label htmlFor="month-select" className="text-[19px] font-bold whitespace-nowrap">
              {language === 'hi' ? 'महीना चुनें:' : 'Filter by Month:'}
            </label>
            <select
              id="month-select"
              value={monthFilter}
              onChange={(e) => setMonthFilter(e.target.value)}
              className="min-h-[56px] px-4 py-2 rounded-xl border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] text-[19px] font-semibold"
            >
              {availableMonths.map((m) => (
                <option key={m} value={m}>
                  {m === 'All' ? (language === 'hi' ? 'सभी महीने' : 'All Months') : m}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filteredEvents.length === 0 ? (
          <Card>
            <p className="text-[20px] font-semibold">
              {language === 'hi'
                ? 'इस चयन के लिए कोई कार्यक्रम नहीं मिला। कृपया "सभी प्रकार" या "सभी महीने" चुनें।'
                : 'No past gatherings match this filter. Select "All Activities" or another month to view more.'}
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {filteredEvents.map((event, idx) => (
              <Reveal key={event.id} delayMs={idx * 90}>
                <Card
                  hoverable
                  topAccentColor={TYPE_ACCENTS[event.type]}
                  className="h-full flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3">
                    <p
                      className="text-[18px] font-extrabold"
                      style={{ color: TYPE_ACCENTS[event.type] }}
                    >
                      {event.type} · {event.dateDisplay}
                    </p>
                    <h2 className="text-[26px] font-extrabold">{event.title[language]}</h2>
                    <p className="flex items-start gap-2.5 text-[19px] font-bold text-[var(--text-primary)]">
                      <MapPin className="w-6 h-6 shrink-0 text-[var(--color-primary)] mt-1" aria-hidden="true" />
                      <span>{event.venue[language]}</span>
                    </p>
                    <p className="flex items-center gap-2.5 text-[18px] font-bold text-[var(--color-primary)]">
                      <Users className="w-5 h-5 shrink-0" aria-hidden="true" />
                      <span>{event.attendance[language]}</span>
                    </p>
                    <p className="text-[19px] text-[var(--text-secondary)]">{event.description[language]}</p>
                  </div>

                  <div className="pt-2">
                    <Button to="/gallery" variant="outline">
                      <Images className="w-5 h-5" aria-hidden="true" />
                      <span>{language === 'hi' ? 'तस्वीरें देखें' : 'View Event Photos'}</span>
                    </Button>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
