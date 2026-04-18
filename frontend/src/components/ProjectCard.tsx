import React from 'react';
import { Eye, Heart, Users } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  author: {
    name: string;
    avatar: string;
  };
  stats: {
    views: number;
    likes: number;
    members?: number;
  };
  status?: 'En cours' | 'Terminé' | 'Recherche collaborateurs';
  onClick?: () => void;
}

export function ProjectCard({ 
  title, 
  description, 
  image, 
  technologies, 
  author, 
  stats, 
  status = 'En cours',
  onClick 
}: ProjectCardProps) {
  return (
    <Card 
      className="group overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-[1.02]"
      onClick={onClick}
    >
      {/* Image */}
      <div className="relative aspect-video overflow-hidden bg-muted">
        <ImageWithFallback 
          src={image} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {/* Status Badge */}
        <div className="absolute top-3 right-3">
          <Badge 
            className={`${
              status === 'Terminé' 
                ? 'bg-success text-success-foreground' 
                : status === 'Recherche collaborateurs'
                ? 'bg-warning text-warning-foreground'
                : 'bg-primary text-primary-foreground'
            }`}
          >
            {status}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Title & Description */}
        <div>
          <h3 className="font-semibold line-clamp-2 mb-1">{title}</h3>
          <p className="text-sm text-muted-foreground line-clamp-3">{description}</p>
        </div>

        {/* Technologies */}
        <div className="flex flex-wrap gap-1.5">
          {technologies.slice(0, 4).map((tech, index) => (
            <Badge key={index} variant="secondary" className="text-xs">
              {tech}
            </Badge>
          ))}
          {technologies.length > 4 && (
            <Badge variant="secondary" className="text-xs">
              +{technologies.length - 4}
            </Badge>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-border">
          {/* Author */}
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-secondary overflow-hidden">
              {author.avatar && (
                <ImageWithFallback src={author.avatar} alt={author.name} className="w-full h-full object-cover" />
              )}
            </div>
            <span className="text-xs text-muted-foreground">{author.name}</span>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            {stats.members && (
              <div className="flex items-center gap-1">
                <Users className="w-3.5 h-3.5" />
                <span>{stats.members}</span>
              </div>
            )}
            <div className="flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" />
              <span>{stats.views}</span>
            </div>
            <div className="flex items-center gap-1">
              <Heart className="w-3.5 h-3.5" />
              <span>{stats.likes}</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
