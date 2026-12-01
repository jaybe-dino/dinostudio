import { ArrowRight } from "lucide-react";
import { useLang } from "@/contexts/LangContext";
import { t } from "@/lib/i18n";
import { openVoucherInquiry } from "@/lib/voucherCampaign";
import { useVoucherPhase } from "@/hooks/useVoucherPhase";

const SERVICES = [
  { no: "01", title: "s1Title", lines: ["s1Line1", "s1Line2"] },
  { no: "02", title: "s2Title", lines: ["s2Line1", "s2Line2"] },
  { no: "03", title: "s3Title", lines: ["s3Line1", "s3Line2"] },
] as const;

/**
 * 수출바우처 상시 섹션 — hero 실적 지표 아래, ABOUT 위.
 * 제목만 12월/상시로 바뀌고 나머지 안내·고지 문구는 상시 유지한다.
 * 자격 충족이나 지원 승인을 보장하는 표현은 쓰지 않는다.
 */
export default function ExportVoucherSection() {
  const { lang } = useLang();
  const phase = useVoucherPhase();
  const isDecember = phase === "december";

  return (
    <section
      id="export-voucher"
      aria-labelledby="export-voucher-title"
      data-voucher-phase={phase}
      className="relative py-20 md:py-24 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, var(--cosmos-void) 0%, var(--cosmos-deep) 50%, var(--cosmos-void) 100%)",
      }}
    >
      <div
        className="cosmic-orb"
        aria-hidden="true"
        style={{
          width: "520px",
          height: "520px",
          background:
            "radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)",
          top: "-120px",
          right: "-160px",
        }}
      />

      <div className="container relative z-10">
        <div
          className="inline-flex items-center px-3 py-1.5 mb-6 text-xs font-bold rounded-full"
          style={{
            background: "rgba(220,251,122,0.1)",
            border: "1px solid rgba(220,251,122,0.35)",
            color: "var(--voucher-lime)",
          }}
        >
          {t("voucher", "badge", lang)}
        </div>

        <h2
          id="export-voucher-title"
          className="font-black text-3xl sm:text-4xl md:text-5xl text-white mb-6"
          style={{
            fontFamily: "'Space Grotesk', 'Pretendard', sans-serif",
            letterSpacing: "-0.04em",
            lineHeight: "1.15",
            wordBreak: "keep-all",
          }}
        >
          {isDecember
            ? t("voucher", "titleDecember1", lang)
            : t("voucher", "titleEvergreen1", lang)}
          <br />
          {isDecember
            ? t("voucher", "titleDecember2", lang)
            : t("voucher", "titleEvergreen2", lang)}
        </h2>

        <p
          className="text-base md:text-lg text-white/55 leading-relaxed mb-10 max-w-2xl"
          style={{ wordBreak: "keep-all" }}
        >
          {t("voucher", "desc1", lang)}
          <br />
          {t("voucher", "desc2", lang)}
        </p>

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 mb-6">
          {SERVICES.map(s => (
            <li key={s.no} className="cosmic-card rounded-xl p-6 md:p-7">
              <div
                className="text-sm font-bold mb-3"
                style={{ color: "var(--voucher-lime)" }}
                aria-hidden="true"
              >
                {s.no}
              </div>
              <h3 className="font-bold text-lg md:text-xl text-white mb-3">
                {t("voucher", s.title, lang)}
              </h3>
              <p className="text-sm text-white/55 leading-relaxed">
                {t("voucher", s.lines[0], lang)}
                <br />
                {t("voucher", s.lines[1], lang)}
              </p>
            </li>
          ))}
        </ul>

        <p
          className="text-sm md:text-base font-bold text-white/80 mb-8"
          style={{ wordBreak: "keep-all" }}
        >
          {t("voucher", "reportNote", lang)}
        </p>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 mb-6">
          <button
            type="button"
            onClick={openVoucherInquiry}
            data-cta="voucher-section"
            className="btn-voucher inline-flex items-center justify-between gap-6 px-6 py-4 text-base w-full sm:w-auto"
          >
            {t("voucher", "cta", lang)}
            <ArrowRight size={18} aria-hidden="true" />
          </button>
          <p className="text-sm text-white/50">
            {t("voucher", "ctaHint", lang)}
          </p>
        </div>

        <p
          className="text-xs text-white/40 leading-relaxed"
          style={{ wordBreak: "keep-all" }}
        >
          {t("voucher", "disclaimer", lang)}
        </p>
      </div>
    </section>
  );
}
