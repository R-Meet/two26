import { MainLeftSVG, MainRightSVG } from "./landing_svgs"

const LandingPage = () => {
  return (
    <div className='bg-foreground relative w-full flex-1 overflow-hidden pt-20'>
      <div className="text-main w-full">
        <div className="flex flex-col items-center justify-center  ">
          <div className=" leading-none relative">
            <span className="text-9xl font-nichrome-bold">LOOKING</span>
            <div className="w-max h-max absolute top-1/2 left-1/3 rotate-4 text-white bg-black px-7 py-2 rounded-full">
              Independent studio
            </div>
          </div>

          <div className="-mt-5 leading-none relative">
            <span className="text-9xl font-nichrome-bold">SUSPICIOUSLY GOOD</span>

            <div className="w-max h-max absolute top-1 left-2/12 -rotate-8 text-white bg-black px-7 py-2 rounded-full">
              Branding & design
            </div>

            <div className="w-max h-max absolute bottom-1 right-25 -rotate-8 text-white bg-black px-7 py-2 rounded-full">
              No funny business
            </div>
          </div>
        </div>
      </div>
      <div className="w-full -mt-15">
        <video src="/illustration_main.webm" autoPlay muted loop className="block bg-transparent w-full bg-cover"></video>
      </div>
      <MainLeftSVG />
      <MainRightSVG />
    </div>
  )
}

export default LandingPage