import React, { useState, useEffect } from 'react';
import { ChevronDown, Mail, MapPin, Github, Linkedin, ExternalLink, Award, Briefcase, GraduationCap, Heart, User, Code, FileText, Activity } from 'lucide-react';
import Shavonne2 from './Shavonne2.png';

// Main App component with a single-page, scrolling design using inline styles
const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'experience', 'projects', 'education', 'activities', 'hobbies', 'contact'];
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && window.scrollY >= section.offsetTop - 100) {
          setActiveSection(sections[i]);
          break;
        }
      }
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const openInNewTab = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  // Helper function to create a glassmorphism card style
  const glassCardStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(15px) saturate(180%)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.5)',
    borderRadius: '1.5rem',
  };

  const NavBar = () => (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 50,
      transition: 'all 0.3s ease-in-out',
      backgroundColor: isScrolled ? 'rgba(0, 0, 0, 0.1)' : 'transparent',
      backdropFilter: isScrolled ? 'blur(12px)' : 'none',
      borderBottom: isScrolled ? '1px solid rgba(255, 255, 255, 0.1)' : 'none',
    }}>
      <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '1rem 1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div 
            style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white', cursor: 'pointer' }}
            onClick={() => scrollToSection('home')}
          >
            Shavonne
          </div>
          <div className="nav-links" style={{ gap: '2rem' }}>
            {[
              { id: 'home', label: 'Home', icon: User },
              { id: 'experience', label: 'Experience', icon: Briefcase },
              { id: 'projects', label: 'Projects', icon: Code },
              { id: 'education', label: 'Education', icon: GraduationCap },
              { id: 'activities', label: 'Activities', icon: Activity },
              { id: 'hobbies', label: 'Hobbies', icon: Heart },
              { id: 'contact', label: 'Contact', icon: Mail }
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.25rem',
                  padding: '0.75rem 0.75rem',
                  borderRadius: '9999px',
                  transition: 'all 0.3s ease-in-out',
                  backgroundColor: activeSection === id ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
                  color: activeSection === id ? 'white' : 'rgba(255, 255, 255, 0.7)',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  fontWeight: '600',
                  outline: 'none',
                  whiteSpace: 'nowrap'
                }}
              >
                <Icon size={16} />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <style>
        {`
          .nav-links {
            display: none;
          }
          @media (min-width: 768px) {
            .nav-links {
              display: flex;
            }
          }
        `}
      </style>
    </nav>
  );

  const SectionTitle = ({ title }) => (
    <h2 style={{ fontSize: '3rem', fontWeight: 'bold', color: 'white', marginBottom: '4rem', textAlign: 'center' }}>{title}</h2>
  );

    const HeroSection = () => (
        <section id="home" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, #4c1d95, #1e3a8a, #431c71)' }}></div>
            <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0, 0, 0, 0.2)' }}></div>
            
            {/* Animated background elements */}
            <div style={{ position: 'absolute', inset: 0 }}>
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        style={{
                            position: 'absolute',
                            width: '0.5rem',
                            height: '0.5rem',
                            backgroundColor: 'rgba(255, 255, 255, 0.2)',
                            borderRadius: '9999px',
                            animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 3}s`,
                            animationDuration: `${2 + Math.random() * 3}s`
                        }}
                    ></div>
                ))}
                {/* CSS for animation keyframes */}
                <style>
                    {`
                        @keyframes pulse {
                            0%, 100% { opacity: 1; }
                            50% { opacity: 0.5; }
                        }
                    `}
                </style>
            </div>

            <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', color: 'white', maxWidth: '56rem', margin: '0 auto', padding: '0 1.5rem' }}>
                <div style={{ marginBottom: '2rem', position: 'relative' }}>
                    {/* Replaced the User icon div with an img tag */}
                    <img 
                        src={Shavonne2} 
                        alt="Profile" 
                        style={{ width: '8rem', height: '8rem', margin: '0 auto 1.5rem', borderRadius: '9999px', objectFit: 'cover', border: '3px solid rgba(255, 255, 255, 0.5)' }} 
                    />
                    <h1 style={{ fontSize: '4rem', lineHeight: '1', fontWeight: 'bold', marginBottom: '1rem', background: 'linear-gradient(90deg, #fff, #b3d1ff, #c3b7e8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        Shavonne
                    </h1>
                    <p style={{ fontSize: '1.5rem', color: 'rgba(255, 255, 255, 0.8)', marginBottom: '2rem' }}>
                        Undergraduate at the National University of Singapore (NUS)
                    </p>
                    <p style={{ fontSize: '1.125rem', color: 'rgba(255, 255, 255, 0.6)', maxWidth: '42rem', margin: '0 auto', lineHeight: '1.625' }}>
                        Major in Data Science and Analytics with a minor in Computer Science, passionate about working with data and creating meaningful insights.
                    </p>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginBottom: '3rem' }}>
                    <button onClick={() => openInNewTab('https://drive.google.com/file/d/1QcsPTAL3eBo8d67Lj0jR9RT1013sARmf/view?usp=sharing')} style={{
                        border: '2px solid rgba(255, 255, 255, 0.3)',
                        padding: '0.75rem 2rem',
                        borderRadius: '9999px',
                        color: 'white',
                        fontWeight: 'bold',
                        transition: 'all 0.3s ease-in-out',
                        cursor: 'pointer',
                        outline: 'none',
                        whiteSpace: 'nowrap',
                        backgroundColor: 'transparent'
                    }}>
                        View Resume
                    </button>
                </div>

                <button 
                    onClick={() => scrollToSection('experience')}
                    style={{
                        animation: 'bounce 1s infinite',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        outline: 'none',
                        display: 'inline-block'
                    }}
                >
                    <ChevronDown size={32} style={{ color: 'rgba(255, 255, 255, 0.6)' }} />
                </button>
                <style>
                    {`
                        @keyframes bounce {
                            0%, 100% { transform: translateY(-25%); animation-timing-function: cubic-bezier(0.8, 0, 1, 1); }
                            50% { transform: translateY(0); animation-timing-function: cubic-bezier(0, 0, 0.2, 1); }
                        }
                    `}
                </style>
            </div>
        </section>
    );
    
  const Section = ({ id, children }) => (
    <section id={id} style={{ padding: '5rem 0', backgroundColor: id === 'experience' || id === 'education' || id === 'contact' ? '#111827' : '#1f2937' }}>
      <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '0 1.5rem' }}>
        {children}
      </div>
    </section>
  );

  const ExperienceSection = () => (
    <Section id="experience">
      <SectionTitle title="Experience" />
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {[
          {
            role: "Data Analytics & Automation Intern",
            company: "Ministry of Manpower (MOM)",
            period: "May 2025 to August 2025",
            description: "Built AI chatbots using prompt engineering and Retrieval-Augmented Generation (RAG) for custom knowledge retrieval. Automated financial workflows via Robotic Process Automation (RPA), streamlining data management and web scraping. Data cleaning and processing of large inconsistent data and automation of recurrent invoice flagging Python programming.",
            achievements: ["AI Chatbots", "RAG", "RPA", "Python", "Data Cleaning"]
          },
          {
            role: "Undergraduate Research Assistant",
            company: "National University of Singapore",
            period: "April 2024 to Present",
            description: "Provided administrative and secretarial support to AI Health Community Project. Created and managed community website and social media content for community events. Conducted literature review for AI-Assisted Depression Detection System and Personalized Health Support Project.",
            achievements: ["Community Management", "Web Development", "Social Media", "Research"]
          },
          {
            role: "Software Technical Consultant",
            company: "Skybots Pte Ltd",
            period: "March 2023 to July 2023",
            description: "Automated manual accounting, audit, and administrative processes using UiPath Robotics Process Automation (RPA), Excel VBA, and Google AppScript. Developed analytical and operational dashboards with integration of ChatGPT. Dashboards developed include timesheet tracking system and sustainability (ESG) tracking and marketing dashboard.",
            achievements: ["RPA", "UiPath", "Excel VBA", "Google AppScript", "ChatGPT"]
          },
          {
            role: "Student Agency Consultant",
            company: "Singapore Polytechnic",
            period: "March 2022 to August 2022",
            description: "Handled multiple automation projects for accounting and auditing processes using Robotics Process Automation (RPA), Microsoft Excel and Word functions. Worked on marketing projects which require animation and videography skills. Assisted in RPA workshops and hosted automation training workshop for clients.",
            achievements: ["RPA", "Microsoft Office", "Videography", "Training"]
          }
        ].map((exp, index) => (
          <div key={index} style={{...glassCardStyle, padding: '2rem', transition: 'all 0.3s ease-in-out', ':hover': { transform: 'scale(1.02)' }}}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem', '@media (min-width: 768px)': { flexDirection: 'row', alignItems: 'center' } }}>
              <div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white', marginBottom: '0.25rem' }}>{exp.role}</h3>
                <p style={{ color: '#60a5fa', fontSize: '1.125rem' }}>{exp.company}</p>
              </div>
              <div style={{ color: 'rgba(156, 163, 175, 1)', fontSize: '0.875rem', backgroundColor: 'rgba(55, 65, 81, 0.5)', padding: '0.5rem 1rem', borderRadius: '9999px', whiteSpace: 'nowrap', marginTop: '1rem', '@media (min-width: 768px)': { marginTop: 0 } }}>
                {exp.period}
              </div>
            </div>
            <p style={{ color: '#d1d5db', marginBottom: '1rem' }}>{exp.description}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {exp.achievements.map((achievement, i) => (
                <span key={i} style={{ backgroundColor: 'rgba(59, 130, 246, 0.2)', color: 'rgb(147, 197, 253)', padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.875rem' }}>
                  {achievement}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );

  const ProjectsSection = () => (
    <Section id="projects">
      <SectionTitle title="Projects & Competitions" />
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem', '@media (min-width: 768px)': { gridTemplateColumns: 'repeat(2, 1fr)' }, '@media (min-width: 1024px)': { gridTemplateColumns: 'repeat(3, 1fr)' } }}>
        {[
          {
            title: "National AI Student Challenge (NAISC) 2025 Temus Track",
            description: "Built a no-code platform for real-time, multi-agent AI avatar conversations with voice/text using WhisperAI, Wakeword, and Temus API. Developed full-stack system with Flask, React, and LangChain, integrating LLMs like ChatGPT.",
            tech: ["AI", "Flask", "React", "LangChain", "LLMs"],
            image: "🤖",
            award: "Finalist",
            link: "https://www.youtube.com/watch?v=Gu8HcwTYqCc"
          },
          {
            title: "Twitter Sentiment Analysis",
            description: "Conducted sentiment analysis on Twitter data using traditional machine learning and transformer-based models, including preprocessing, exploratory data analysis, and model training.",
            tech: ["Machine Learning", "Transformers", "NLP"],
            image: "🐦",
            award: "",
            link: "https://github.com/ShavonneLim/sentiment_analysis_of_twitter_tweets"
          },
          {
            title: "NUS School of Computing (SoC) Hack4Good 2025",
            description: "Designed and developed a full-stack e-commerce webpage for Muhammadiyah Welfare Home using HTML, CSS, JavaScript, Python and SQL.",
            tech: ["Full-Stack", "HTML", "CSS", "JavaScript", "Python", "SQL"],
            image: "💻",
            award: "",
            link: "https://github.com/AsJayTee/Hack4Good-2025"
          },
          {
            title: "Trailblazer Nomura AI Challenge 2024",
            description: "Proposed AI solutions including a personalized financial coach chatbot to enhance customer financial services, and a policy consolidation chatbot to ensure consistent updates across employee handbooks.",
            tech: ["AI", "Chatbot", "Financial Tech"],
            image: "🧠",
            award: "",
            link: "#"
          },
          {
            title: "NUS Health Hack 2024",
            description: "Developed a medical management tool using Microsoft Excel VBA to assist healthcare facilities in identifying carbon hotspots and equipment demands, contributing to a strategic approach for emissions reduction.",
            tech: ["Excel VBA", "Data Management", "Health Tech"],
            image: "🏥",
            award: "",
            link: "#"
          },
          {
            title: "NUS Statistics and Data Science (SDS) Data the Explorer 2023",
            description: "Transformed a sleep efficiency dataset into a meaningful dashboard within 2 hours.",
            tech: ["Data Science", "Data Viz", "Dashboarding"],
            image: "📈",
            award: "3rd Place",
            link: "#"
          }
        ].map((project, index) => {
          const content = (
            <>
              <div style={{ height: '12rem', background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.2), rgba(59, 130, 246, 0.2))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3.75rem' }}>
                {project.image}
              </div>
              <div style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'white' }}>{project.title}</h3>
                  {project.link !== '#' && <ExternalLink size={16} style={{ color: 'rgba(156, 163, 175, 1)', transition: 'color 0.3s' }} />}
                </div>
                <p style={{ color: '#d1d5db', marginBottom: '1rem' }}>{project.description}</p>
                {project.award && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                    <Award size={16} style={{ color: '#facc15' }} />
                    <span style={{ color: '#facc15', fontSize: '0.875rem' }}>{project.award}</span>
                  </div>
                )}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {project.tech.map((tech, i) => (
                    <span key={i} style={{ backgroundColor: 'rgba(168, 85, 247, 0.2)', color: 'rgba(216, 180, 254, 1)', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', fontSize: '0.875rem' }}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </>
          );
          return project.link !== '#' ? (
            <a key={index} href={project.link} target="_blank" rel="noopener noreferrer" style={{...glassCardStyle, overflow: 'hidden', transition: 'all 0.3s ease-in-out', textDecoration: 'none', color: 'inherit', ':hover': { transform: 'scale(1.05)' }}}>
              {content}
            </a>
          ) : (
            <div key={index} style={{...glassCardStyle, overflow: 'hidden', transition: 'all 0.3s ease-in-out', textDecoration: 'none', color: 'inherit'}}>
              {content}
            </div>
          );
        })}
      </div>
    </Section>
  );

  const EducationSection = () => (
    <Section id="education">
      <SectionTitle title="Education" />
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {[
          {
            degree: "Bachelor of Science (Honours) with a Major in Data Science and Analytics & Minor in Computer Science",
            school: "National University of Singapore",
            period: "Aug 2023 - Jul 2027",
            coursework: [
              "Principles of Data Science",
              "Introduction to Machine Learning",
              "Probability and Statistics",
              "Programming for Data Science",
              "Data Structures and Algorithms",
              "Database Systems",
            ],
            awards: []
          },
          {
            degree: "Diploma in Accountancy",
            school: "Singapore Polytechnic",
            period: "Apr 2020 - Apr 2023",
            achievements: ["CCA Grade: Gold with Honours"],
            awards: [
              "Placed on the Director's Honour Roll for academic excellence (Top 10%)",
              "Edusave Certificate of Academic Achievement 2023",
              "Edusave Merit Bursary 2023",
              "Edusave Certificate of Academic Achievement 2021",
              "Edusave Merit Bursary 2021"
            ]
          }
        ].map((edu, index) => (
          <div key={index} style={{...glassCardStyle, padding: '2rem', transition: 'all 0.3s ease-in-out', ':hover': { transform: 'scale(1.02)' }}}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem', '@media (min-width: 768px)': { flexDirection: 'row', alignItems: 'center' } }}>
              <div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white', marginBottom: '0.25rem' }}>{edu.degree}</h3>
                <p style={{ color: '#4ade80', fontSize: '1.125rem' }}>{edu.school}</p>
              </div>
              <div style={{ color: 'rgba(156, 163, 175, 1)', fontSize: '0.875rem', backgroundColor: 'rgba(55, 65, 81, 0.5)', padding: '0.5rem 1rem', borderRadius: '9999px', whiteSpace: 'nowrap', marginTop: '1rem', '@media (min-width: 768px)': { marginTop: 0 } }}>
                {edu.period}
              </div>
            </div>
            {edu.awards.length > 0 && (
              <div style={{ marginTop: '1.5rem' }}>
                <h4 style={{ fontSize: '1rem', fontWeight: 'bold', color: 'white', marginBottom: '0.75rem' }}>Academic Awards</h4>
                <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', color: '#d1d5db' }}>
                  {edu.awards.map((award, i) => (
                    <li key={i} style={{ marginBottom: '0.5rem' }}>{award}</li>
                  ))}
                </ul>
              </div>
            )}
              {edu.coursework && edu.coursework.length > 0 && (
                <div style={{ marginTop: '1.5rem' }}>
                  <h4 style={{ fontSize: '1rem', fontWeight: 'bold', color: 'white', marginBottom: '0.75rem' }}>Relevant Coursework</h4>
                  <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', color: '#d1d5db' }}>
                    {edu.coursework.map((course, i) => (
                      <li key={i} style={{ marginBottom: '0.5rem' }}>{course}</li>
                    ))}
                  </ul>
                </div>
              )}
              {edu.achievements && edu.achievements.length > 0 && (
                <div style={{ marginTop: '1.5rem' }}>
                  <h4 style={{ fontSize: '1rem', fontWeight: 'bold', color: 'white', marginBottom: '0.75rem' }}>Achievements</h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {edu.achievements.map((achievement, i) => (
                      <span key={i} style={{ color: 'white', fontSize: '0.875rem', backgroundColor: 'rgba(76, 209, 55, 0.5)', padding: '0.5rem 1rem', borderRadius: '9999px', whiteSpace: 'nowrap' }}>
                        {achievement}
                      </span>
                    ))}
                  </div>
                </div>
              )}
          </div>
        ))}
      </div>
    </Section>
  );

  const ActivitiesSection = () => (
    <Section id="activities">
      <SectionTitle title="Activities & Societies" />
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {[
          {
            school: "National University of Singapore",
            activities: [
              "NUS Statistics & Data Science Society AY24/25, Events Executive",
              "NUS Netball Recreational Club Public Relations Director",
              "NUS Mathematics & Statistics Orientation Camp AY24/25, Secretary & Treasurer"
            ]
          },
          {
            school: "Singapore Polytechnic",
            activities: [
              "SP x ISCA Cares Event Organising Committee",
              "SP Diploma of Accountancy (DAC) Instagram Content Creator",
              "Events Manager & Treasurer of SPVC",
              "Member of Singapore Polytechnic Videography Club (SPVC)",
              "Member of Singapore Polytechnic Leo Club (Community Service)"
            ]
          }
        ].map((activityGroup, index) => (
          <div key={index} style={{...glassCardStyle, padding: '2rem', transition: 'all 0.3s ease-in-out', ':hover': { transform: 'scale(1.02)' }}}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white', marginBottom: '1rem' }}>{activityGroup.school}</h3>
            <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', color: '#d1d5db' }}>
              {activityGroup.activities.map((activity, i) => (
                <li key={i} style={{ marginBottom: '0.5rem' }}>{activity}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );

  const HobbiesSection = () => (
    <Section id="hobbies">
      <SectionTitle title="Hobbies & Interests" />
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem', '@media (min-width: 768px)': { gridTemplateColumns: 'repeat(4, 1fr)' } }}>
        {[
          { icon: "🏃‍♀️", title: "Jogging", description: "Staying active and enjoying the outdoors." },
          { icon: "🎧", title: "Music Making", description: "Making covers and composing songs, including songwriting, music recording, and music editing.", link: "https://open.spotify.com/artist/21t68myz7dG2pVKNOKWr71?si=VLNB8ODKSlGbJ-7i-u4L0Q" }
        ].map((hobby, index) => {
          const content = (
            <>
              <div style={{ fontSize: '2.25rem', marginBottom: '1rem' }}>{hobby.icon}</div>
              <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold', color: 'white', marginBottom: '0.5rem' }}>{hobby.title}</h3>
              <p style={{ color: '#d1d5db', fontSize: '0.875rem' }}>{hobby.description}</p>
            </>
          );
          return hobby.link ? (
            <a key={index} href={hobby.link} target="_blank" rel="noopener noreferrer" style={{...glassCardStyle, padding: '1.5rem', textAlign: 'center', transition: 'all 0.3s ease-in-out', textDecoration: 'none', color: 'inherit', ':hover': { transform: 'scale(1.05)' }}}>
              {content}
            </a>
          ) : (
            <div key={index} style={{...glassCardStyle, padding: '1.5rem', textAlign: 'center', transition: 'all 0.3s ease-in-out', textDecoration: 'none', color: 'inherit'}}>
              {content}
            </div>
          );
        })}
      </div>
    </Section>
  );

  const ContactSection = () => (
    <Section id="contact">
      <SectionTitle title="Let's Connect" />
      
      <div style={{ maxWidth: '42rem', margin: '0 auto', padding: '0 1.5rem', textAlign: 'center' }}>
        <p style={{ fontSize: '1.25rem', color: '#d1d5db', marginBottom: '3rem' }}>
          Ready to create something amazing together? I'd love to hear from you!
        </p>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem', marginBottom: '3rem', '@media (min-width: 768px)': { gridTemplateColumns: 'repeat(2, 1fr)' } }}>
          {[
            { icon: Mail, label: "Email", value: "shavonnelim12@gmail.com", href: "mailto:shavonnelim12@gmail.com" },
            { icon: MapPin, label: "Location", value: "Singapore", href: "#" }
          ].map((contact, index) => (
            <a
              key={index}
              href={contact.href}
              style={{...glassCardStyle, padding: '1.5rem', display: 'block', transition: 'all 0.3s ease-in-out', ':hover': { transform: 'scale(1.05)' }}}
            >
              <contact.icon size={32} style={{ margin: '0 auto 1rem', color: '#60a5fa' }} />
              <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold', color: 'white', marginBottom: '0.5rem' }}>{contact.label}</h3>
              <p style={{ color: '#d1d5db' }}>{contact.value}</p>
            </a>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginBottom: '3rem' }}>
          {[
            { icon: Github, href: "https://github.com/ShavonneLim" },
            { icon: Linkedin, href: "https://www.linkedin.com/in/shavonnelim" },
            { icon: FileText, href: "https://drive.google.com/file/d/1QcsPTAL3eBo8d67Lj0jR9RT1013sARmf/view?usp=sharing" }
          ].map((social, index) => (
            <a
              key={index}
              href={social.href}
              style={{
                width: '3rem',
                height: '3rem',
                backgroundColor: 'rgba(55, 65, 81, 0.5)',
                borderRadius: '9999px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'rgba(156, 163, 175, 1)',
                transition: 'all 0.3s ease-in-out',
                ':hover': { transform: 'scale(1.1)', color: 'white', backgroundColor: 'rgba(59, 130, 246, 0.2)' }
              }}
            >
              <social.icon size={20} />
            </a>
          ))}
        </div>
      </div>
    </Section>
  );

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#111827', fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", sans-serif', color: 'white' }}>
      <NavBar />
      <HeroSection />
      <ExperienceSection />
      <ProjectsSection />
      <EducationSection />
      <ActivitiesSection />
      <HobbiesSection />
      <ContactSection />
    </div>
  );
};

export default Portfolio;