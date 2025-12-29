import CompanionsCards from '@/components/CompanionsCards'
import CompanionsList from '@/components/CompanionsList'
import CTA from '@/components/CTA'
import { recentSessions } from '@/constants'


const Page = () => {
  return (
     <div className='lg:mx-30 lg:my-10 m-5'>
       <h1 className='text-3xl m-2'>Popular Companions</h1>
          <section className="home-section lg:m-5">
           <CompanionsCards
             id='1'
             name="Neura the Brainy Explorer"
             topic="Neural Networm of the Brain"
             subject="science"
             duration={45}
             color="#ffda6e"
            />
            <CompanionsCards
             id='2'
             name="Countsy the number Wizard"
             topic="Derivatives & Integrals"
             subject="Maths"
             duration={30}
             color="#e5d0ff"
            />
            <CompanionsCards
             id='3'
             name="Verba the vocabulary builder"
             topic="Language"
             subject="English Literature"
             duration={30}
             color="#BDE7FF"
            />
          </section>
          <section className="home-section">
            <CompanionsList
            title="Recently Completed sessions"
            companions={recentSessions}
            classNames="w-2/3 max-lg:w-full"
            />
            <CTA/>
          </section>
     </div>
  )
}

export default Page