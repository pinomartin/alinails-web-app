import { CALL_PHONE_NUMBER, DISPLAY_PHONE_NUMBER } from "@/constants";
import { cn } from "@/lib/utils";
import { Phone } from "lucide-react";
import { WhatsAppIcon } from "./whatsapp-icon";

interface ContactPhoneButtonsProps {
  whatsappLabel: string;
  callLabel: string;
  showPhoneNumber?: boolean;
  centered?: boolean;
}

function ContactPhoneButtons({
  whatsappLabel,
  callLabel,
  showPhoneNumber = false,
  centered = false,
}: ContactPhoneButtonsProps) {
  const linkClass = cn(
    "flex flex-1 items-center gap-3 px-4 py-3 transition-colors",
    centered && "justify-center text-center",
  );

  return (
    <div className="flex overflow-hidden rounded-lg border border-white/10 bg-white/5">
      <a
        href={`https://wa.me/${CALL_PHONE_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          linkClass,
          "border-r border-white/10 hover:bg-[#25D366]/10",
        )}
      >
        <WhatsAppIcon className="h-5 w-5 shrink-0 text-[#25D366]" />
        <div>
          <p className="text-xs text-gray-400">{whatsappLabel}</p>
          {showPhoneNumber && (
            <p className="font-semibold text-white">{DISPLAY_PHONE_NUMBER}</p>
          )}
        </div>
      </a>

      <a
        href={`tel:${CALL_PHONE_NUMBER}`}
        className={cn(linkClass, "hover:bg-[#B28405]/20")}
      >
        <Phone className="h-5 w-5 shrink-0 text-[#B28405]" />
        <div>
          <p className="text-xs text-gray-400">{callLabel}</p>
          {showPhoneNumber && (
            <p className="font-semibold text-white">{DISPLAY_PHONE_NUMBER}</p>
          )}
        </div>
      </a>
    </div>
  );
}

export { ContactPhoneButtons };
