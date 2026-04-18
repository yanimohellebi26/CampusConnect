import React from 'react';
import { Briefcase, GraduationCap, Award, Mail, Phone, MapPin, Linkedin, Github, Download } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function PortfolioProfessional() {
  const experience = [
    {
      title: 'Stage Développeur Full-Stack',
      company: 'Google',
      period: 'Juin 2024 - Septembre 2024',
      location: 'Paris, France',
      description: 'Développement d\'outils internes pour l\'équipe Cloud Platform. Technologies: React, Node.js, GCP.',
      achievements: [
        'Développement d\'une interface de monitoring temps réel',
        'Optimisation des performances backend (+40%)',
        'Migration vers TypeScript de 3 microservices'
      ]
    },
    {
      title: 'Stage Développeur Frontend',
      company: 'Startup.io',
      period: 'Juin 2023 - Août 2023',
      location: 'Lyon, France',
      description: 'Création de l\'interface utilisateur d\'une application SaaS B2B.',
      achievements: [
        'Développement de composants React réutilisables',
        'Mise en place de tests automatisés (Jest, RTL)',
        'Amélioration de l\'accessibilité (WCAG 2.1 AA)'
      ]
    }
  ];

  const education = [
    {
      degree: 'Master 2 Intelligence Artificielle',
      school: 'Université Paris-Saclay',
      period: '2023 - 2025',
      description: 'Spécialisation en Machine Learning et Deep Learning'
    },
    {
      degree: 'Licence Informatique',
      school: 'Université Paris-Saclay',
      period: '2020 - 2023',
      description: 'Mention Très Bien'
    }
  ];

  const skills = {
    'Langages': ['JavaScript/TypeScript', 'Python', 'Java', 'SQL'],
    'Frontend': ['React', 'Next.js', 'TailwindCSS', 'Redux'],
    'Backend': ['Node.js', 'Express', 'Django', 'FastAPI'],
    'Database': ['PostgreSQL', 'MongoDB', 'Redis'],
    'DevOps': ['Docker', 'Kubernetes', 'CI/CD', 'AWS'],
    'AI/ML': ['TensorFlow', 'PyTorch', 'Scikit-learn', 'NLP']
  };

  const certifications = [
    'AWS Certified Solutions Architect',
    'Google Cloud Professional',
    'TensorFlow Developer Certificate'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-6 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Sophie Martin</h1>
            <p className="text-gray-600">Développeuse Full-Stack & Data Scientist</p>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
            <Download className="w-4 h-4" />
            Télécharger CV
          </Button>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Profile Section */}
        <Card className="p-8 mb-8">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="w-32 h-32 rounded-full bg-blue-600 overflow-hidden flex-shrink-0">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1655977237812-ee6beb137203?w=200&h=200&fit=crop"
                alt="Sophie Martin"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">À propos</h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Étudiante en Master 2 Intelligence Artificielle avec une solide expérience en développement full-stack. 
                Passionnée par la création de solutions technologiques innovantes qui ont un impact réel. 
                Spécialisée dans le développement web moderne et les applications d'intelligence artificielle.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center gap-2 text-gray-600">
                  <Mail className="w-4 h-4" />
                  <span>sophie.martin@edu.fr</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span>+33 6 12 34 56 78</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span>Paris, France</span>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Linkedin className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Github className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Experience Section */}
        <Card className="p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Expérience professionnelle</h2>
          </div>
          <div className="space-y-8">
            {experience.map((exp, index) => (
              <div key={index} className="border-l-2 border-blue-600 pl-6 pb-8 last:pb-0">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{exp.title}</h3>
                    <p className="text-blue-600 font-medium">{exp.company}</p>
                  </div>
                  <Badge variant="secondary">{exp.period}</Badge>
                </div>
                <div className="flex items-center gap-1 text-sm text-gray-600 mb-3">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{exp.location}</span>
                </div>
                <p className="text-gray-700 mb-3">{exp.description}</p>
                <ul className="space-y-1">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                      <span className="text-blue-600 mt-1">•</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Card>

        {/* Education Section */}
        <Card className="p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Formation</h2>
          </div>
          <div className="space-y-6">
            {education.map((edu, index) => (
              <div key={index} className="border-l-2 border-blue-600 pl-6">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{edu.degree}</h3>
                    <p className="text-blue-600 font-medium">{edu.school}</p>
                  </div>
                  <Badge variant="secondary">{edu.period}</Badge>
                </div>
                <p className="text-gray-600">{edu.description}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Skills Section */}
        <Card className="p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Compétences techniques</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category}>
                <h3 className="font-semibold text-gray-900 mb-3">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill, index) => (
                    <Badge key={index} variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Certifications */}
        <Card className="p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center">
              <Award className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Certifications</h2>
          </div>
          <div className="space-y-2">
            {certifications.map((cert, index) => (
              <div key={index} className="flex items-center gap-2 text-gray-700">
                <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                <span>{cert}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-6">
        <div className="max-w-5xl mx-auto px-6 text-center text-sm text-gray-600">
          © 2024 Sophie Martin - Tous droits réservés
        </div>
      </footer>
    </div>
  );
}
