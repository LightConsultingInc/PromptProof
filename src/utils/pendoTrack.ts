const PENDO_DATA_HOST = 'https://data.pendo-dev.pendo-dev.com';
const PENDO_INTEGRATION_KEY = '73f9153a-be31-4f52-8f34-c746813d333e';

interface PendoTrackPayload {
  event: string;
  visitorId?: string;
  accountId?: string;
  properties?: Record<string, unknown>;
}

export async function pendoTrack(payload: PendoTrackPayload): Promise<void> {
  try {
    await fetch(`${PENDO_DATA_HOST}/data/track`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-pendo-integration-key': PENDO_INTEGRATION_KEY,
      },
      body: JSON.stringify({
        type: 'track',
        event: payload.event,
        visitorId: payload.visitorId || 'system',
        accountId: payload.accountId || 'system',
        timestamp: Date.now(),
        properties: payload.properties || {},
      }),
    });
  } catch (error) {
    console.error(`[Pendo] Failed to track event "${payload.event}":`, error);
  }
}
