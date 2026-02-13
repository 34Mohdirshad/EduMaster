import React, { useState, useEffect } from 'react';
import { BookOpen, Menu, X, ChevronRight, Code, FlaskConical, Calculator, Atom, Dna, Zap, CheckCircle2, PlayCircle, FileText, Lightbulb, Brain, Trophy } from 'lucide-react';

const NEETIITLearningPlatform = () => {
  const [selectedExam, setSelectedExam] = useState('neet');
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [completedTopics, setCompletedTopics] = useState(new Set());

  const curriculum = {
    neet: {
      name: 'NEET (Medical)',
      subjects: {
        physics: {
          name: 'Physics',
          icon: Atom,
          color: 'blue',
          sections: [
            {
              name: 'Class 11 Physics',
              topics: [
                { id: 'physical-world-measurement', 
                 
                 
                 
                 
                 name: 'Physical World & Measurement' },
                { id: 'units-dimensions', name: 'Units and Dimensions' },
                { id: 'motion-straight-line', name: 'Motion in Straight Line' },
                { id: 'motion-plane', name: 'Motion in a Plane' },
                { id: 'laws-motion', name: 'Laws of Motion' },
                { id: 'work-energy-power', name: 'Work, Energy & Power' },
                { id: 'system-particles-rotational', name: 'System of Particles & Rotational Motion' },
                { id: 'gravitation', name: 'Gravitation' },
                { id: 'mechanical-solids', name: 'Mechanical Properties of Solids' },
                { id: 'mechanical-fluids', name: 'Mechanical Properties of Fluids' },
                { id: 'thermal-properties', name: 'Thermal Properties of Matter' },
                { id: 'thermodynamics', name: 'Thermodynamics' },
                { id: 'kinetic-theory', name: 'Kinetic Theory' },
                { id: 'oscillations', name: 'Oscillations' },
                { id: 'waves', name: 'Waves' }
              ]
            },
            {
              name: 'Class 12 Physics',
              topics: [
                { id: 'electrostatics', name: 'Electrostatics' },
                { id: 'current-electricity', name: 'Current Electricity' },
                { id: 'magnetic-effects', name: 'Magnetic Effects of Current & Magnetism' },
                { id: 'electromagnetic-induction', name: 'Electromagnetic Induction' },
                { id: 'alternating-current', name: 'Alternating Current' },
                { id: 'electromagnetic-waves', name: 'Electromagnetic Waves' },
                { id: 'ray-optics', name: 'Ray Optics & Optical Instruments' },
                { id: 'wave-optics', name: 'Wave Optics' },
                { id: 'dual-nature', name: 'Dual Nature of Radiation & Matter' },
                { id: 'atoms', name: 'Atoms' },
                { id: 'nuclei', name: 'Nuclei' },
                { id: 'semiconductor', name: 'Semiconductor Electronics' }
              ]
            }
          ]
        },
        chemistry: {
          name: 'Chemistry',
          icon: FlaskConical,
          color: 'green',
          sections: [
            {
              name: 'Physical Chemistry',
              topics: [
                { id: 'basic-concepts', name: 'Some Basic Concepts of Chemistry' },
                { id: 'atomic-structure', name: 'Atomic Structure' },
                { id: 'states-matter', name: 'States of Matter' },
                { id: 'thermodynamics-chem', name: 'Thermodynamics' },
                { id: 'equilibrium', name: 'Equilibrium' },
                { id: 'redox-reactions', name: 'Redox Reactions' },
                { id: 'solid-state', name: 'Solid State' },
                { id: 'solutions', name: 'Solutions' },
                { id: 'electrochemistry', name: 'Electrochemistry' },
                { id: 'chemical-kinetics', name: 'Chemical Kinetics' },
                { id: 'surface-chemistry', name: 'Surface Chemistry' }
              ]
            },
            {
              name: 'Inorganic Chemistry',
              topics: [
                { id: 'classification-elements', name: 'Classification of Elements & Periodicity' },
                { id: 'chemical-bonding', name: 'Chemical Bonding & Molecular Structure' },
                { id: 'hydrogen', name: 'Hydrogen' },
                { id: 's-block', name: 's-Block Elements' },
                { id: 'p-block', name: 'p-Block Elements' },
                { id: 'd-f-block', name: 'd & f Block Elements' },
                { id: 'coordination-compounds', name: 'Coordination Compounds' },
                { id: 'metallurgy', name: 'Metallurgy' }
              ]
            },
            {
              name: 'Organic Chemistry',
              topics: [
                { id: 'basic-organic', name: 'Basic Principles of Organic Chemistry' },
                { id: 'hydrocarbons', name: 'Hydrocarbons' },
                { id: 'haloalkanes', name: 'Haloalkanes & Haloarenes' },
                { id: 'alcohols-phenols', name: 'Alcohols, Phenols & Ethers' },
                { id: 'aldehydes-ketones', name: 'Aldehydes, Ketones & Carboxylic Acids' },
                { id: 'amines', name: 'Amines' },
                { id: 'biomolecules', name: 'Biomolecules' },
                { id: 'polymers', name: 'Polymers' },
                { id: 'chemistry-everyday', name: 'Chemistry in Everyday Life' }
              ]
            }
          ]
        },
        biology: {
          name: 'Biology',
          icon: Dna,
          color: 'emerald',
          sections: [
            {
              name: 'Class 11 Biology',
              topics: [
                { id: 'living-world', name: 'The Living World' },
                { id: 'biological-classification', name: 'Biological Classification' },
                { id: 'plant-kingdom', name: 'Plant Kingdom' },
                { id: 'animal-kingdom', name: 'Animal Kingdom' },
                { id: 'morphology-plants', name: 'Morphology of Flowering Plants' },
                { id: 'anatomy-plants', name: 'Anatomy of Flowering Plants' },
                { id: 'structural-organisation', name: 'Structural Organisation in Animals' },
                { id: 'cell-structure', name: 'Cell – Structure & Function' },
                { id: 'biomolecules-bio', name: 'Biomolecules' },
                { id: 'cell-cycle', name: 'Cell Cycle & Cell Division' },
                { id: 'photosynthesis', name: 'Photosynthesis' },
                { id: 'respiration-plants', name: 'Respiration in Plants' },
                { id: 'plant-growth', name: 'Plant Growth & Development' },
                { id: 'digestion', name: 'Digestion & Absorption' },
                { id: 'breathing', name: 'Breathing & Exchange of Gases' },
                { id: 'circulation', name: 'Body Fluids & Circulation' },
                { id: 'excretion', name: 'Excretory Products & Elimination' },
                { id: 'neural-control', name: 'Neural Control & Coordination' },
                { id: 'endocrine-system', name: 'Chemical Coordination & Integration' }
              ]
            },
            {
              name: 'Class 12 Biology',
              topics: [
                { id: 'reproduction-organisms', name: 'Reproduction in Organisms' },
                { id: 'sexual-reproduction-plants', name: 'Sexual Reproduction in Flowering Plants' },
                { id: 'human-reproduction', name: 'Human Reproduction' },
                { id: 'reproductive-health', name: 'Reproductive Health' },
                { id: 'inheritance-variation', name: 'Principles of Inheritance & Variation' },
                { id: 'molecular-basis', name: 'Molecular Basis of Inheritance' },
                { id: 'evolution', name: 'Evolution' },
                { id: 'human-health', name: 'Human Health & Disease' },
                { id: 'food-production', name: 'Strategies for Enhancement in Food Production' },
                { id: 'microbes-welfare', name: 'Microbes in Human Welfare' },
                { id: 'biotech-principles', name: 'Biotechnology – Principles & Processes' },
                { id: 'biotech-applications', name: 'Biotechnology & Its Applications' },
                { id: 'organisms-populations', name: 'Organisms & Populations' },
                { id: 'ecosystem', name: 'Ecosystem' },
                { id: 'biodiversity', name: 'Biodiversity & Conservation' },
                { id: 'environmental-issues', name: 'Environmental Issues' }
              ]
            }
          ]
        }
      }
    },
    iit: {
      name: 'IIT-JEE (Engineering)',
      subjects: {
        physics: {
          name: 'Physics',
          icon: Zap,
          color: 'indigo',
          sections: [
            {
              name: 'Class 11 Physics',
              topics: [
                { id: 'physical-world-measurement-iit', name: 'Physical World & Measurement' },
                { id: 'units-dimensions-iit', name: 'Units and Dimensions' },
                { id: 'motion-straight-line-iit', name: 'Motion in Straight Line' },
                { id: 'motion-plane-iit', name: 'Motion in a Plane' },
                { id: 'laws-motion-iit', name: 'Laws of Motion' },
                { id: 'work-energy-power-iit', name: 'Work, Energy & Power' },
                { id: 'system-particles-rotational-iit', name: 'System of Particles & Rotational Motion' },
                { id: 'gravitation-iit', name: 'Gravitation' },
                { id: 'mechanical-solids-iit', name: 'Mechanical Properties of Solids' },
                { id: 'mechanical-fluids-iit', name: 'Mechanical Properties of Fluids' },
                { id: 'thermal-properties-iit', name: 'Thermal Properties of Matter' },
                { id: 'thermodynamics-iit', name: 'Thermodynamics' },
                { id: 'kinetic-theory-iit', name: 'Kinetic Theory' },
                { id: 'oscillations-iit', name: 'Oscillations' },
                { id: 'waves-iit', name: 'Waves' }
              ]
            },
            {
              name: 'Class 12 Physics',
              topics: [
                { id: 'electrostatics-iit', name: 'Electrostatics' },
                { id: 'current-electricity-iit', name: 'Current Electricity' },
                { id: 'magnetic-effects-iit', name: 'Magnetic Effects of Current & Magnetism' },
                { id: 'electromagnetic-induction-iit', name: 'Electromagnetic Induction' },
                { id: 'alternating-current-iit', name: 'Alternating Current' },
                { id: 'electromagnetic-waves-iit', name: 'Electromagnetic Waves' },
                { id: 'ray-optics-iit', name: 'Ray Optics & Optical Instruments' },
                { id: 'wave-optics-iit', name: 'Wave Optics' },
                { id: 'dual-nature-iit', name: 'Dual Nature of Radiation & Matter' },
                { id: 'atoms-iit', name: 'Atoms' },
                { id: 'nuclei-iit', name: 'Nuclei' },
                { id: 'semiconductor-iit', name: 'Semiconductor Electronics' }
              ]
            }
          ]
        },
        chemistry: {
          name: 'Chemistry',
          icon: FlaskConical,
          color: 'violet',
          sections: [
            {
              name: 'Physical Chemistry',
              topics: [
                { id: 'basic-concepts-iit', name: 'Some Basic Concepts of Chemistry' },
                { id: 'atomic-structure-iit', name: 'Atomic Structure' },
                { id: 'states-matter-iit', name: 'States of Matter' },
                { id: 'thermodynamics-chem-iit', name: 'Thermodynamics' },
                { id: 'equilibrium-iit', name: 'Equilibrium' },
                { id: 'redox-reactions-iit', name: 'Redox Reactions' },
                { id: 'solid-state-iit', name: 'Solid State' },
                { id: 'solutions-iit', name: 'Solutions' },
                { id: 'electrochemistry-iit', name: 'Electrochemistry' },
                { id: 'chemical-kinetics-iit', name: 'Chemical Kinetics' },
                { id: 'surface-chemistry-iit', name: 'Surface Chemistry' }
              ]
            },
            {
              name: 'Inorganic Chemistry',
              topics: [
                { id: 'classification-elements-iit', name: 'Classification of Elements & Periodicity' },
                { id: 'chemical-bonding-iit', name: 'Chemical Bonding & Molecular Structure' },
                { id: 'hydrogen-iit', name: 'Hydrogen' },
                { id: 's-block-iit', name: 's-Block Elements' },
                { id: 'p-block-iit', name: 'p-Block Elements' },
                { id: 'd-f-block-iit', name: 'd & f Block Elements' },
                { id: 'coordination-compounds-iit', name: 'Coordination Compounds' },
                { id: 'metallurgy-iit', name: 'Metallurgy' }
              ]
            },
            {
              name: 'Organic Chemistry',
              topics: [
                { id: 'basic-organic-iit', name: 'Basic Principles of Organic Chemistry' },
                { id: 'hydrocarbons-iit', name: 'Hydrocarbons' },
                { id: 'haloalkanes-iit', name: 'Haloalkanes & Haloarenes' },
                { id: 'alcohols-phenols-iit', name: 'Alcohols, Phenols & Ethers' },
                { id: 'aldehydes-ketones-iit', name: 'Aldehydes, Ketones & Carboxylic Acids' },
                { id: 'amines-iit', name: 'Amines' },
                { id: 'biomolecules-iit', name: 'Biomolecules' },
                { id: 'polymers-iit', name: 'Polymers' },
                { id: 'chemistry-everyday-iit', name: 'Chemistry in Everyday Life' }
              ]
            }
          ]
        },
        mathematics: {
          name: 'Mathematics',
          icon: Calculator,
          color: 'orange',
          sections: [
            {
              name: 'Algebra',
              topics: [
                { id: 'sets-relations', name: 'Sets, Relations & Functions' },
                { id: 'complex-numbers', name: 'Complex Numbers' },
                { id: 'matrices-determinants', name: 'Matrices & Determinants' },
                { id: 'permutations-combinations', name: 'Permutations & Combinations' },
                { id: 'binomial-theorem', name: 'Binomial Theorem' },
                { id: 'sequences-series', name: 'Sequences & Series' },
                { id: 'probability', name: 'Probability' },
                { id: 'statistics', name: 'Statistics' }
              ]
            },
            {
              name: 'Trigonometry',
              topics: [
                { id: 'trig-ratios', name: 'Trigonometric Ratios' },
                { id: 'trig-identities', name: 'Trigonometric Identities' },
                { id: 'inverse-trig', name: 'Inverse Trigonometric Functions' }
              ]
            },
            {
              name: 'Coordinate Geometry',
              topics: [
                { id: 'straight-line', name: 'Straight Line' },
                { id: 'circle', name: 'Circle' },
                { id: 'parabola', name: 'Parabola' },
                { id: 'ellipse', name: 'Ellipse' },
                { id: 'hyperbola', name: 'Hyperbola' }
              ]
            },
            {
              name: 'Calculus',
              topics: [
                { id: 'limits', name: 'Limits' },
                { id: 'continuity-differentiability', name: 'Continuity & Differentiability' },
                { id: 'derivatives-applications', name: 'Applications of Derivatives' },
                { id: 'indefinite-integration', name: 'Indefinite Integration' },
                { id: 'definite-integration', name: 'Definite Integration' },
                { id: 'differential-equations', name: 'Differential Equations' }
              ]
            },
            {
              name: 'Vectors & 3D Geometry',
              topics: [
                { id: 'vector-algebra', name: 'Vector Algebra' },
                { id: '3d-geometry', name: 'Three Dimensional Geometry' }
              ]
            }
          ]
        }
      }
    }
  };

  const generateContent = async (exam, subject, topic) => {
    setLoading(true);
    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [{
            role: 'user',
            content: `Create comprehensive educational content for ${exam.toUpperCase()} ${subject} - "${topic.name}". 

This is for ${exam === 'neet' ? 'NEET medical entrance exam' : 'IIT-JEE engineering entrance exam'} preparation.

Structure the response as JSON with this exact format:
{
  "introduction": "2-3 engaging sentences introducing the topic and its importance in the exam",
  "keyPoints": ["core concept 1", "core concept 2", "core concept 3", "core concept 4", "core concept 5"],
  "explanation": "Detailed explanation in 4-5 paragraphs covering fundamental concepts, important formulas (with proper notation), key relationships, and applications. Make it clear, exam-focused, and student-friendly.",
  "examples": [
    {"title": "Example 1 - Basic Problem", "content": "Clear problem statement with step-by-step solution"},
    {"title": "Example 2 - Application Problem", "content": "Practical application with detailed solution"}
  ],
  "tips": ["Exam tip 1 with specific strategy", "Exam tip 2", "Exam tip 3", "Memory trick or formula"],
  "commonMistakes": ["Common mistake 1 with why students make it", "Common mistake 2"],
  "practiceQuestions": [
    {"question": "Conceptual question to test understanding", "difficulty": "Easy"},
    {"question": "Numerical/analytical problem", "difficulty": "Medium"},
    {"question": "Advanced application problem", "difficulty": "Hard"}
  ]
}

Make it highly educational, exam-oriented, and include relevant formulas, diagrams descriptions, and real-world applications.`
          }]
        })
      });

      const data = await response.json();
      const textContent = data.content.find(item => item.type === 'text')?.text || '';
      
      // Extract JSON from response
      const jsonMatch = textContent.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsedContent = JSON.parse(jsonMatch[0]);
        setContent(parsedContent);
      } else {
        // Fallback content
        setContent({
          introduction: `Welcome to ${topic.name} in ${subject}. This is a crucial topic for ${exam.toUpperCase()} preparation.`,
          keyPoints: ['Fundamental Concept 1', 'Fundamental Concept 2', 'Key Formula/Law', 'Important Application', 'Exam Strategy'],
          explanation: `${topic.name} is an important topic in ${subject} for ${exam.toUpperCase()}. Understanding the core principles is essential for solving problems efficiently. This topic builds foundation for advanced concepts and frequently appears in exam questions. Focus on understanding the underlying physics/chemistry/biology rather than memorization.`,
          examples: [
            { title: 'Example 1', content: 'Detailed example with solution steps will be shown here.' },
            { title: 'Example 2', content: 'Another practical example with complete solution.' }
          ],
          tips: ['Focus on conceptual understanding', 'Practice numerical problems daily', 'Review NCERT thoroughly', 'Solve previous year questions'],
          commonMistakes: ['Not reading question carefully', 'Conceptual confusion with similar topics', 'Calculation or sign errors'],
          practiceQuestions: [
            { question: 'Basic conceptual question on core principle', difficulty: 'Easy' },
            { question: 'Numerical problem requiring formula application', difficulty: 'Medium' },
            { question: 'Multi-concept integration problem', difficulty: 'Hard' }
          ]
        });
      }
    } catch (error) {
      console.error('Error generating content:', error);
      setContent({
        introduction: `Learn about ${topic.name} in ${subject} for ${exam.toUpperCase()} preparation.`,
        keyPoints: ['Core Concept', 'Important Formula', 'Key Application', 'Exam Strategy', 'Practice Approach'],
        explanation: `This topic covers essential concepts required for ${exam.toUpperCase()}. Focus on understanding the fundamentals and practice regularly.`,
        examples: [{ title: 'Example', content: 'Example content will appear here.' }],
        tips: ['Study systematically', 'Practice problems', 'Take notes', 'Review regularly'],
        commonMistakes: ['Common error patterns to avoid'],
        practiceQuestions: [{ question: 'Sample question', difficulty: 'Medium' }]
      });
    }
    setLoading(false);
  };

  useEffect(() => {
    if (selectedTopic && selectedSubject) {
      generateContent(selectedExam, selectedSubject, selectedTopic);
    }
  }, [selectedTopic, selectedSubject, selectedExam]);

  const markAsComplete = (topicId) => {
    const newCompleted = new Set(completedTopics);
    if (newCompleted.has(topicId)) {
      newCompleted.delete(topicId);
    } else {
      newCompleted.add(topicId);
    }
    setCompletedTopics(newCompleted);
  };

  const DifficultyBadge = ({ level }) => {
    const colors = {
      Easy: 'bg-green-100 text-green-700',
      Medium: 'bg-yellow-100 text-yellow-700',
      Hard: 'bg-red-100 text-red-700'
    };
    return (
      <span className={`px-2 py-1 rounded text-xs font-semibold ${colors[level]}`}>
        {level}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
            >
              {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <Brain className="text-indigo-600" size={32} />
            <div>
              <h1 className="text-2xl font-bold text-gray-800">NEET IIT</h1>
              <p className="text-xs text-gray-500">NEET & IIT-JEE Learning Platform</p>
            </div>
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={() => setSelectedExam('neet')}
              className={`px-4 py-2 rounded-lg font-semibold transition ${
                selectedExam === 'neet'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              NEET
            </button>
            <button
              onClick={() => setSelectedExam('iit')}
              className={`px-4 py-2 rounded-lg font-semibold transition ${
                selectedExam === 'iit'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              IIT-JEE
            </button>
          </div>
        </div>
      </header>

      <div className="flex max-w-7xl mx-auto">
        {/* Sidebar */}
        <aside className={`${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 fixed lg:sticky top-16 left-0 h-[calc(100vh-4rem)] w-72 bg-white shadow-lg transition-transform duration-300 z-30 overflow-y-auto`}>
          <div className="p-4">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <BookOpen size={20} />
              Subjects
            </h2>
            
            {Object.entries(curriculum[selectedExam].subjects).map(([subjectId, subject]) => {
              const Icon = subject.icon;
              return (
                <div key={subjectId} className="mb-4">
                  <button
                    onClick={() => {
                      setSelectedSubject(selectedSubject === subjectId ? null : subjectId);
                      setSelectedTopic(null);
                    }}
                    className={`w-full flex items-center gap-3 p-3 rounded-lg transition ${
                      selectedSubject === subjectId
                        ? `bg-${subject.color}-50 text-${subject.color}-700`
                        : 'hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    <Icon size={20} />
                    <span className="font-semibold flex-1 text-left">{subject.name}</span>
                    <ChevronRight 
                      size={16} 
                      className={`transition-transform ${selectedSubject === subjectId ? 'rotate-90' : ''}`}
                    />
                  </button>
                  
                  {selectedSubject === subjectId && (
                    <div className="ml-2 mt-2 space-y-3">
                      {subject.sections.map((section, sectionIdx) => (
                        <div key={sectionIdx}>
                          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-2">
                            {section.name}
                          </h3>
                          <div className="space-y-1">
                            {section.topics.map(topic => (
                              <button
                                key={topic.id}
                                onClick={() => setSelectedTopic(topic)}
                                className={`w-full text-left p-2 rounded-lg text-sm transition flex items-center gap-2 ${
                                  selectedTopic?.id === topic.id
                                    ? 'bg-indigo-100 text-indigo-700 font-semibold'
                                    : 'hover:bg-gray-100 text-gray-600'
                                }`}
                              >
                                {completedTopics.has(topic.id) && (
                                  <CheckCircle2 size={14} className="text-green-600" />
                                )}
                                <span className="flex-1">{topic.name}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-8">
          {!selectedTopic ? (
            <div className="text-center py-20">
              <Trophy className="mx-auto text-gray-400 mb-4" size={64} />
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Welcome to {curriculum[selectedExam].name} Preparation
              </h2>
              <p className="text-gray-600 mb-8">
                Select a subject and topic from the sidebar to start learning
              </p>
              
              <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-12">
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <FileText className="mx-auto text-blue-600 mb-3" size={40} />
                  <h3 className="font-bold text-gray-800 mb-2">Structured Content</h3>
                  <p className="text-sm text-gray-600">Learn step-by-step with organized lessons</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <Lightbulb className="mx-auto text-yellow-600 mb-3" size={40} />
                  <h3 className="font-bold text-gray-800 mb-2">Smart Examples</h3>
                  <p className="text-sm text-gray-600">Understand concepts with practical examples</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <CheckCircle2 className="mx-auto text-green-600 mb-3" size={40} />
                  <h3 className="font-bold text-gray-800 mb-2">Practice Questions</h3>
                  <p className="text-sm text-gray-600">Test your knowledge with curated problems</p>
                </div>
              </div>
            </div>
          ) : loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="text-center">
                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600 mx-auto mb-4"></div>
                <p className="text-gray-600">Loading content...</p>
              </div>
            </div>
          ) : content ? (
            <div className="max-w-4xl">
              {/* Topic Header */}
              <div className="bg-white rounded-xl shadow-md p-6 mb-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-800 mb-2">
                      {selectedTopic.name}
                    </h1>
                    <p className="text-gray-600">{content.introduction}</p>
                  </div>
                  <button
                    onClick={() => markAsComplete(selectedTopic.id)}
                    className={`px-4 py-2 rounded-lg font-semibold transition flex items-center gap-2 ${
                      completedTopics.has(selectedTopic.id)
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <CheckCircle2 size={18} />
                    {completedTopics.has(selectedTopic.id) ? 'Completed' : 'Mark Complete'}
                  </button>
                </div>
                
                {/* Key Points */}
                <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-r-lg">
                  <h3 className="font-bold text-blue-900 mb-2 flex items-center gap-2">
                    <PlayCircle size={18} />
                    Key Points
                  </h3>
                  <ul className="space-y-1">
                    {content.keyPoints.map((point, idx) => (
                      <li key={idx} className="text-blue-800 flex items-start gap-2">
                        <span className="text-blue-600 mt-1">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Detailed Explanation */}
              <div className="bg-white rounded-xl shadow-md p-6 mb-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <BookOpen size={24} />
                  Detailed Explanation
                </h2>
                <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {content.explanation}
                </div>
              </div>

              {/* Examples */}
              <div className="bg-white rounded-xl shadow-md p-6 mb-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <Code size={24} />
                  Examples
                </h2>
                <div className="space-y-4">
                  {content.examples.map((example, idx) => (
                    <div key={idx} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                      <h3 className="font-bold text-indigo-700 mb-2">{example.title}</h3>
                      <p className="text-gray-700 whitespace-pre-line">{example.content}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tips & Common Mistakes */}
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-white rounded-xl shadow-md p-6">
                  <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <Lightbulb size={22} className="text-yellow-600" />
                    Exam Tips
                  </h2>
                  <ul className="space-y-2">
                    {content.tips.map((tip, idx) => (
                      <li key={idx} className="text-gray-700 flex items-start gap-2">
                        <span className="text-yellow-600 mt-1">💡</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white rounded-xl shadow-md p-6">
                  <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <X size={22} className="text-red-600" />
                    Common Mistakes
                  </h2>
                  <ul className="space-y-2">
                    {content.commonMistakes.map((mistake, idx) => (
                      <li key={idx} className="text-gray-700 flex items-start gap-2">
                        <span className="text-red-600 mt-1">⚠️</span>
                        <span>{mistake}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Practice Questions */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <CheckCircle2 size={24} />
                  Practice Questions
                </h2>
                <div className="space-y-3">
                  {content.practiceQuestions.map((q, idx) => (
                    <div key={idx} className="bg-gray-50 rounded-lg p-4 border border-gray-200 flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <span className="font-semibold text-gray-700">Q{idx + 1}.</span>{' '}
                        <span className="text-gray-700">{q.question}</span>
                      </div>
                      <DifficultyBadge level={q.difficulty} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : null}
        </main>
      </div>
    </div>
  );
};

export default NEETIITLearningPlatform;
