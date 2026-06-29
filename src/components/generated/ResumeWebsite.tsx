import * as React from "react";
import { motion } from "framer-motion";
interface SkillItem {
  id: string;
  label: string;
  p1: string;
  p2: string;
}
interface MindsetItem {
  id: string;
  label: string;
  p1: string;
  p2: string;
}
const SKILLS: SkillItem[] = [{
  id: "research",
  label: "Research",
  p1: "Research is the foundation of every design decision. I conduct contextual interviews, ethnographic observations, and desk research to uncover latent user needs.",
  p2: "By combining qualitative and quantitative methods, I build a clear picture of the problem space before any solution is explored."
}, {
  id: "sensemaking",
  label: "Sensemaking",
  p1: "Raw data means nothing without structure. I use affinity mapping, journey frameworks, and synthesis workshops to distill complexity into clear insight clusters.",
  p2: "Sensemaking bridges the gap between messy field data and actionable design direction, ensuring no important signal is lost."
}, {
  id: "experiments",
  label: "Experiments",
  p1: "I design rapid experiments to test assumptions before committing to a direction. These range from Wizard-of-Oz tests to concierge prototypes and A/B probes.",
  p2: "Each experiment is framed with a clear hypothesis, a measurable outcome, and a learning agenda so results drive the next step."
}, {
  id: "prototyping",
  label: "Prototyping",
  p1: "Prototypes are my primary language for communicating ideas. I work at every fidelity level from paper sketches to interactive Figma flows to coded micro-interactions.",
  p2: "The goal is always to make the invisible tangible so stakeholders and users can react to something real."
}, {
  id: "validation",
  label: "Validation",
  p1: "Validation closes the loop between design intent and lived experience. I conduct usability tests, desirability surveys, and expert reviews to pressure-test solutions.",
  p2: "Findings feed directly back into the design cycle, ensuring each iteration moves closer to a meaningful, effective outcome."
}];
const MINDSET: MindsetItem[] = [{
  id: "rdd",
  label: "Reverse double diamond",
  p1: "The reverse double diamond inverts the traditional process, starting with a proposed solution and working backward to validate the problem it solves.",
  p2: "This approach is especially powerful in fast-moving contexts where a hypothesis already exists and needs rigorous stress-testing before commitment."
}, {
  id: "df",
  label: "Design Futuring",
  p1: "Design Futuring is the practice of using design as a tool to imagine, critique, and navigate possible futures rather than just solving present problems.",
  p2: "It asks: what kind of futures do we want to make possible, and what design decisions today create the conditions for those futures?"
}, {
  id: "rtd",
  label: "Research through design",
  p1: "Research through design treats the act of designing as a form of inquiry. Each prototype, sketch, and iteration generates knowledge about the problem domain.",
  p2: "This approach blurs the line between designer and researcher, producing both artifacts and insights simultaneously."
}, {
  id: "pd",
  label: "Participatory design",
  p1: "Participatory design places the people most affected by a design at the center of the creative process, not as subjects, but as co-authors.",
  p2: "I facilitate workshops, co-design sessions, and speculative scenarios that give communities genuine agency over the solutions that will impact their lives."
}];
const fadeUp = {
  hidden: {
    opacity: 0,
    y: 24
  },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
      delay
    }
  })
};
export const ResumeWebsite = () => {
  const [activeSkill, setActiveSkill] = React.useState<string | null>(null);
  const [activeMindset, setActiveMindset] = React.useState<string | null>(null);
  const toggleSkill = (id: string) => {
    setActiveSkill(prev => prev === id ? null : id);
  };
  const toggleMindset = (id: string) => {
    setActiveMindset(prev => prev === id ? null : id);
  };
  return <div style={{
    fontFamily: "'Rethink Sans', sans-serif",
    backgroundColor: "#FFFFFF",
    color: "#0A0A0A",
    overflowX: "hidden"
  }}>
      
      {/* ─────────────────────────────────────────────────────────────
          HERO — full bleed, asymmetric two-column
       ───────────────────────────────────────────────────────────── */}
      <section style={{
      display: "flex",
      flexDirection: "row",
      minHeight: "100vh",
      width: "100%"
    }}>
        
        {/* LEFT: portrait photo — 45%, bleeds to absolute left edge */}
        <div style={{
        width: "45%",
        flexShrink: 0,
        backgroundColor: "#D6D0C8",
        position: "relative",
        overflow: "hidden",
        minHeight: "100vh",
        backgroundImage: "url(https://storage.googleapis.com/storage.magicpath.ai/user/281363994231578624/assets/0dd174f5-3571-47f6-a003-245a56cbc8a0.jpeg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        opacity: "1"
      }}>
          
          <div style={{
          position: "absolute",
          inset: 0,
          alignItems: "center",
          justifyContent: "center",
          backgroundImage: "url(https://storage.googleapis.com/storage.magicpath.ai/user/281363994231578624/assets/3461fc73-3398-4fc2-b03c-55ec809d1105.jpeg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          opacity: "1",
          display: "none"
        }}>
            
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#A09890" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{
            display: "none"
          }}>
              
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
        </div>

        {/* RIGHT: name + subheadline — 55% */}
        <div style={{
        width: "55%",
        display: "flex",
        flexDirection: "column",
        paddingTop: "80px",
        paddingLeft: "60px",
        paddingRight: "60px",
        boxSizing: "border-box",
        justifyContent: "center",
        alignItems: "flex-start"
      }}>
          
          <motion.h1 initial="hidden" animate="visible" custom={0.1} variants={fadeUp} style={{
          fontSize: "clamp(72px, 8vw, 120px)",
          lineHeight: 0.95,
          letterSpacing: "-0.02em",
          margin: 0,
          color: "#0A0A0A",
          fontWeight: "700"
        }}>Jindřich<br />Staněk</motion.h1>

          <motion.p initial="hidden" animate="visible" custom={0.35} variants={fadeUp} style={{
          fontSize: "22px",
          lineHeight: 1.6,
          color: "#555555",
          marginTop: "40px",
          maxWidth: "480px",
          fontWeight: "500"
        }}>
            
            I am a designer with an expertise in UX, service and speculative design.
          </motion.p>
          <motion.p initial="hidden" animate="visible" custom={0.35} variants={fadeUp} style={{
          fontSize: "22px",
          fontWeight: 400,
          lineHeight: 1.6,
          marginTop: "40px",
          maxWidth: "480px",
          color: "#f25c05"
        }}><a href="https://www.linkedin.com/in/stanekdesign/" target="_blank" rel="noopener noreferrer" style={{
            color: "inherit",
            textDecoration: "none"
          }}>LinkedIn</a></motion.p>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          CONTENT BODY — full width, rails via padding/margin
       ───────────────────────────────────────────────────────────── */}
      <div style={{
      position: "relative",
      width: "100%"
    }}>

        {/* Vertical dashed rail A line (visual only) */}
        <div aria-hidden="true" style={{
        position: "absolute",
        left: "60px",
        top: 0,
        bottom: 0,
        width: "1px",
        borderLeft: "1px dashed #DDDDDD",
        zIndex: 0
      }} />
        

        {/* ─── SECTION 01 — TOOLBOX ─── */}
        <section style={{
        paddingTop: "160px",
        paddingBottom: "0",
        position: "relative"
      }}>
          {/* Number + Title row */}
          <div style={{
          display: "flex",
          alignItems: "baseline",
          gap: "0"
        }}>
            <motion.span initial="hidden" whileInView="visible" viewport={{
            once: true
          }} custom={0} variants={fadeUp} style={{
            display: "inline-block",
            fontSize: "80px",
            fontWeight: 800,
            color: "#F25C05",
            lineHeight: 1,
            paddingLeft: "60px",
            paddingRight: "24px",
            flexShrink: 0,
            width: "320px",
            boxSizing: "border-box"
          }}>
              
              01
            </motion.span>
            <motion.h2 initial="hidden" whileInView="visible" viewport={{
            once: true
          }} custom={0.1} variants={fadeUp} style={{
            fontSize: "80px",
            fontWeight: 800,
            lineHeight: 1,
            margin: 0,
            color: "#0A0A0A",
            letterSpacing: "-0.02em"
          }}>
              
              Toolbox
            </motion.h2>
          </div>

          {/* Content grid below heading */}
          <div style={{
          display: "flex",
          marginTop: "60px",
          paddingBottom: "0"
        }}>
            {/* Left label col (Rail B) */}
            <div style={{
            width: "320px",
            flexShrink: 0,
            paddingLeft: "60px",
            boxSizing: "border-box"
          }}>
              
              <span style={{
              fontSize: "16px",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              color: "#AAAAAA"
            }}>
                
                Skills
              </span>
            </div>

            {/* Right content */}
            <div style={{
            flex: 1,
            paddingRight: "80px",
            paddingLeft: "120px"
          }}>
              {SKILLS.map(skill => {
              const isOpen = activeSkill === skill.id;
              return <motion.div key={skill.id} initial="hidden" whileInView="visible" viewport={{
                once: true
              }} custom={0} variants={fadeUp}>
                    
                    <button onClick={() => toggleSkill(skill.id)} aria-expanded={isOpen} style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  width: "100%",
                  background: "none",
                  border: "none",
                  padding: "16px 0",
                  cursor: "pointer",
                  fontFamily: "'Rethink Sans', sans-serif",
                  textAlign: "left"
                }}>
                      
                      <span style={{
                    fontSize: "22px",
                    fontWeight: 400,
                    lineHeight: 1.6,
                    color: "#0A0A0A"
                  }}>
                        
                        {skill.label}
                      </span>
                      <span aria-hidden="true" style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "22px",
                    lineHeight: 1,
                    color: "#0A0A0A",
                    flexShrink: 0,
                    marginLeft: "16px",
                    transition: "transform 300ms ease",
                    transform: isOpen ? "rotate(45deg)" : "rotate(0deg)"
                  }}>
                        
                        +
                      </span>
                    </button>

                    {/* Drawer panel */}
                    <div style={{
                  maxHeight: isOpen ? "600px" : "0",
                  overflow: "hidden",
                  transition: "max-height 300ms ease"
                }}>
                      
                      <div style={{
                    backgroundColor: "#F7F7F7",
                    padding: "24px",
                    boxSizing: "border-box"
                  }}>
                        
                        <p style={{
                      fontSize: "16px",
                      fontWeight: 400,
                      lineHeight: 1.7,
                      color: "#444444",
                      margin: 0,
                      marginBottom: "16px",
                      fontFamily: "'Rethink Sans', sans-serif"
                    }}>
                          
                          {skill.p1}
                        </p>
                        <p style={{
                      fontSize: "16px",
                      fontWeight: 400,
                      lineHeight: 1.7,
                      color: "#444444",
                      margin: 0,
                      fontFamily: "'Rethink Sans', sans-serif"
                    }}>
                          
                          {skill.p2}
                        </p>
                      </div>
                    </div>

                    {/* Separator */}
                    <div style={{
                  width: "100%",
                  height: "1px",
                  backgroundColor: "#EEEEEE"
                }} />
                  </motion.div>;
            })}
            </div>
          </div>
        </section>

        {/* ─── SECTION 02 — MINDSET ─── */}
        <section style={{
        paddingTop: "160px",
        position: "relative"
      }}>
          {/* Number + Title */}
          <div style={{
          display: "flex",
          alignItems: "baseline"
        }}>
            <motion.span initial="hidden" whileInView="visible" viewport={{
            once: true
          }} custom={0} variants={fadeUp} style={{
            display: "inline-block",
            fontSize: "80px",
            fontWeight: 800,
            color: "#F25C05",
            lineHeight: 1,
            paddingLeft: "60px",
            paddingRight: "24px",
            flexShrink: 0,
            width: "320px",
            boxSizing: "border-box"
          }}>
              
              02
            </motion.span>
            <motion.h2 initial="hidden" whileInView="visible" viewport={{
            once: true
          }} custom={0.1} variants={fadeUp} style={{
            fontSize: "80px",
            fontWeight: 800,
            lineHeight: 1,
            margin: 0,
            color: "#0A0A0A",
            letterSpacing: "-0.02em"
          }}>
              
              Mindset
            </motion.h2>
          </div>

          {/* Content grid */}
          <div style={{
          display: "flex",
          marginTop: "60px"
        }}>
            <div style={{
            width: "320px",
            flexShrink: 0,
            paddingLeft: "60px",
            boxSizing: "border-box"
          }}>
              
              <span style={{
              fontSize: "16px",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              color: "#AAAAAA"
            }}>
                
                Approach
              </span>
            </div>

            <div style={{
            flex: 1,
            paddingRight: "80px",
            paddingLeft: "120px"
          }}>
              {MINDSET.map(item => {
              const isOpen = activeMindset === item.id;
              return <motion.div key={item.id} initial="hidden" whileInView="visible" viewport={{
                once: true
              }} custom={0} variants={fadeUp}>
                    
                    <button onClick={() => toggleMindset(item.id)} aria-expanded={isOpen} style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  width: "100%",
                  background: "none",
                  border: "none",
                  padding: "16px 0",
                  cursor: "pointer",
                  fontFamily: "'Rethink Sans', sans-serif",
                  textAlign: "left"
                }}>
                      
                      <span style={{
                    fontSize: "22px",
                    fontWeight: 400,
                    lineHeight: 1.6,
                    color: "#0A0A0A"
                  }}>
                        
                        {item.label}
                      </span>
                      <span aria-hidden="true" style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "22px",
                    lineHeight: 1,
                    color: "#0A0A0A",
                    flexShrink: 0,
                    marginLeft: "16px",
                    transition: "transform 300ms ease",
                    transform: isOpen ? "rotate(45deg)" : "rotate(0deg)"
                  }}>
                        
                        +
                      </span>
                    </button>

                    {/* Drawer panel */}
                    <div style={{
                  maxHeight: isOpen ? "600px" : "0",
                  overflow: "hidden",
                  transition: "max-height 300ms ease"
                }}>
                      
                      <div style={{
                    backgroundColor: "#F7F7F7",
                    padding: "24px",
                    boxSizing: "border-box"
                  }}>
                        
                        <p style={{
                      fontSize: "16px",
                      fontWeight: 400,
                      lineHeight: 1.7,
                      color: "#444444",
                      margin: 0,
                      marginBottom: "16px",
                      fontFamily: "'Rethink Sans', sans-serif"
                    }}>
                          
                          {item.p1}
                        </p>
                        <p style={{
                      fontSize: "16px",
                      fontWeight: 400,
                      lineHeight: 1.7,
                      color: "#444444",
                      margin: 0,
                      fontFamily: "'Rethink Sans', sans-serif"
                    }}>
                          
                          {item.p2}
                        </p>
                      </div>
                    </div>

                    {/* Separator */}
                    <div style={{
                  width: "100%",
                  height: "1px",
                  backgroundColor: "#EEEEEE"
                }} />
                  </motion.div>;
            })}
            </div>
          </div>
        </section>

        {/* ─── SECTION 03 — ABOUT ME ─── */}
        <section style={{
        paddingTop: "160px",
        position: "relative"
      }}>
          {/* Number + Title */}
          <div style={{
          display: "flex",
          alignItems: "baseline"
        }}>
            <motion.span initial="hidden" whileInView="visible" viewport={{
            once: true
          }} custom={0} variants={fadeUp} style={{
            display: "inline-block",
            fontSize: "80px",
            fontWeight: 800,
            color: "#F25C05",
            lineHeight: 1,
            paddingLeft: "60px",
            paddingRight: "24px",
            flexShrink: 0,
            width: "320px",
            boxSizing: "border-box"
          }}>
              
              03
            </motion.span>
            <motion.h2 initial="hidden" whileInView="visible" viewport={{
            once: true
          }} custom={0.1} variants={fadeUp} style={{
            fontSize: "80px",
            fontWeight: 800,
            lineHeight: 1,
            margin: 0,
            color: "#0A0A0A",
            letterSpacing: "-0.02em"
          }}>
              
              About me
            </motion.h2>
          </div>

          {/* Content grid */}
          <div style={{
          display: "flex",
          marginTop: "60px"
        }}>
            <div style={{
            width: "320px",
            flexShrink: 0,
            paddingLeft: "60px",
            boxSizing: "border-box",
            paddingTop: "4px"
          }}>
              
              <span style={{
              fontSize: "16px",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              color: "#AAAAAA"
            }}>
                
                What is my story
              </span>
            </div>
            <div style={{
            flex: 1,
            paddingRight: "80px",
            paddingLeft: "120px"
          }}>
              <motion.p initial="hidden" whileInView="visible" viewport={{
              once: true
            }} custom={0} variants={fadeUp} style={{
              fontSize: "22px",
              fontWeight: 400,
              lineHeight: 1.6,
              color: "#333333",
              margin: 0,
              maxWidth: "640px"
            }}>
                
                I am a designer rooted in UX, service design, and speculative futures. My work lives at the intersection of research and imagination — uncovering what people need today while designing for what the world could become tomorrow.
              </motion.p>

              {/* Wide image placeholder spanning Rail B to right edge */}
              <motion.div initial="hidden" whileInView="visible" viewport={{
              once: true
            }} custom={0.2} variants={fadeUp} style={{
              marginTop: "60px",
              width: "100%",
              height: "500px",
              backgroundColor: "#E8E4DF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }} aria-label="Image placeholder">
                
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#B0A89E" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  
                  <rect width="18" height="18" x="3" y="3" rx="0" ry="0" />
                  <circle cx="9" cy="9" r="2" />
                  <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                </svg>
              </motion.div>
            </div>
          </div>
        </section>

      </div>

      {/* ─────────────────────────────────────────────────────────────
          FOOTER — full bleed, black strip
       ───────────────────────────────────────────────────────────── */}
      <footer style={{
      marginTop: "160px",
      backgroundColor: "#0A0A0A",
      paddingTop: "48px",
      paddingBottom: "48px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      paddingLeft: "320px",
      paddingRight: "80px",
      boxSizing: "border-box",
      width: "100%"
    }}>
        
        <span style={{
        fontSize: "14px",
        fontWeight: 400,
        color: "#FFFFFF",
        fontFamily: "'Rethink Sans', sans-serif"
      }}>
          
          Jindrich Stanek — 2026
        </span>
        <span style={{
        fontSize: "14px",
        fontWeight: 400,
        color: "#888888",
        fontFamily: "'Rethink Sans', sans-serif",
        letterSpacing: "0.05em"
      }}>
          
          UX · Service · Speculative Design
        </span>
      </footer>
    </div>;
};