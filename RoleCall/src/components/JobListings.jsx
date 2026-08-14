import { useState } from 'react';
import JobListing from './JobListing';
import jobsData from '../data/jobs.json';

const JOBS_PER_PAGE = 9;

const JobListings = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(jobsData.length / JOBS_PER_PAGE);

  const jobs = jobsData.slice(
    (currentPage - 1) * JOBS_PER_PAGE,
    currentPage * JOBS_PER_PAGE
  );

  return (
    <section className='bg-mist-50 px-4 py-10'>
      <div className='container-xl lg:container m-auto'>
        <h2 className='text-3xl font-bold text-mist-600 mb-6 text-center'>
          Browse Jobs
        </h2>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
          {jobs.map((job) => (
            <JobListing key={job.id} job={job} />
          ))}
        </div>

        {totalPages > 1 && (
          <div className='flex justify-center gap-2 mt-8'>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(
              (page) => (
                <button
                  key={page}
                  type='button'
                  onClick={() => setCurrentPage(page)}
                  className={`h-9 w-9 rounded-md text-sm font-medium ${
                    page === currentPage
                      ? 'bg-mist-500 text-white'
                      : 'bg-white text-gray-700 hover:bg-mist-100'
                  }`}
                >
                  {page}
                </button>
              )
            )}
          </div>
        )}
      </div>
    </section>
  );
};
export default JobListings;
