import { useEffect, useState } from 'react';
import JobListing from './JobListing';
import { fetchJobs } from '../api/jobs';

const PAGE_SIZE = 9;

const JobListings = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [jobs, setJobs] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    let cancelled = false;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- resets to loading when currentPage changes, before the fetch below resolves
    setStatus('loading');

    fetchJobs({ page: currentPage, size: PAGE_SIZE })
      .then((data) => {
        if (cancelled) return;
        setJobs(data.content);
        setTotalPages(data.totalPages || 1);
        setStatus('success');
      })
      .catch(() => {
        if (!cancelled) setStatus('error');
      });

    return () => {
      cancelled = true;
    };
  }, [currentPage]);

  return (
    <section className='bg-mist-50 px-4 py-10 dark:bg-gray-900'>
      <div className='container-xl lg:container m-auto'>
        <h2 className='text-3xl font-bold text-mist-600 mb-6 text-center dark:text-mist-300'>
          Browse Jobs
        </h2>

        {status === 'loading' && (
          <p className='text-center text-gray-500 dark:text-gray-400'>
            Loading jobs...
          </p>
        )}
        {status === 'error' && (
          <p className='text-center text-gray-500 dark:text-gray-400'>
            Couldn't load jobs right now. Please check back later.
          </p>
        )}

        {status === 'success' && (
          <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
            {jobs.map((job) => (
              <JobListing key={job.id} job={job} />
            ))}
          </div>
        )}

        {status === 'success' && totalPages > 1 && (
          <div className='flex justify-center gap-2 mt-8'>
            {Array.from({ length: totalPages }, (_, i) => i).map((page) => (
              <button
                key={page}
                type='button'
                onClick={() => setCurrentPage(page)}
                className={`h-9 w-9 rounded-md text-sm font-medium ${
                  page === currentPage
                    ? 'bg-mist-500 text-white'
                    : 'bg-white text-gray-700 hover:bg-mist-100 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
                }`}
              >
                {page + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
export default JobListings;
