import Link from "next/link";
const About = async() => {
  return (
    <>
    <h1>Hello About</h1>
      <button className='bg-amber-300'>
          <Link href="/">Home</Link>
        </button>
        </>
  )
}

export default About
