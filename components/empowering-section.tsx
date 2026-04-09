import Image from 'next/image';

export function EmpoweringSection() {
  return (
    <section className="w-full bg-white py-10 sm:py-16">
      <div className="mx-auto px-4" style={{ maxWidth: '1392px' }}>
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 w-full">
          {/* Left column - Image */}
          <div className="flex-shrink-0 w-full md:w-auto">
            <Image
              src="/images/empowering-workforce.png"
              alt="Two hands reaching toward each other with glowing energy"
              width={480}
              height={360}
              className="rounded-[20px] object-cover w-full md:w-auto"
              style={{ maxHeight: '360px' }}
            />
          </div>

          {/* Right column - Text */}
          <div className="flex flex-col">
            <h2
              className="text-[32px] sm:text-[42px] lg:text-[55px]"
              style={{ color: '#24076D', fontWeight: 400, lineHeight: 1.1 }}
            >
              Empowering your{' '}
              <br className="hidden sm:block" />
              entire Workforce
            </h2>

            <p
              className="mt-4 sm:mt-6 text-[16px] sm:text-[19px]"
              style={{ color: '#13043F', fontWeight: 400, lineHeight: 1.6 }}
            >
              We provide trusted, pioneering knowledge designed to empower every role
              within the primary care workforce. By simplifying learning and connecting
              essential global resources, we support both clinical and non-clinical
              professionals in their pursuit of professional growth and development.
              Our commitment to uncompromising accuracy and streamlined accessibility
              ensures that from clinicians to reception teams, every member of the hub can
              act with confidence. Ultimately, we strip away complexity to fuel the growth of
              the healthcare workforce, measuring our success by the lives improved and the
              quality of care delivered to patients today and into the future.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
