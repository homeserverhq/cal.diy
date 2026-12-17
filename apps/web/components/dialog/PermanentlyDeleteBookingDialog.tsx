import type { Dispatch, SetStateAction } from "react";

import { Dialog } from "@calcom/features/components/controlled-dialog";
import { useLocale } from "@calcom/lib/hooks/useLocale";
import { trpc } from "@calcom/trpc/react";
import { ConfirmationDialogContent } from "@calcom/ui/components/dialog";
import { showToast } from "@calcom/ui/components/toast";

interface IPermanentlyDeleteBookingDialog {
  isOpenDialog: boolean;
  setIsOpenDialog: Dispatch<SetStateAction<boolean>>;
  booking: {
    id: number;
    uid: string;
    title: string;
  };
}

export const PermanentlyDeleteBookingDialog = ({
  isOpenDialog,
  setIsOpenDialog,
  booking,
}: IPermanentlyDeleteBookingDialog) => {
  const { t } = useLocale();
  const utils = trpc.useUtils();

  const deleteBookingMutation = trpc.viewer.bookings.delete.useMutation({
    async onSuccess() {
      showToast(t("booking_permanently_deleted"), "success");
      setIsOpenDialog(false);
      await utils.viewer.bookings.invalidate();
    },
    onError(error) {
      showToast(error.message || t("unexpected_error_try_again"), "error");
    },
  });

  return (
    <Dialog open={isOpenDialog} onOpenChange={setIsOpenDialog}>
      <ConfirmationDialogContent
        variety="danger"
        isPending={deleteBookingMutation.isPending}
        title={t("permanently_delete_booking_confirmation_title")}
        confirmBtnText={t("permanently_delete_booking")}
        loadingText={t("loading")}
        onConfirm={(e) => {
          e.preventDefault();
          deleteBookingMutation.mutate({ bookingId: booking.id });
        }}>
        <p className="mt-2">
          {t("permanently_delete_booking_confirmation_description", { title: booking.title })}
        </p>
      </ConfirmationDialogContent>
    </Dialog>
  );
};
