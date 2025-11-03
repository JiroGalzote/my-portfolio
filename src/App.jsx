import React, { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import './index.css';

export default function App() {
  
  const aboutRef = useRef(null);
  const contactRef = useRef(null);
  const projectsRef = useRef(null);
  const skillsRef = useRef(null);  // New ref for Skills section

  const [aboutVisible, setAboutVisible] = useState(false);
  const [contactVisible, setContactVisible] = useState(false);
  const [projectsVisible, setProjectsVisible] = useState(false);
  const [skillsVisible, setSkillsVisible] = useState(false);  // New state for Skills visibility
  
  const [scrollDirection, setScrollDirection] = useState('down');

  
  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

 
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === aboutRef.current) {
            setAboutVisible(entry.isIntersecting);
          }
          if (entry.target === contactRef.current) {
            setContactVisible(entry.isIntersecting);
          }
          if (entry.target === projectsRef.current) {
            setProjectsVisible(entry.isIntersecting);
          }
          if (entry.target === skillsRef.current) {  // New observer for Skills
            setSkillsVisible(entry.isIntersecting);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (aboutRef.current) observer.observe(aboutRef.current);
    if (contactRef.current) observer.observe(contactRef.current);
    if (projectsRef.current) observer.observe(projectsRef.current);
    if (skillsRef.current) observer.observe(skillsRef.current);  // Observe Skills

    return () => observer.disconnect();
  }, []);


  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY) {
        setScrollDirection('down');
      } else {
        setScrollDirection('up');
      }
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-50 overflow-y-auto relative">
      
      <nav className="sticky top-0 z-10 bg-white/90 backdrop-blur-sm shadow-lg border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-slate-800">My Portfolio</h1>
          <div className="flex space-x-4">
            <Button
              onClick={() => scrollToSection(aboutRef)}
              className="bg-slate-800 text-white px-4 py-2 rounded-full hover:bg-slate-700 transition-colors duration-300"
            >
              About Me
            </Button>
            <Button
              onClick={() => scrollToSection(skillsRef)}  // New Skills button
              className="bg-purple-600 text-white px-4 py-2 rounded-full hover:bg-purple-700 transition-colors duration-300"
            >
              Skills
            </Button>
            <Button
              onClick={() => scrollToSection(projectsRef)}
              className="bg-green-600 text-white px-4 py-2 rounded-full hover:bg-green-700 transition-colors duration-300"
            >
              Projects
            </Button>
            <Button
              onClick={() => scrollToSection(contactRef)}
              className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition-colors duration-300"
            >
              Contact
            </Button>
          </div>
        </div>
      </nav>

     
      <div>
        <div
          id="about"
          ref={aboutRef}
          className={`min-h-screen flex items-center justify-center p-4 ${
            aboutVisible ? 'opacity-100 transform translate-y-0' : `opacity-0 transform ${scrollDirection === 'down' ? 'translate-y-10' : '-translate-y-10'}`
          } transition-all duration-1000`}
        >
          <div className="max-w-6xl w-full bg-white rounded-3xl shadow-lg p-10 flex flex-col md:flex-row items-center">
            
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl md:text-4xl font-semibold mb-2 text-slate-800">
                Hi, I'm <span className="text-slate-900 font-bold">Jiro Galzote</span>
              </h1>
              <h2 className="text-4xl md:text-5xl font-extrabold text-blue-600 mb-4">
             BSCS 3-2
              </h2>
              <p className="text-slate-600 leading-relaxed mb-6">
              Simple man trying to survive.
              </p>

              <div className="flex flex-wrap justify-center md:justify-start gap-4">
               <Button
              onClick={() => scrollToSection(projectsRef)}
              className="bg-green-600 text-white px-4 py-2 rounded-full hover:bg-green-700 transition-colors duration-300"
            >
              Projects
            </Button>
            
         
                <a href="https://github.com/JiroGalzote" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="border-blue-400 text-blue-600 px-6 py-2 rounded-full hover:bg-blue-50 transition-colors duration-300">
                    My Github 
                  </Button>
                </a>
              </div>
            </div>

            <div className="flex-1 mt-8 md:mt-0 flex justify-center">
              <img
                src="ganda.jfif"
                alt="jiro"
                className="rounded-2xl w-72 md:w-96 object-cover shadow-md"
              />
            </div>
          </div>
        </div>

        <section  // New Skills section
          id="skills"
          ref={skillsRef}
          className={`py-16 px-4 bg-gradient-to-b from-purple-50 to-green-50 ${
            skillsVisible ? 'opacity-100 transform translate-y-0' : `opacity-0 transform ${scrollDirection === 'down' ? 'translate-y-10' : '-translate-y-10'}`
          } transition-all duration-1000`}
        >
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-extrabold text-center text-purple-600 mb-8">
              My Skills
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <Button className="bg-orange-500 text-white px-4 py-2 rounded-full hover:bg-orange-600 transition-colors duration-300" disabled>
                Java
              </Button>
              <Button className="bg-blue-500 text-white px-4 py-2 rounded-full hover:bg-blue-600 transition-colors duration-300" disabled>
                Python
              </Button>
              <Button className="bg-red-500 text-white px-4 py-2 rounded-full hover:bg-red-600 transition-colors duration-300" disabled>
                HTML
              </Button>
              <Button className="bg-cyan-500 text-white px-4 py-2 rounded-full hover:bg-cyan-600 transition-colors duration-300" disabled>
                CSS
              </Button>
              <Button className="bg-indigo-500 text-white px-4 py-2 rounded-full hover:bg-indigo-600 transition-colors duration-300" disabled>
                MySQL
              </Button>
            </div>
          </div>
        </section>

        <section
          id="projects"
          ref={projectsRef}
          className={`py-16 px-4 bg-gradient-to-b from-green-50 to-blue-50 ${
            projectsVisible ? 'opacity-100 transform translate-y-0' : `opacity-0 transform ${scrollDirection === 'down' ? 'translate-y-10' : '-translate-y-10'}`
          } transition-all duration-1000`}
        >
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-extrabold text-center text-green-600 mb-8">
              My Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="shadow-lg bg-white/90 backdrop-blur-sm rounded-2xl hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <CardTitle className="text-xl text-slate-800">My Music Video HTML</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600 mb-4">This is one of the first project I created.</p>
                  <div className="flex gap-2">
                    <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white">
                      <a href="https://jirogalzote.github.io/MyMusicVideo/" target="_blank" rel="noopener noreferrer">Live</a>
                    </Button>
                    <Button asChild variant="outline" className="border-gray-400 text-gray-700 hover:bg-gray-50">
                      <a href="https://github.com/JiroGalzote/MyMusicVideo" target="_blank" rel="noopener noreferrer">GitHub</a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
              <Card className="shadow-lg bg-white/90 backdrop-blur-sm rounded-2xl hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <CardTitle className="text-xl text-slate-800">My Homepage</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600 mb-4">Includes login, forgot password, sign up and main homepage with no database, only a concept Homepage.</p>
                  <div className="flex gap-2">
                    <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white">
                      <a href="https://jirogalzote.github.io/My_Homeage/" target="_blank" rel="noopener noreferrer">Live</a>
                    </Button>
                    <Button asChild variant="outline" className="border-gray-400 text-gray-700 hover:bg-gray-50">
                      <a href="https://github.com/JiroGalzote/My_Homeage" target="_blank" rel="noopener noreferrer">GitHub</a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
              <Card className="shadow-lg bg-white/90 backdrop-blur-sm rounded-2xl hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <CardTitle className="text-xl text-slate-800">Coffee Shop Menu</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600 mb-4">This is my firs time using css using external css.</p>
                  <div className="flex gap-2">
                    <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white">
                      <a href="https://jirogalzote.github.io/CoffeShop.html/" target="_blank" rel="noopener noreferrer">Live</a>
                    </Button>
                    <Button asChild variant="outline" className="border-gray-400 text-gray-700 hover:bg-gray-50">
                      <a href="https://github.com/JiroGalzote/CoffeShop.html" target="_blank" rel="noopener noreferrer">GitHub</a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section
          id="contact"
          ref={contactRef}
          className={`py-16 px-4 bg-gradient-to-b from-blue-50 to-green-50 ${
            contactVisible ? 'opacity-100 transform translate-y-0' : `opacity-0 transform ${scrollDirection === 'down' ? 'translate-y-10' : '-translate-y-10'}`
          } transition-all duration-1000`}
        >
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-extrabold text-center text-green-600 mb-8">
              Contact Me
            </h2>
            <Card className="shadow-lg bg-white/90 backdrop-blur-sm rounded-2xl">
              <CardHeader>
                <CardTitle className="text-2xl text-center text-slate-800">
                  Send Me a Message 
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <p className="text-slate-600 mb-6 text-center">
                  Have a project in mind or just want to say hi? Drop me a message below!
                </p>
                <h1 className="text-slate-600 mb-6 text-center font-bold">Email: galzotejiro@gmail.com</h1>
                <h1 className="text-slate-600 mb-6 text-center font-bold">Contact Number: 09273017374 </h1>
                <h1 className="text-slate-600 mb-6 text-center font-bold">Facebook: Jiro Galzote</h1>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}
