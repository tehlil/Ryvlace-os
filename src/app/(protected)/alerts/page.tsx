import { generateAlertsData } from "@/lib/intelligence/mock-engine";
import { AlertsClient } from "./AlertsClient";

export default async function AlertsPage() {
  // In a real app, we would get the user ID from the session
  const userId = "user_1"; 
  const alerts = generateAlertsData(userId);

  return <AlertsClient initialAlerts={alerts} />;
}
