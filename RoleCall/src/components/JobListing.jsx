import { useState } from 'react';
import { FaMapMarker } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const JobListing = ({ job }) => {
  const [showFullDescription, setShowFullDescription] = useState(false);

  let description = job.description;

  if (!showFullDescription) {
    description = description.substring(0, 90) + '...';
  }

  return (
    <div className='animate-fade-in bg-mist-100 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-200 relative dark:bg-gray-800'>
      <div className='p-4'>
        <div className='mb-6'>
          <div className='text-gray-600 my-2 dark:text-gray-400'>
            {job.typeLabel ?? job.type}
          </div>
          <div className='flex items-center justify-between'>
            <h3 className='text-xl font-bold dark:text-gray-100'>{job.title}</h3>
            <span className='text-gray-600 dark:text-gray-400'>{job.company}</span>
          </div>
        </div>

        <div className='mb-5 dark:text-gray-300'>{description}</div>

        <button
          onClick={() => setShowFullDescription((prevState) => !prevState)}
          className='text-mist-600 mb-5 hover:text-mist-700'
        >
          {showFullDescription ? 'Less' : 'More'}
        </button>

        <h3 className='text-mist-600 mb-2'>{job.salary} / Year</h3>

        <div className='border border-gray-100 mb-5 dark:border-gray-700'></div>

        <div className='flex flex-col lg:flex-row justify-between mb-4'>
          <div className='text-orange-700 mb-3'>
            <FaMapMarker className='inline text-lg mb-1 mr-1' />
            {job.location}
          </div>
          <Link
            to={`/jobs/${job.id}`}
            className='h-[36px] bg-mist-500 hover:bg-mist-600 text-white px-4 py-2 rounded-lg text-center text-sm'
          >
            Read More
          </Link>
        </div>
      </div>
    </div>
  );
};
export default JobListing;