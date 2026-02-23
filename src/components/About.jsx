import jordan from '../assets/jordan.jpg';

const About = () => {
  return (
    <section className='pt-5'>
        <img src={ jordan } alt="Jordan logo" className='w-36 h-36 rounded-full'/>
        <p>Asabeneh Yetayeh</p>
    </section>
  );
}

export default About;