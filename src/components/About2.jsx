const About = () => {
    let a = 3;
    let b = 2;
    const sum = a + b;
  return (
    <section>
        <h2>Prerequisite to get started <span className="font-bold">react.js.</span></h2>
        <ul className="pl-2">
            <li>HTML</li>
            <li>CSS</li>
            <li>JavaScript</li>
        </ul>
        <p>{a} + {b} = {sum}</p>
        <p>I am Asabeneh Yetayeh. I am 200 years old.l love React and thank you for joining 30 Days Of Reach challenge.</p>
    </section>
  );
};

export default About;