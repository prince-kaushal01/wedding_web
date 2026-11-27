import { useEffect, useState } from 'react'
import bg from '../assets/page1_bg.png'
import bottomDeco from '../assets/page1_down.png'
import topLogo from '../assets/page1_toplogo.PNG'

const HomePage = ({ ready }) => {
  const [start, setStart] = useState(false)

  useEffect(() => {
    if (!ready) return
    const t = setTimeout(() => setStart(true), 10) // tiny pause for polish
    return () => clearTimeout(t)
  }, [ready])

  return (
    <div className="relative w-full h-dvh overflow-hidden">

      {/* Background */}
      <img
        src={bg}
        alt=""
        draggable={false}
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* TEXT */}
      <div className="absolute top-[5%] left-0 w-full flex flex-col items-center text-center z-20 px-6 overflow-hidden">

        {/* top logo */}
        <img
          src={topLogo}
          alt=""
          draggable={false}
          className="w-52 object-contain -mt-36 h-96 -mb-40"
          style={{
            transform: start ? 'translateY(0)' : 'translateY(-40px)',
            opacity: start ? 1 : 0,
            transition: 'all 0.8s ease 0s',
          }}
        />

        {/* line 1 */}
        <p
          className="font-cormorant text-[1rem] tracking-wide text-[#871313] mb-4 font-semibold uppercase"
          style={{
            transform: start ? 'translateY(0)' : 'translateY(-40px)',
            opacity: start ? 1 : 0,
            transition: 'all 0.8s ease 0.2s',
          }}
        >
          We&apos;re Getting Married
        </p>

        {/* line 2 */}
        <p
          className="font-cormorant text-[2.2rem] tracking-[0.15em] text-[#871313]"
          style={{
            transform: start ? 'translateY(0)' : 'translateY(-40px)',
            opacity: start ? 1 : 0,
            transition: 'all 0.8s ease 0.4s',
          }}
        >
          HAYAA
        </p>

        {/* line 3 */}
        <p
          className="font-cormorant text-[1.7rem] text-[#871313] -mt-2"
          style={{
            transform: start ? 'translateY(0)' : 'translateY(-40px)',
            opacity: start ? 1 : 0,
            transition: 'all 0.8s ease 0.6s',
          }}
        >
          &
        </p>

        {/* line 4 */}
        <p
          className="font-cormorant text-[2.2rem] tracking-[0.15em] text-[#871313] -mt-2"
          style={{
            transform: start ? 'translateY(0)' : 'translateY(-40px)',
            opacity: start ? 1 : 0,
            transition: 'all 0.8s ease 0.8s',
          }}
        >
          MOHAMMED
        </p>
        {/* red divider line */}
        <div
          className="w-[180px] h-[1px] bg-[#871313] mt-4 mb-4"
          style={{
            transform: start ? 'translateY(0)' : 'translateY(-40px)',
            opacity: start ? 1 : 0,
            transition: 'all 0.8s ease 1s',
          }}
        />

        {/* ST REGIS */}
        <p
          className="font-cormorant text-[1.8rem] tracking-[0.1em] text-[#871313]"
          style={{
            transform: start ? 'translateY(0)' : 'translateY(-40px)',
            opacity: start ? 1 : 0,
            transition: 'all 0.8s ease 1.2s',
          }}
        >
          THE ST REGIS
        </p>

        {/* MUMBAI */}
        <p
          className="font-cormorant text-[1.2rem] tracking-[0.3em] text-[#871313]"
          style={{
            transform: start ? 'translateY(0)' : 'translateY(-40px)',
            opacity: start ? 1 : 0,
            transition: 'all 0.8s ease 1.4s',
          }}
        >
          MUMBAI
        </p>

      </div>

      {/* BOTTOM IMAGE */}
      <img
        src={bottomDeco}
        alt=""
        draggable={false}
        className="absolute -bottom-10 h-[44vh] object-cover object-top z-10"
        style={{
          transform: start ? 'translateY(0)' : 'translateY(120%)',
          opacity: start ? 1 : 0,
          transition: 'all 1.2s cubic-bezier(0.16,1,0.3,1)',
        }}
      />

    </div>
  )
}

export default HomePage