import { useState, useCallback } from "react";
import { trpc } from "@/lib/trpc";

export function useAlerts() {
  const [selectedAlert, setSelectedAlert] = useState<string | null>(null);

  // List alerts
  const { data: alerts, isLoading: alertsLoading, refetch: refetchAlerts } = trpc.alerts.list.useQuery();

  // Create alert mutation
  const createAlertMutation = trpc.alerts.create.useMutation({
    onSuccess: () => {
      refetchAlerts();
    },
  });

  // Delete alert mutation
  const deleteAlertMutation = trpc.alerts.delete.useMutation({
    onSuccess: () => {
      refetchAlerts();
    },
  });

  const handleCreateAlert = useCallback(
    async (productId: string, targetPrice: number, countries: string[]) => {
      try {
        await createAlertMutation.mutateAsync({
          productId,
          targetPrice,
          countries,
        });
        return true;
      } catch (error) {
        console.error("Failed to create alert:", error);
        return false;
      }
    },
    [createAlertMutation]
  );

  const handleDeleteAlert = useCallback(
    async (alertId: string) => {
      try {
        await deleteAlertMutation.mutateAsync({ id: alertId });
        return true;
      } catch (error) {
        console.error("Failed to delete alert:", error);
        return false;
      }
    },
    [deleteAlertMutation]
  );

  return {
    alerts,
    alertsLoading,
    selectedAlert,
    setSelectedAlert,
    handleCreateAlert,
    handleDeleteAlert,
    refetchAlerts,
  };
}
