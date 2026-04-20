const DEFAULT_ERROR_MESSAGE =
  'Unable to reach the jobs API. Make sure the JSON server is running on port 8000.';

const parseJsonResponse = async (res) => {
  const text = await res.text();

  if (!text) {
    return null;
  }

  try {
    return JSON.parse(text);
  } catch {
    throw new Error(`The server returned invalid JSON for ${res.url}.`);
  }
};

export const apiRequest = async (path, options = {}) => {
  const res = await fetch(path, options);
  const data = await parseJsonResponse(res);

  if (!res.ok) {
    const message =
      data?.message ||
      data?.error ||
      `${DEFAULT_ERROR_MESSAGE} Received ${res.status} ${res.statusText}.`;

    throw new Error(message);
  }

  return data;
};

export const getJobs = async () => {
  const data = await apiRequest('/api/jobs');
  return Array.isArray(data) ? data : [];
};

export const getJob = async (id) => {
  return apiRequest(`/api/jobs/${id}`);
};

export const createJob = async (job) => {
  return apiRequest('/api/jobs', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(job),
  });
};

export const updateJobById = async (job) => {
  return apiRequest(`/api/jobs/${job.id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(job),
  });
};

export const deleteJobById = async (id) => {
  return apiRequest(`/api/jobs/${id}`, {
    method: 'DELETE',
  });
};
