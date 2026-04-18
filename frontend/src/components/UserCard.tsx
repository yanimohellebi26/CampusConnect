import React from 'react';
import { Mail, Github, Linkedin } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface UserCardProps {
  name: string;
  title: string;
  avatar: string;
  skills: string[];
  email?: string;
  github?: string;
  linkedin?: string;
}

export function UserCard({ name, title, avatar, skills, email, github, linkedin }: UserCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-md transition-shadow">
      <div className="p-6 space-y-4">
        {/* Avatar & Info */}
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary overflow-hidden flex-shrink-0">
            <ImageWithFallback src={avatar} alt={name} className="w-full h-full object-cover" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold truncate">{name}</h3>
            <p className="text-sm text-muted-foreground truncate">{title}</p>
          </div>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-1.5">
          {skills.slice(0, 3).map((skill, index) => (
            <Badge key={index} variant="secondary" className="text-xs">
              {skill}
            </Badge>
          ))}
          {skills.length > 3 && (
            <Badge variant="secondary" className="text-xs">
              +{skills.length - 3}
            </Badge>
          )}
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-2 pt-2">
          {email && (
            <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
              <Mail className="w-4 h-4" />
            </Button>
          )}
          {github && (
            <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
              <Github className="w-4 h-4" />
            </Button>
          )}
          {linkedin && (
            <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
              <Linkedin className="w-4 h-4" />
            </Button>
          )}
          <Button size="sm" className="ml-auto">
            Voir profil
          </Button>
        </div>
      </div>
    </Card>
  );
}
