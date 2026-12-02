import { useState } from 'react';
import { BookOpen, CheckCircle2, Download } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionDivider';
import { useAccessibility } from '../context/AccessibilityContext';
import { BOOKS_DATA } from '../data/siteContent';
import { downloadTextFile } from '../utils/calendar';

export function BooksPage() {
  const { language } = useAccessibility();
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  const handleDownload = (bookId: string, title: string, content: string) => {
    const safeFilename = `${bookId}-seniors-single-guide.txt`;
    downloadTextFile(safeFilename, `${title}\n\n${content}`);
    setDownloadedId(bookId);
  };

  return (
    <div className="bg-[var(--bg-mint)] py-16 lg:py-24 min-h-[75vh]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 space-y-12">
        <Reveal>
          <SectionHeading
            eyebrow={language === 'hi' ? 'प्रकाशन एवं पुस्तिकाएँ' : 'BOOKS & HANDBOOKS'}
            title={
              language === 'hi'
                ? 'वरिष्ठ नागरिकों के लिए सरल पठन पुस्तिकाएँ'
                : 'Easy-to-Read Handbooks for Single Seniors'
            }
            subtitle={
              language === 'hi'
                ? 'हमारे सभी मार्गदर्शक बड़े अक्षरों और आसान भाषा में तैयार किए गए हैं। आप इन्हें डाउनलोड कर सकते हैं या मुद्रित प्रति के लिए पूछ सकते हैं।'
                : 'Printed in large 16pt type in English and Hindi. Download a quick summary guide right now or enquire for a free printed booklet.'
            }
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {BOOKS_DATA.map((book, idx) => (
            <Reveal key={book.id} delayMs={idx * 100}>
              <Card hoverable topAccentColor={book.accentColor} className="h-full flex flex-col sm:flex-row gap-6">
                <div
                  className="sm:w-48 shrink-0 rounded-2xl border-2 border-[var(--border-hairline)] p-5 flex flex-col justify-between aspect-[3/4] bg-gradient-to-br from-white to-[var(--bg-peach)] shadow-sm"
                  aria-hidden="true"
                >
                  <div className="space-y-2">
                    <div
                      className="h-2 w-16 rounded-full"
                      style={{ backgroundColor: book.accentColor }}
                    />
                    <p className="text-[18px] font-extrabold text-[#1F2933]">Seniors Single</p>
                  </div>
                  <p className="text-[20px] font-extrabold leading-snug text-[#1F2933]">
                    {book.title[language]}
                  </p>
                  <p className="text-[18px] font-bold" style={{ color: book.accentColor }}>
                    {book.languages}
                  </p>
                </div>

                <div className="flex flex-col justify-between space-y-5 flex-1">
                  <div className="space-y-3">
                    <p className="text-[18px] font-extrabold" style={{ color: book.accentColor }}>
                      {book.subtitle[language]} · {book.pages}
                    </p>
                    <h2 className="text-[25px] font-extrabold">{book.title[language]}</h2>
                    <p className="text-[19px] text-[var(--text-secondary)]">
                      {book.description[language]}
                    </p>
                  </div>

                  <div className="space-y-3 pt-2">
                    <div className="flex flex-wrap gap-3">
                      <Button
                        variant="primary"
                        onClick={() =>
                          handleDownload(book.id, book.title[language], book.downloadContent)
                        }
                      >
                        <Download className="w-5 h-5" aria-hidden="true" />
                        <span>{language === 'hi' ? 'गाइड डाउनलोड करें' : 'Download Summary'}</span>
                      </Button>

                      <Button to="/contact" variant="outline">
                        <BookOpen className="w-5 h-5" aria-hidden="true" />
                        <span>{language === 'hi' ? 'मुद्रित प्रति के लिए पूछें' : 'Ask for Print Copy'}</span>
                      </Button>
                    </div>

                    {downloadedId === book.id && (
                      <p
                        role="status"
                        className="inline-flex items-center gap-2 text-[18px] font-bold text-[var(--color-primary)]"
                      >
                        <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                        <span>
                          {language === 'hi'
                            ? 'गाइड आपके उपकरण पर डाउनलोड हो गई है।'
                            : 'Guide downloaded to your device.'}
                        </span>
                      </p>
                    )}
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
