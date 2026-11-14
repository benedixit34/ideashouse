import Image from 'next/image';
import { ProjectImage } from '../typings/page';

interface IMAGEGALLERYPROPS {
  data: ProjectImage[];
}

const ImageGallery = ({ data }: IMAGEGALLERYPROPS) => {
  if (!data?.length) return null;

  return (
    <div>
      <div className='container mx-auto p-6'>
        {/* Responsive grid layout */}

        <div className='grid grid-cols-1 md:grid-cols-2 gap-x-8 md:gap-x-8 items-center mb-6'>
          {/* Image Section */}
          <div className='relative h-72 md:h-[30rem] mb-5'>
            {/* Example with a placeholder image */}
            <Image
              src={data[0]?.image}
              alt='Service Image'
              fill
              sizes='(max-width: 768px) 100vw, 50vw'
              className='rounded-t-[15px] rounded-b-none md:rounded-[15px] shadow-lg object-cover'
            />
          </div>

          {/* Text Section */}
          <div className='relative h-72 md:h-[30rem] mb-5'>
            {/* Example with a placeholder image */}
            <Image
              src={data[1]?.image}
              alt='Service Image'
              fill
              sizes='(max-width: 768px) 100vw, 50vw'
              className='rounded-t-[15px] rounded-b-none md:rounded-[15px] shadow-lg object-cover'
            />
          </div>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-x-8 md:gap-x-8 items-center mb-6'>
          {data?.slice(2)?.map((cur, i) => (
            <div key={i} className='relative h-72 md:h-[30rem] mb-5'>
              <Image
                src={cur.image}
                alt='Service Image'
                fill
                sizes='(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw'
                className='rounded-t-[15px] rounded-b-none md:rounded-[15px] shadow-lg object-cover'
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ImageGallery;
