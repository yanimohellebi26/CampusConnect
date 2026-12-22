import { useState } from 'react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Separator } from '../components/ui/separator';
import { Badge } from '../components/ui/badge';
import { Eye, Code, Download, Plus, X, Save } from 'lucide-react';
import { PortfolioData } from '../types/portfolio';

// Import portfolio templates
import { PortfolioMinimal } from './PortfolioMinimal';
import { PortfolioDark } from './PortfolioDark';
import { PortfolioColorful } from './PortfolioColorful';
import { PortfolioProfessional } from './PortfolioProfessional';
import { PortfolioGlass } from './PortfolioGlass';

const defaultData: PortfolioData = {
  personalInfo: {
    name: 'Alex Martin',
    title: 'Développeur Full-Stack & Designer',
    bio: 'Passionné par la création d\'expériences web modernes et performantes. Spécialisé en React, TypeScript et design systems.',
    email: 'alex.martin@campusconnect.example',
    location: 'Paris, France',
    github: '',
    linkedin: '',
    website: '',
  },
  skills: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS', 'PostgreSQL', 'Figma'],
  projects: [
    {
      id: '1',
      title: 'E-commerce Platform',
      description: 'Plateforme de vente en ligne avec panier, paiement et gestion des stocks',
      technologies: ['React', 'Node.js', 'Stripe', 'MongoDB'],
      link: 'https://example.com',
    },
    {
      id: '2',
      title: 'Task Manager App',
      description: 'Application de gestion de tâches collaborative avec synchronisation en temps réel',
      technologies: ['React', 'Firebase', 'Tailwind CSS'],
    },
  ],
  experiences: [
    {
      id: '1',
      role: 'Développeur Frontend',
      company: 'TechCorp',
      period: '2023 - Présent',
      description: 'Développement d\'interfaces utilisateur modernes avec React et TypeScript',
    },
    {
      id: '2',
      role: 'Stagiaire Développeur',
      company: 'StartupXYZ',
      period: '2022 - 2023',
      description: 'Participation au développement d\'une application mobile avec React Native',
    },
  ],
  education: [
    {
      degree: 'Master Informatique',
      school: 'Université de Paris',
      period: '2020 - 2023',
    },
  ],
};

const themes = [
  { id: 'minimal', name: 'Minimal', description: 'Design épuré et élégant', component: PortfolioMinimal },
  { id: 'dark', name: 'Dark', description: 'Mode sombre moderne', component: PortfolioDark },
  { id: 'colorful', name: 'Colorful', description: 'Vibrant et créatif', component: PortfolioColorful },
  { id: 'professional', name: 'Professional', description: 'Professionnel et structuré', component: PortfolioProfessional },
  { id: 'glass', name: 'Glassmorphism', description: 'Effet verre moderne', component: PortfolioGlass },
];

/** Garde le texte tel qu'il est tapé : relire la liste découpée effacerait la virgule en cours de saisie. */
function TechnologiesInput({
  id,
  technologies,
  onChange,
}: {
  id: string;
  technologies: string[];
  onChange: (technologies: string[]) => void;
}) {
  const [text, setText] = useState(technologies.join(', '));
  return (
    <Input
      id={id}
      value={text}
      onChange={(e) => {
        setText(e.target.value);
        const items = e.target.value.split(',').map((t) => t.trim()).filter(Boolean);
        onChange([...new Set(items)]);
      }}
      placeholder="React, Node.js, MongoDB"
    />
  );
}

export function PortfolioGenerator() {
  const [portfolioData, setPortfolioData] = useState<PortfolioData>(defaultData);
  const [selectedTheme, setSelectedTheme] = useState('minimal');
  const [mode, setMode] = useState<'edit' | 'preview'>('edit');
  const [newSkill, setNewSkill] = useState('');

  const updatePersonalInfo = (field: string, value: string) => {
    setPortfolioData((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value },
    }));
  };

  const addSkill = () => {
    if (newSkill.trim() && !portfolioData.skills.includes(newSkill.trim())) {
      setPortfolioData((prev) => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()],
      }));
      setNewSkill('');
    }
  };

  const removeSkill = (skill: string) => {
    setPortfolioData((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s !== skill),
    }));
  };

  const addProject = () => {
    setPortfolioData((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        {
          id: Date.now().toString(),
          title: '',
          description: '',
          technologies: [],
          link: '',
        },
      ],
    }));
  };

  const updateProject = (id: string, field: string, value: string | string[]) => {
    setPortfolioData((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === id ? { ...p, [field]: value } : p
      ),
    }));
  };

  const removeProject = (id: string) => {
    setPortfolioData((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
  };

  const addExperience = () => {
    setPortfolioData((prev) => ({
      ...prev,
      experiences: [
        ...(prev.experiences || []),
        {
          id: Date.now().toString(),
          company: '',
          role: '',
          period: '',
          description: '',
        },
      ],
    }));
  };

  const updateExperience = (id: string, field: string, value: string) => {
    setPortfolioData((prev) => ({
      ...prev,
      experiences: (prev.experiences || []).map((e) =>
        e.id === id ? { ...e, [field]: value } : e
      ),
    }));
  };

  const removeExperience = (id: string) => {
    setPortfolioData((prev) => ({
      ...prev,
      experiences: (prev.experiences || []).filter((e) => e.id !== id),
    }));
  };

  const updateEducation = (index: number, field: string, value: string) => {
    setPortfolioData((prev) => ({
      ...prev,
      education: (prev.education || []).map((edu, i) =>
        i === index ? { ...edu, [field]: value } : edu
      ),
    }));
  };

  const addEducation = () => {
    setPortfolioData((prev) => ({
      ...prev,
      education: [
        ...(prev.education || []),
        {
          degree: '',
          school: '',
          period: '',
        },
      ],
    }));
  };

  const removeEducation = (index: number) => {
    setPortfolioData((prev) => ({
      ...prev,
      education: (prev.education || []).filter((_, i) => i !== index),
    }));
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(portfolioData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'portfolio-data.json';
    link.click();
  };

  const SelectedThemeComponent = themes.find((t) => t.id === selectedTheme)?.component || PortfolioMinimal;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="max-w-[1600px] mx-auto px-8 py-8">
        <div className="mb-8">
          <h1 className="text-slate-900 dark:text-white mb-2">Générateur de Portfolio</h1>
          <p className="text-slate-600 dark:text-slate-400">
            Créez votre portfolio personnalisé en quelques clics
          </p>
        </div>

        {/* Mode Toggle */}
        <div className="flex gap-3 mb-6">
          <Button
            variant={mode === 'edit' ? 'default' : 'outline'}
            onClick={() => setMode('edit')}
            className="gap-2"
          >
            <Code className="w-4 h-4" />
            Éditer
          </Button>
          <Button
            variant={mode === 'preview' ? 'default' : 'outline'}
            onClick={() => setMode('preview')}
            className="gap-2"
          >
            <Eye className="w-4 h-4" />
            Prévisualiser
          </Button>
          <div className="flex-1" />
          <Button variant="outline" onClick={handleExport} className="gap-2">
            <Download className="w-4 h-4" />
            Exporter les données
          </Button>
        </div>

        {mode === 'edit' ? (
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Left Column - Form */}
            <div className="space-y-6">
              {/* Theme Selection */}
              <Card>
                <CardHeader>
                  <CardTitle>Choisir un thème</CardTitle>
                  <CardDescription>Sélectionnez le style de votre portfolio</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-3">
                  {themes.map((theme) => (
                    <button
                      key={theme.id}
                      onClick={() => setSelectedTheme(theme.id)}
                      className={`p-4 rounded-lg border-2 text-left transition-all ${
                        selectedTheme === theme.id
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/20'
                          : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-slate-900 dark:text-white mb-1">{theme.name}</div>
                          <div className="text-slate-500 dark:text-slate-400 text-sm">{theme.description}</div>
                        </div>
                        {selectedTheme === theme.id && (
                          <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center">
                            <div className="w-2 h-2 rounded-full bg-white" />
                          </div>
                        )}
                      </div>
                    </button>
                  ))}
                </CardContent>
              </Card>

              {/* Personal Info */}
              <Card>
                <CardHeader>
                  <CardTitle>Informations personnelles</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="name">Nom complet</Label>
                    <Input
                      id="name"
                      value={portfolioData.personalInfo.name}
                      onChange={(e) => updatePersonalInfo('name', e.target.value)}
                      placeholder="Jean Dupont"
                    />
                  </div>
                  <div>
                    <Label htmlFor="title">Titre / Rôle</Label>
                    <Input
                      id="title"
                      value={portfolioData.personalInfo.title}
                      onChange={(e) => updatePersonalInfo('title', e.target.value)}
                      placeholder="Développeur Full-Stack"
                    />
                  </div>
                  <div>
                    <Label htmlFor="bio">Biographie</Label>
                    <Textarea
                      id="bio"
                      value={portfolioData.personalInfo.bio}
                      onChange={(e) => updatePersonalInfo('bio', e.target.value)}
                      placeholder="Présentez-vous en quelques lignes..."
                      rows={4}
                    />
                  </div>
                  <Separator />
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={portfolioData.personalInfo.email}
                      onChange={(e) => updatePersonalInfo('email', e.target.value)}
                      placeholder="email@example.com"
                    />
                  </div>
                  <div>
                    <Label htmlFor="github">GitHub</Label>
                    <Input
                      id="github"
                      value={portfolioData.personalInfo.github}
                      onChange={(e) => updatePersonalInfo('github', e.target.value)}
                      placeholder="username"
                    />
                  </div>
                  <div>
                    <Label htmlFor="linkedin">LinkedIn</Label>
                    <Input
                      id="linkedin"
                      value={portfolioData.personalInfo.linkedin}
                      onChange={(e) => updatePersonalInfo('linkedin', e.target.value)}
                      placeholder="username"
                    />
                  </div>
                  <div>
                    <Label htmlFor="website">Site web</Label>
                    <Input
                      id="website"
                      value={portfolioData.personalInfo.website}
                      onChange={(e) => updatePersonalInfo('website', e.target.value)}
                      placeholder="monsite.com"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Skills */}
              <Card>
                <CardHeader>
                  <CardTitle>Compétences</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-2">
                    <Input
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                      placeholder="Ajouter une compétence"
                    />
                    <Button onClick={addSkill} size="icon">
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {portfolioData.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="gap-2 pr-2">
                        {skill}
                        <button
                          onClick={() => removeSkill(skill)}
                          className="hover:text-red-500 transition-colors"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Education */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Formation</CardTitle>
                      <CardDescription>Votre parcours académique</CardDescription>
                    </div>
                    <Button onClick={addEducation} size="sm" className="gap-2">
                      <Plus className="w-4 h-4" />
                      Ajouter
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {(portfolioData.education || []).map((edu, index) => (
                    <div key={index} className="p-4 border border-slate-200 dark:border-slate-800 rounded-lg">
                      <div className="flex items-start justify-between mb-4">
                        <div className="text-slate-900 dark:text-white">Formation {index + 1}</div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeEducation(index)}
                          className="h-8 w-8 text-red-500 hover:text-red-600"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                      <div className="space-y-3">
                        <div>
                          <Label>Diplôme</Label>
                          <Input
                            value={edu.degree}
                            onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                            placeholder="Master Informatique"
                          />
                        </div>
                        <div>
                          <Label>École / Université</Label>
                          <Input
                            value={edu.school}
                            onChange={(e) => updateEducation(index, 'school', e.target.value)}
                            placeholder="Université de Paris"
                          />
                        </div>
                        <div>
                          <Label>Période</Label>
                          <Input
                            value={edu.period}
                            onChange={(e) => updateEducation(index, 'period', e.target.value)}
                            placeholder="2020 - 2023"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                  {(portfolioData.education || []).length === 0 && (
                    <div className="text-center py-8 text-slate-500 dark:text-slate-400">
                      Aucune formation ajoutée
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Projects & Experiences */}
            <div className="space-y-6">
              {/* Projects */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Projets</CardTitle>
                      <CardDescription>Vos réalisations principales</CardDescription>
                    </div>
                    <Button onClick={addProject} size="sm" className="gap-2">
                      <Plus className="w-4 h-4" />
                      Ajouter
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {portfolioData.projects.map((project, index) => (
                    <div key={project.id} className="p-4 border border-slate-200 dark:border-slate-800 rounded-lg">
                      <div className="flex items-start justify-between mb-4">
                        <div className="text-slate-900 dark:text-white">Projet {index + 1}</div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeProject(project.id)}
                          className="h-8 w-8 text-red-500 hover:text-red-600"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                      <div className="space-y-3">
                        <div>
                          <Label htmlFor={`project-title-${project.id}`}>Titre</Label>
                          <Input
                            id={`project-title-${project.id}`}
                            value={project.title}
                            onChange={(e) => updateProject(project.id, 'title', e.target.value)}
                            placeholder="Nom du projet"
                          />
                        </div>
                        <div>
                          <Label>Description</Label>
                          <Textarea
                            value={project.description}
                            onChange={(e) => updateProject(project.id, 'description', e.target.value)}
                            placeholder="Description du projet"
                            rows={3}
                          />
                        </div>
                        <div>
                          <Label htmlFor={`project-technologies-${project.id}`}>
                            Technologies (séparées par des virgules)
                          </Label>
                          <TechnologiesInput
                            id={`project-technologies-${project.id}`}
                            technologies={project.technologies}
                            onChange={(technologies) => updateProject(project.id, 'technologies', technologies)}
                          />
                        </div>
                        <div>
                          <Label>Lien (optionnel)</Label>
                          <Input
                            value={project.link || ''}
                            onChange={(e) => updateProject(project.id, 'link', e.target.value)}
                            placeholder="https://..."
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                  {portfolioData.projects.length === 0 && (
                    <div className="text-center py-8 text-slate-500 dark:text-slate-400">
                      Aucun projet ajouté
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Experiences */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Expériences</CardTitle>
                      <CardDescription>Votre parcours professionnel</CardDescription>
                    </div>
                    <Button onClick={addExperience} size="sm" className="gap-2">
                      <Plus className="w-4 h-4" />
                      Ajouter
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {(portfolioData.experiences || []).map((exp, index) => (
                    <div key={exp.id} className="p-4 border border-slate-200 dark:border-slate-800 rounded-lg">
                      <div className="flex items-start justify-between mb-4">
                        <div className="text-slate-900 dark:text-white">Expérience {index + 1}</div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeExperience(exp.id)}
                          className="h-8 w-8 text-red-500 hover:text-red-600"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                      <div className="space-y-3">
                        <div>
                          <Label>Entreprise</Label>
                          <Input
                            value={exp.company}
                            onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                            placeholder="Nom de l'entreprise"
                          />
                        </div>
                        <div>
                          <Label htmlFor={`experience-role-${exp.id}`}>Poste</Label>
                          <Input
                            id={`experience-role-${exp.id}`}
                            value={exp.role}
                            onChange={(e) => updateExperience(exp.id, 'role', e.target.value)}
                            placeholder="Intitulé du poste"
                          />
                        </div>
                        <div>
                          <Label>Période</Label>
                          <Input
                            value={exp.period}
                            onChange={(e) => updateExperience(exp.id, 'period', e.target.value)}
                            placeholder="2022 - 2023"
                          />
                        </div>
                        <div>
                          <Label>Description</Label>
                          <Textarea
                            value={exp.description}
                            onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                            placeholder="Décrivez vos missions et réalisations"
                            rows={3}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                  {(portfolioData.experiences || []).length === 0 && (
                    <div className="text-center py-8 text-slate-500 dark:text-slate-400">
                      Aucune expérience ajoutée
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-6 flex items-center gap-4 p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-900">
              <Eye className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <div>
                <div className="text-slate-900 dark:text-white mb-1">Mode Prévisualisation</div>
                <div className="text-slate-600 dark:text-slate-400 text-sm">
                  Thème sélectionné: <span className="text-blue-600 dark:text-blue-400">{themes.find(t => t.id === selectedTheme)?.name}</span>
                </div>
              </div>
            </div>
            {/* transform : les éléments « fixed » du thème restent dans l'aperçu au lieu de couvrir l'application */}
            <div
              data-testid="portfolio-preview"
              className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden"
              style={{ transform: 'translateZ(0)' }}
            >
              <SelectedThemeComponent data={portfolioData} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
