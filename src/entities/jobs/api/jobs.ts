import { TokenService } from '@entities/session/libs/token';


const API_URL = import.meta.env.VITE_API_URL;

export const startCheck = async (documentIds: string[]) => {
  const res = await fetch(`${API_URL}/jobs`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${TokenService.get()}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ document_ids: documentIds }),
  });

  if (!res.ok) throw new Error(`Failed to start job: ${res.status}`);

  const data = await res.json();

  console.log("startCheck response:", data);

  if (Array.isArray(data.job_ids) && data.job_ids.length > 0) {
    return { job_id: data.job_ids[0] };
  }

  throw new Error("No job_id in response");
};

export const getJobBy = async (id: string) => {
  const res = await fetch(`${API_URL}/jobs/${id}`, {
    headers: { 'Authorization': `Bearer ${TokenService.get()}` },
  });
  if (!res.ok) {
    throw new Error(`Failed to get job: ${res.status}`);
  }

  return res.json();
};

