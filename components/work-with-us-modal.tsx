"use client";

import { ContactPhoneButtons } from "@/components/contact-phone-buttons";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useTranslation } from "@/hooks/use-translation";
import { Mail } from "lucide-react";

interface WorkWithUsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function WorkWithUsModal({
  isOpen,
  onClose,
}: WorkWithUsModalProps) {
  const { t } = useTranslation();

  const email = t("location.email");

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent aria-description="Work with us dialog" className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-[#B28405]">
            {t("workWithUs.title")}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
          <p>{t("workWithUs.paragraph1")}</p>
          <p>{t("workWithUs.paragraph2")}</p>
          <p>{t("workWithUs.paragraph3")}</p>

          {/* Email CV */}
          <div>
            <p>{t("workWithUs.paragraph4")}</p>
            <a
              href={`mailto:${email}`}
              className="mt-1 inline-flex items-center gap-2 font-semibold text-[#B28405] hover:text-[#EFB810] transition-colors"
            >
              <Mail className="h-4 w-4 shrink-0" />
              {email}
            </a>
          </div>

          {/* Contacto alternativo */}
          <div className="border-t border-white/10 pt-4">
            <p className="mb-3">{t("workWithUs.contactIntro")}</p>

            <ContactPhoneButtons
              whatsappLabel={t("workWithUs.whatsappLabel")}
              callLabel={t("workWithUs.callLabel")}
              showPhoneNumber
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
