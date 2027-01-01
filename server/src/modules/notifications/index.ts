/** Notification requests identify a published warning and an explicit test target. */
export interface TestNotificationRequest {
  warningId: string;
  testTarget: string;
}

export interface NotificationProviderResult {
  accepted: boolean;
  providerMessage: string;
}

export interface TestNotificationProvider {
  send(request: TestNotificationRequest): Promise<NotificationProviderResult>;
}
