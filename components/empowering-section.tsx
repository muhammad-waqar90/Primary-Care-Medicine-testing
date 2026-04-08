import Image from 'next/image';

export function EmpoweringSection() {
  return (
    <section
      className="w-full bg-white"
      style={{ height: '529px' }}
    >
      <div className="mx-auto px-4 h-full flex items-center" style={{ maxWidth: '1392px' }}>
        <div className="flex items-center gap-12 w-full">
          {/* Left column - Image */}
          <div className="flex-shrink-0">
            <Image
              src="/images/empowering-workforce.png"
              alt="Two hands reaching toward each other with glowing energy"
              width={480}
              height={360}
              className="rounded-[20px] object-cover"
              style={{ height: '360px', width: 'auto' }}
            />
          </div>

          {/* Right column - Text */}
          <div className="flex flex-col">
            <h2
              className="font-sans"
              style={{
                fontSize: '55px',
                color: '#24076D',
                fontWeight: 400,
                lineHeight: 1.1,
              }}
            >
              Empowering your{' '}
              <br />
              entire Workforce
            </h2>

            <p
              className="font-sans mt-6"
              style={{
                fontSize: '19px',
                color: '#13043F',
                fontWeight: 400,
                lineHeight: 1.6,
              }}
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
