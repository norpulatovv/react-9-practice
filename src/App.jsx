import './App.css'
import logo1 from "./assets/Picture.png"
import Section from './components/section'

function App() {

  return (
    <div className='big-div'>
      <div className='mx-auto max-w-[1400px]'>
        <h1 className='text-[#FFFFFF] text-[64px] pt-[70px] font-bold '>Products</h1>
        <div className='flex items-center flex-wrap justify-between gap-[90px] mt-[80px] pb-[50px]'>
          <Section img={logo1} title={"NIKE AIR FORCE 1 ‘07 (white/black)"} price={"$89.99"} text={"I lost left shoe, don’t need this one anymore. Please buy it."} />

          <Section img={logo1} title={"NIKE AIR FORCE 1 ‘07 (white/black)"} price={"$89.99"} text={"I lost left shoe, don’t need this one anymore. Please buy it."} />

          <Section img={logo1} title={"NIKE AIR FORCE 1 ‘07 (white/black)"} price={"$89.99"} text={"I lost left shoe, don’t need this one anymore. Please buy it."} />

          <Section img={logo1} title={"NIKE AIR FORCE 1 ‘07 (white/black)"} price={"$89.99"} text={"I lost left shoe, don’t need this one anymore. Please buy it."} />

          <Section img={logo1} title={"NIKE AIR FORCE 1 ‘07 (white/black)"} price={"$89.99"} text={"I lost left shoe, don’t need this one anymore. Please buy it."} />

          <Section img={logo1} title={"NIKE AIR FORCE 1 ‘07 (white/black)"} price={"$89.99"} text={"I lost left shoe, don’t need this one anymore. Please buy it."} />

        </div>
      </div>
    </div>
  )
}

export default App
