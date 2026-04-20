import { getJob } from '../api/jobsApi';

const jobLoader = async ({ params }) => {
  return getJob(params.id);
};

export default jobLoader;
