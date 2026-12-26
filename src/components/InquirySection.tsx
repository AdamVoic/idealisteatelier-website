import { useEffect, useState } from 'react';
import { Check, Copy, Phone, RotateCcw } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { INQUIRY_SERVICE_OPTIONS } from '../data/services';

interface InquirySectionProps {
  preselectedService: string | null;
  onClearPreselected: () => void;
}

interface InquiryFormState {
  name: string;
  phone: string;
  service: string;
  garment: string;
  description: string;
  preferredDate: string;
}

interface InquiryFormErrors {
  name?: string;
  phone?: string;
  service?: string;
  description?: string;
}

const INITIAL_FORM: InquiryFormState = {
  name: '',
  phone: '',
  service: '',
  garment: '',
  description: '',
  preferredDate: '',
};

function mapServiceTitleToOption(title: string): string {
  const lower = title.toLowerCase();
  if (lower.includes('suknel')) return 'Suknelės koregavimas';
  if (lower.includes('kostium')) return 'Kostiumo koregavimas';
  if (lower.includes('trumpin')) return 'Trumpinimas';
  if (lower.includes('siaurin') || lower.includes('platin')) return 'Siaurinimas';
  if (lower.includes('individual')) return 'Individualus siuvimas';
  if (lower.includes('taisym')) return 'Drabužių taisymas';
  return 'Kita';
}

export function InquirySection({
  preselectedService,
  onClearPreselected,
}: InquirySectionProps) {
  const [form, setForm] = useState<InquiryFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<InquiryFormErrors>({});
  const [summary, setSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!preselectedService) {
      return;
    }
    const mapped = mapServiceTitleToOption(preselectedService);
    setForm((prev) => ({
      ...prev,
      service: mapped,
      garment: prev.garment || preselectedService,
    }));
    onClearPreselected();
  }, [preselectedService, onClearPreselected]);

  const validate = (): InquiryFormErrors => {
    const nextErrors: InquiryFormErrors = {};

    if (!form.name.trim()) {
      nextErrors.name = 'Prašome įrašyti savo vardą.';
    }
    const cleanedPhone = form.phone.trim();
    if (!cleanedPhone) {
      nextErrors.phone = 'Prašome įrašyti telefono numerį.';
    } else if (cleanedPhone.replace(/\D/g, '').length < 8) {
      nextErrors.phone = 'Patikrinkite telefono numerį (bent 8 skaitmenys).';
    }
    if (!form.service) {
      nextErrors.service = 'Prašome pasirinkti paslaugos tipą.';
    }
    if (!form.description.trim()) {
      nextErrors.description = 'Trumpai aprašykite, kokio darbo pageidaujate.';
    }

    return nextErrors;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSummary(null);
      return;
    }

    const lines = [
      `Užklausa — ${BUSINESS_INFO.brandName}`,
      `Vardas: ${form.name.trim()}`,
      `Telefonas: ${form.phone.trim()}`,
      `Paslaugos tipas: ${form.service}`,
      form.garment.trim() ? `Drabužis: ${form.garment.trim()}` : null,
      `Darbo aprašymas: ${form.description.trim()}`,
      form.preferredDate ? `Pageidaujama vizito data: ${form.preferredDate}` : null,
    ].filter(Boolean);

    setSummary(lines.join('\n'));
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!summary) {
      return;
    }
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
    } catch {
      // Fallback selection method for restricted clipboard environments
      const textarea = document.createElement('textarea');
      textarea.value = summary;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSummary(null);
    setCopied(false);
  };

  const fieldBaseClass =
    'w-full bg-[#FFFFFF] border border-[#181716]/20 px-4 py-3 text-[14.5px] text-[#181716] placeholder:text-[#86776B] focus:border-[#B89B6A] focus:outline-none transition-colors rounded-none min-h-[46px]';

  return (
    <section id="uzklausa" className="bg-[#FFFFFF] py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left editorial introduction */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-[11.5px] font-medium uppercase tracking-[0.24em] text-[#8C7041] flex items-center gap-3">
              <span className="inline-block w-8 h-px bg-[#B89B6A]" aria-hidden="true" />
              <span>Užklausa vizitui</span>
            </p>

            <h2
              className="font-serif font-normal text-[#181716] leading-[1.08]"
              style={{ fontSize: 'clamp(2.15rem, 3.6vw, 3.25rem)' }}
            >
              Aptarkime jūsų drabužio taisymą
            </h2>

            <p className="text-[15.5px] leading-[1.72] text-[#63564B] max-w-[44ch]">
              Aprašykite, ką norėtumėte pataisyti ar pasiūti, ir susisiekite su ateljė dėl galimų sprendimų.
            </p>

            <div className="pt-6 border-t border-[#181716]/12 space-y-4">
              <p className="text-[13.5px] leading-[1.68] text-[#63564B]">
                Ši forma paruošia tvarkingą užklausos santrauką, kurią patogu nukopijuoti ir pasidalinti pokalbio metu. Vizito laiką ir darbų galimybes visada patvirtina ateljė.
              </p>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-3 pt-1 font-serif text-[28px] text-[#181716] hover:text-[#8C7041] transition-colors"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 border border-[#B89B6A]">
                  <Phone className="w-4 h-4 text-[#8C7041]" strokeWidth={1.5} />
                </span>
                <span className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <div className="pt-2 space-y-1 text-[13.5px] text-[#63564B]">
                {BUSINESS_INFO.openingHours.map((row) => (
                  <p key={row.daysShort}>
                    <span className="font-medium text-[#181716]">{row.daysShort}</span> · {row.hours}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Right Form & Summary */}
          <div className="lg:col-span-7 bg-[#FAF7F1] border border-[#181716]/10 p-6 sm:p-9 lg:p-11">
            {summary ? (
              <div className="space-y-6" role="status" aria-live="polite">
                <div className="space-y-2">
                  <p className="text-[11.5px] font-medium uppercase tracking-[0.22em] text-[#8C7041]">
                    Santrauka paruošta
                  </p>
                  <h3 className="font-serif text-[30px] leading-tight text-[#181716]">
                    Jūsų užklausos aprašymas
                  </h3>
                  <p className="text-[14px] leading-[1.65] text-[#63564B]">
                    Dėmesio: ši svetainės versija užklausos dar nesiunčia automatiškai ir vizito nepatvirtina. Nukopijuokite santrauką ir susisiekite su ateljė telefonu, kad suderintumėte laiką.
                  </p>
                </div>

                <pre className="whitespace-pre-wrap font-sans text-[14px] leading-[1.7] text-[#181716] bg-[#FFFFFF] border border-[#B89B6A]/45 p-5">
                  {summary}
                </pre>

                <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#181716] text-[#FAF7F1] text-[12px] font-medium uppercase tracking-[0.16em] hover:bg-[#2F2B27] transition-colors min-h-[46px]"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#B89B6A]" strokeWidth={1.7} />
                        <span>Nukopijuota</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" strokeWidth={1.5} />
                        <span>Kopijuoti užklausą</span>
                      </>
                    )}
                  </button>

                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#181716] text-[#181716] text-[12px] font-medium uppercase tracking-[0.16em] hover:bg-[#181716] hover:text-[#FAF7F1] transition-colors min-h-[46px]"
                  >
                    <Phone className="w-4 h-4" strokeWidth={1.5} />
                    <span>Skambinti {BUSINESS_INFO.phoneDisplay}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-[#63564B] hover:text-[#181716] text-[12px] font-medium uppercase tracking-[0.14em] transition-colors min-h-[46px]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>Redaguoti</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-[12px] font-medium uppercase tracking-[0.14em] text-[#181716] mb-2"
                    >
                      Jūsų vardas <span className="text-[#8C7041]">*</span>
                    </label>
                    <input
                      id="inquiry-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={form.name}
                      onChange={(event) => {
                        setForm((prev) => ({ ...prev, name: event.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Pvz., Eglė"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'inquiry-name-error' : undefined}
                      className={fieldBaseClass}
                    />
                    {errors.name && (
                      <p id="inquiry-name-error" className="mt-1.5 text-[12.5px] text-[#8A3227]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-phone"
                      className="block text-[12px] font-medium uppercase tracking-[0.14em] text-[#181716] mb-2"
                    >
                      Telefono numeris <span className="text-[#8C7041]">*</span>
                    </label>
                    <input
                      id="inquiry-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={form.phone}
                      onChange={(event) => {
                        setForm((prev) => ({ ...prev, phone: event.target.value }));
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="+370 6XX XXXXX"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'inquiry-phone-error' : undefined}
                      className={fieldBaseClass}
                    />
                    {errors.phone && (
                      <p id="inquiry-phone-error" className="mt-1.5 text-[12.5px] text-[#8A3227]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="inquiry-service"
                      className="block text-[12px] font-medium uppercase tracking-[0.14em] text-[#181716] mb-2"
                    >
                      Paslaugos tipas <span className="text-[#8C7041]">*</span>
                    </label>
                    <select
                      id="inquiry-service"
                      name="service"
                      required
                      value={form.service}
                      onChange={(event) => {
                        setForm((prev) => ({ ...prev, service: event.target.value }));
                        if (errors.service) setErrors((prev) => ({ ...prev, service: undefined }));
                      }}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'inquiry-service-error' : undefined}
                      className={fieldBaseClass}
                    >
                      <option value="">Pasirinkite paslaugą</option>
                      {INQUIRY_SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p id="inquiry-service-error" className="mt-1.5 text-[12.5px] text-[#8A3227]">
                        {errors.service}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-garment"
                      className="block text-[12px] font-medium uppercase tracking-[0.14em] text-[#181716] mb-2"
                    >
                      Drabužio tipas
                    </label>
                    <input
                      id="inquiry-garment"
                      name="garment"
                      type="text"
                      value={form.garment}
                      onChange={(event) =>
                        setForm((prev) => ({ ...prev, garment: event.target.value }))
                      }
                      placeholder="Pvz., vilnonis švarkas, šilko suknelė"
                      className={fieldBaseClass}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-description"
                    className="block text-[12px] font-medium uppercase tracking-[0.14em] text-[#181716] mb-2"
                  >
                    Darbo aprašymas <span className="text-[#8C7041]">*</span>
                  </label>
                  <textarea
                    id="inquiry-description"
                    name="description"
                    rows={4}
                    required
                    value={form.description}
                    onChange={(event) => {
                      setForm((prev) => ({ ...prev, description: event.target.value }));
                      if (errors.description) {
                        setErrors((prev) => ({ ...prev, description: undefined }));
                      }
                    }}
                    placeholder="Trumpai aprašykite, kokio pataisymo ar korekcijos reikia..."
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby={errors.description ? 'inquiry-description-error' : undefined}
                    className={`${fieldBaseClass} resize-y min-h-[116px]`}
                  />
                  {errors.description && (
                    <p
                      id="inquiry-description-error"
                      className="mt-1.5 text-[12.5px] text-[#8A3227]"
                    >
                      {errors.description}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-date"
                    className="block text-[12px] font-medium uppercase tracking-[0.14em] text-[#181716] mb-2"
                  >
                    Pageidaujama vizito data
                  </label>
                  <input
                    id="inquiry-date"
                    name="preferredDate"
                    type="date"
                    value={form.preferredDate}
                    onChange={(event) =>
                      setForm((prev) => ({ ...prev, preferredDate: event.target.value }))
                    }
                    className={fieldBaseClass}
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-7 py-4 bg-[#181716] text-[#FAF7F1] text-[12px] font-medium uppercase tracking-[0.16em] hover:bg-[#2F2B27] transition-colors min-h-[48px]"
                  >
                    Paruošti užklausos santrauką
                  </button>
                  <span className="text-[12.5px] text-[#63564B]">
                    * Privalomi laukeliai
                  </span>
                </div>

                <p className="text-[12.5px] leading-[1.6] text-[#63564B] pt-2 border-t border-[#181716]/10">
                  Paruošę santrauką, ją galėsite nukopijuoti. Vizitas ir paslaugos kaina patvirtinami tiesiogiai susisiekus su ateljė.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
