import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Eye, Heart, MessageSquare, Users } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Textarea } from '../components/ui/textarea';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { PrototypeButton } from '../components/PrototypeButton';
import { findProject, type Project, type ProjectComment } from '../data/projects';
import { VISITOR_USER } from '../lib/visitor';
import { useAuthStore } from '../stores/authStore';

function BackLink() {
  return (
    <Button asChild variant="ghost" className="gap-2">
      <Link to="/projects">
        <ArrowLeft className="w-4 h-4" />
        Retour aux projets
      </Link>
    </Button>
  );
}

export function ProjectDetailPage() {
  const { projectId } = useParams();
  const project = findProject(projectId);

  if (!project) {
    return (
      <div className="space-y-6">
        <BackLink />
        <Card className="p-12 text-center">
          <h1 className="text-3xl font-bold mb-2">Projet introuvable</h1>
          <p className="text-muted-foreground">Aucun projet ne correspond à cette adresse.</p>
        </Card>
      </div>
    );
  }

  // key : repart d'un état vierge quand on passe d'un projet à l'autre.
  return <ProjectDetail key={project.id} project={project} />;
}

function ProjectDetail({ project }: { project: Project }) {
  const user = useAuthStore((state) => state.user) ?? VISITOR_USER;
  const [draft, setDraft] = useState('');
  const [comments, setComments] = useState<ProjectComment[]>(project.comments);
  const author = project.team[0];

  const publish = () => {
    const content = draft.trim();
    if (!content) return;
    setComments((previous) => [
      {
        author: { name: `${user.firstName} ${user.lastName}`, avatar: user.avatar ?? '' },
        content,
        timestamp: "À l'instant",
      },
      ...previous,
    ]);
    setDraft('');
  };

  return (
    <div className="space-y-6">
      <BackLink />

      {/* Hero Image */}
      <div className="aspect-[21/9] rounded-2xl overflow-hidden">
        <ImageWithFallback src={project.image} alt="" className="w-full h-full object-cover" />
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Title & Description */}
          <div>
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h1 className="text-3xl font-bold mb-2">{project.title}</h1>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <span>
                    Par <span className="text-foreground font-medium">{author.name}</span>
                  </span>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {project.createdAt}
                  </div>
                </div>
              </div>
              <Badge className="bg-primary text-primary-foreground">{project.status}</Badge>
            </div>

            {/* Technologies */}
            <div className="flex flex-wrap gap-2 mb-6">
              {project.technologies.map((tech) => (
                <Badge key={tech} variant="secondary">
                  {tech}
                </Badge>
              ))}
            </div>

            {/* Stats */}
            <div className="flex items-center gap-6 text-sm text-muted-foreground pb-6 border-b border-border">
              <div className="flex items-center gap-1">
                <Eye className="w-4 h-4" />
                <span>{project.stats.views} vues</span>
              </div>
              <div className="flex items-center gap-1">
                <Heart className="w-4 h-4" />
                <span>{project.stats.likes} mentions J'aime</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                <span>{project.team.length} membres</span>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="details">
            <TabsList>
              <TabsTrigger value="details">Détails</TabsTrigger>
              <TabsTrigger value="team">Équipe</TabsTrigger>
            </TabsList>

            <TabsContent value="details" className="space-y-6 mt-6">
              <Card className="p-6">
                <h3 className="font-semibold mb-4">Description</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">{project.description}</p>
                <h4 className="font-medium mb-3">Fonctionnalités principales</h4>
                <ul className="space-y-2 text-muted-foreground">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              {/* Comments Section */}
              <Card className="p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5" />
                  Commentaires ({comments.length})
                </h3>

                {/* Add Comment */}
                <div className="mb-6 pb-6 border-b border-border">
                  <Textarea
                    aria-label="Ajouter un commentaire"
                    placeholder="Ajouter un commentaire..."
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    className="mb-3"
                  />
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-xs text-muted-foreground">
                      Prototype : le commentaire disparaît quand vous quittez la page.
                    </p>
                    <Button size="sm" onClick={publish} disabled={!draft.trim()}>
                      Publier
                    </Button>
                  </div>
                </div>

                {/* Comments List */}
                <div className="space-y-4">
                  {comments.length === 0 && (
                    <p className="text-sm text-muted-foreground">Aucun commentaire pour le moment.</p>
                  )}
                  {comments.map((comment, index) => (
                    <div key={comments.length - index} className="flex gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary overflow-hidden flex-shrink-0">
                        {comment.author.avatar && (
                          <ImageWithFallback src={comment.author.avatar} alt="" className="w-full h-full object-cover" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="bg-muted rounded-lg p-4">
                          <p className="font-medium text-sm mb-1">{comment.author.name}</p>
                          <p className="text-sm text-muted-foreground">{comment.content}</p>
                        </div>
                        <p className="mt-2 text-xs text-muted-foreground">{comment.timestamp}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="team" className="mt-6">
              <Card className="p-6">
                <h3 className="font-semibold mb-4">Membres de l'équipe</h3>
                <div className="space-y-4">
                  {project.team.map((member) => (
                    <div key={member.name} className="flex items-center gap-4 p-4 rounded-lg">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary overflow-hidden">
                        <ImageWithFallback src={member.avatar} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{member.name}</p>
                        <p className="text-sm text-muted-foreground">{member.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right Column - Sidebar */}
        <div className="space-y-6">
          {/* Actions */}
          <Card className="p-6">
            <PrototypeButton className="w-full gap-2">
              <Users className="w-4 h-4" />
              Rejoindre le projet
            </PrototypeButton>
          </Card>

          {/* Activity */}
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Activité</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Création</span>
                <span className="font-semibold text-sm">{project.createdAt}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Dernière mise à jour</span>
                <span className="font-semibold text-sm">{project.lastUpdate}</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
