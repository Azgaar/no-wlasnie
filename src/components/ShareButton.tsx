import { useState } from "react";
import { encode } from "uqr";
import { useLocale } from "../locales";
import { Button } from "./Button";
import { HeaderButton } from "./HeaderButton";
import { Modal } from "./Modal";

/** The address of the app itself, not of the current screen. */
const gameUrl = () => new URL(import.meta.env.BASE_URL, location.origin).href;

/** A QR code that other players scan to open the game on their phones. */
export function ShareButton() {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  const url = gameUrl();
  return (
    <>
      <HeaderButton icon="share" label={t.share.action} onClick={() => setOpen(true)} />
      {open && (
        <Modal title={t.share.title} onClose={() => setOpen(false)}>
          {close => (
            <>
              <p className="mt-2 text-base font-medium text-balance">{t.share.hint}</p>
              <QrCode text={url} className="chunky mx-auto my-4 block aspect-square w-[min(100%,18rem)] bg-white" />
              <p className="mb-4 text-base font-extrabold break-all">{url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</p>
              <Button tone="primary" className="w-full" onClick={close}>
                {t.options.close}
              </Button>
            </>
          )}
        </Modal>
      )}
    </>
  );
}

function QrCode({ text, className }: { text: string; className: string }) {
  const { size, data } = encode(text, { ecc: "M", border: 2 });
  let path = "";
  data.forEach((row, y) => row.forEach((dark, x) => dark && (path += `M${x} ${y}h1v1h-1z`)));
  return (
    <svg viewBox={`0 0 ${size} ${size}`} className={className} role="img" aria-label={text} shapeRendering="crispEdges">
      <path d={path} fill="#000" />
    </svg>
  );
}
