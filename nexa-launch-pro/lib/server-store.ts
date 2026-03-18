type DemoRequest = {
  fullName: string;
  email: string;
  dealershipName: string;
  rooftopCount: string;
  crm: string;
  phoneSystem: string;
  monthlyLeadVolume: string;
  notes?: string;
};

const db = globalThis as typeof globalThis & { __nexa_demo_requests?: DemoRequest[] };

export function saveDemoRequest(request: DemoRequest) {
  db.__nexa_demo_requests = db.__nexa_demo_requests ?? [];
  db.__nexa_demo_requests.push(request);
  return { ok: true, total: db.__nexa_demo_requests.length };
}

export function listDemoRequests() {
  return db.__nexa_demo_requests ?? [];
}
