import Image from "next/image";
import Link from "next/link";
import Highlighter from "./HighLighter";

const FeaturesList = () => {
  return (
    <section className="pt-12.5">
      <div className="mx-auto max-w-[1170px] px-4 sm:px-8 xl:px-0">
        <div className="grid gap-7.5 sm:grid-cols-12">
          {/* <!-- features item --> */}
          <div className="sm:col-span-12">
            <Highlighter>
              <div className="features-box-border relative rounded-3xl">
                <div className="box-hover relative overflow-hidden rounded-3xl p-10 xl:p-15">
                  <div className="relative z-20 flex items-center justify-between">
                    <div className="w-full max-w-[477px]">
                      <span className="hero-subtitle-gradient relative mb-4 inline-flex items-center gap-2 rounded-full px-4.5 py-2 text-sm font-medium">
                        <Image
                          src="/images/hero/icon-title.svg"
                          alt="icon"
                          width={16}
                          height={16}
                        />

                        <span className="hero-subtitle-text">
                          Github
                        </span>
                      </span>
                      <h3 className="mb-4.5 text-heading-4 font-bold text-white">
                        Checkout my Github Portfolio
                      </h3>
                      <p className="mb-10 font-medium">
                       Building modern web applications with React, TypeScript, and Node.js. Experienced in full-stack development, UI/UX, and deployment. View my projects and contributions on GitHub to see my skills in action.
                      </p>
                      <Link
                        href="https://github.com/rfarrin"
                        className="features-button-gradient relative inline-flex items-center gap-1.5 rounded-full px-6 py-3 text-sm text-white duration-300 ease-in hover:shadow-button"
                      >
                        Learn more
                        <svg
                          width="14"
                          height="12"
                          viewBox="0 0 14 12"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    
                        </svg>
                      </Link>
                    </div>

                    <div className="relative hidden aspect-square w-full max-w-[428px] sm:block">
                      <Image
                        src="/images/features/Github_logo_svg.svg"
                        alt="icon"
                        fill
                      />
                    </div>
                  </div>

                  {/* <!-- bg shapes --> */}
                  <div className="pointer-events-none absolute inset-0 -z-10 -mx-28 overflow-hidden">
                    <span className="absolute bottom-0 right-0">
                      <Image
                        src="/images/features/shape-01.png"
                        alt="shape"
                        width={282}
                        height={226}
                      />
                    </span>
                    <span className="absolute left-0 top-0 aspect-1170/192 w-full">
                      <Image
                        src="/images/features/shape-02.svg"
                        alt="shape"
                        fill
                      />
                    </span>
                    <span className="absolute bottom-0 left-1/2 h-full w-full -translate-x-1/2">
                      <Image
                        src="/images/blur/blur-03.svg"
                        alt="blur-sm"
                        fill
                        className="max-w-none"
                      />
                    </span>
                    <span className="absolute bottom-0 left-1/2 h-full w-full -translate-x-1/2">
                      <Image
                        src="/images/blur/blur-04.svg"
                        alt="blur-sm"
                        fill
                        className="max-w-none"
                      />
                    </span>
                    <span className="absolute bottom-0 left-1/2 aspect-530/270 w-full max-w-[530px] -translate-x-1/2">
                      <Image
                        src="/images/blur/blur-05.svg"
                        alt="blur-sm"
                        fill
                        className="max-w-none"
                      />
                    </span>
                    <span className="absolute right-0 top-0 aspect-580/430 w-full max-w-[580px]">
                      <Image
                        src="/images/features/shape-03.svg"
                        alt="shape"
                        fill
                        className="max-w-none"
                      />
                    </span>
                  </div>
                </div>
              </div>
            </Highlighter>
          </div>

          {/* <!-- features item --> */}
          <div className="sm:col-span-7">
            <Highlighter>
              <div className="features-box-border relative rounded-3xl">
                <div className="box-hover box-hover-small relative overflow-hidden rounded-3xl px-11 pb-14 pt-12.5">
                  <div className="relative z-20">
                    <span className="icon-border relative mx-auto mb-13.5 inline-flex h-20 w-full max-w-[80px] items-center justify-center rounded-full">
                      <Image
                        src="/images/features/icon-05.svg"
                        alt="icon"
                        width={32}
                        height={32}
                      />
                    </span>

                    <h3 className="mb-4.5 text-heading-6 font-semibold text-white">
                      Web Development Expertise
                    </h3>
                    <p className="font-medium">
                      Experienced in building responsive and modern web interfaces
                      using React, Next.js, and Tailwind CSS. Proficient in
                      creating comprehensive and well-structured documentation for
                      projects and applications.
                 
                    </p>
                  </div>

                  {/* <!-- bg shapes --> */}
                  <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                    <span className="absolute bottom-0 left-0 h-full w-full bg-[url(/images/blur/blur-06.svg)] bg-cover bg-center bg-no-repeat"></span>

                    <span className="absolute right-0 top-0 h-full w-full bg-[url(/images/blur/blur-07.svg)] bg-cover bg-center bg-no-repeat"></span>

                    <span className="absolute right-[16%] top-[16%]">
                      <Image
                        src="/images/features/shape-04.svg"
                        alt="shape"
                        width={250}
                        height={135}
                      />
                    </span>
                    <span className="absolute bottom-0 left-0 aspect-521/335 w-full max-w-[521px]">
                      <Image
                        src="/images/blur/blur-08.svg"
                        alt="blur-sm"
                        fill
                        className="max-w-none"
                      />
                    </span>
                    <span className="absolute bottom-0 left-0 aspect-287/256 w-full max-w-[287px]">
                      <Image
                        src="/images/blur/blur-09.svg"
                        alt="blur-sm"
                        fill
                        className="max-w-none"
                      />
                    </span>
                  </div>
                </div>
              </div>
            </Highlighter>
          </div>

          {/* <!-- features item --> */}
          <div className="sm:col-span-5">
            <Highlighter>
              <div className="features-box-border relative rounded-3xl">
                <div className="box-hover box-hover-small relative overflow-hidden rounded-3xl px-11 pb-14 pt-12.5">
                  <div className="relative z-20">
                    <span className="icon-border relative mx-auto mb-13.5 inline-flex h-20 w-full max-w-[80px] items-center justify-center rounded-full">
                      <Image
                        src="/images/features/icon-07.svg"
                        alt="icon"
                        width={32}
                        height={32}
                      />
                    </span>

                    <h3 className="mb-4.5 text-heading-6 font-semibold text-white">
                      Proficiency in Cutting-edge Technologies
                    </h3>
                    <p className="font-medium">
                      Proficient in working with cutting-edge technologies to build innovative solutions. Experienced in building responsive and modern web interfaces
                      using React, Next.js, and Tailwind CSS. 
                    </p>
                  </div>

                  {/* <!-- bg shapes --> */}
                  <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                    <span className="absolute right-[14%] top-[17%]">
                      <Image
                        src="/images/features/shape-05.svg"
                        alt="shape"
                        width={178}
                        height={102}
                      />
                    </span>

                    <span className="absolute bottom-0 left-0 h-full w-full bg-[url(/images/blur/blur-10.svg)] bg-cover bg-center bg-no-repeat"></span>

                    <span className="absolute right-0 top-0 aspect-394/336 w-full max-w-[394px]">
                      <Image
                        src="/images/blur/blur-11.svg"
                        alt="blur-sm"
                        fill
                        className="max-w-none"
                      />
                    </span>
                    <span className="absolute right-0 top-0">
                      <Image
                        src="/images/blur/blur-12.svg"
                        alt="blur-sm"
                        className="max-w-none"
                        width={160}
                        height={303}
                      />
                    </span>
                  </div>
                </div>
              </div>
            </Highlighter>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesList;

