import { ArrowRight } from "lucide-react";
import { useLang } from "@/contexts/LangContext";
import { t } from "@/lib/i18n";
import { openVoucherInquiry } from "@/lib/voucherCampaign";
import { useVoucherPhase } from "@/hooks/useVoucherPhase";

/**
 * 최상단 수출바우처 띠배너. 12월(KST)에는 12월 문구, 이후에는 상시 수행기관 문구.
 * Navbar 의 고정 영역 안에 들어가 내비와 함께 붙어 다닌다.
 */
export default function ExportVoucherBanner() {
  const { lang } = useLang();
  const phase = useVoucherPhase();
  const isDecember = phase === "december";

  return (
    <div
      role="region"
      aria-label={t("nav", "voucher", lang)}
      data-voucher-phase={phase}
      style={{
        background: isDecember ? "var(--voucher-lime)" : "rgba(13,13,43,0.96)",
        color: isDecember ? "var(--voucher-ink)" : "rgba(255,255,255,0.85)",
        borderBottom: isDecember ? "none" : "1px solid rgba(220,251,122,0.25)",
      }}
    >
      <div className="container flex items-center justify-between gap-3 py-2 min-h-10">
        <p
          className="text-xs sm:text-sm font-bold leading-snug line-clamp-2"
          style={{ wordBreak: "keep-all" }}
        >
          {isDecember
            ? t("voucher", "bannerDecember", lang)
            : t("voucher", "bannerEvergreen", lang)}
        </p>
        <button
          type="button"
          onClick={openVoucherInquiry}
          data-cta="voucher-banner"
          className={`${
            isDecember
              ? "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a0a18]"
              : "voucher-focus"
          } shrink-0 inline-flex items-center gap-1 text-xs sm:text-sm font-extrabold whitespace-nowrap rounded px-1 py-1 hover:underline underline-offset-4`}
          style={{
            color: isDecember ? "var(--voucher-ink)" : "var(--voucher-lime)",
          }}
        >
          {t("voucher", "bannerCta", lang)}
          <ArrowRight size={14} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
