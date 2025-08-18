<<<<<<< HEAD
import { TokenService } from '@entities/session/libs/token';

const API_URL = '/api';

export const startCheck = async (id: string[]) => {
  const res = await fetch(`${API_URL}/jobs`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${TokenService.get()}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      document_ids: id,
    }),
  });
  if (!res.ok) {
    throw new Error(`Failed to start job: ${res.status}`);
  }

  return res.json();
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
=======
import { TokenService } from "@entities/session/libs/token";

const API_URL = 'http://localhost:8080';

export const startCheck = async (id: string[]) => {
    const res = await fetch(`${API_URL}/jobs`, {
        method: 'POST',
        headers: {
            "Authorization":`Bearer ${TokenService.get()}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            document_ids: id
        }),
        
    });
    if (!res.ok) {
        throw new Error(`Failed to start job: ${res.status}`);
    }

    return res.json();
}

export const getJobBy = async (id: string) => {
    const res = await fetch(`${API_URL}/jobs/${id}`,
        {
            headers: {"Authorization":`Bearer ${TokenService.get()}`}
        }
    )
    if (!res.ok) {
        throw new Error(`Failed to get job: ${res.status}`);
    }

    return res.json();
}
>>>>>>> bf67ffb (feat: add job api integration)
