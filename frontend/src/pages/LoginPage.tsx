import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, User, ArrowRight, Chrome, AlertCircle, Eye } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Separator } from '../components/ui/separator';
import { Alert, AlertDescription } from '../components/ui/alert';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useAuth } from '../hooks/useAuth';
import { authApi } from '../api/auth.api';

interface LoginPageProps {
  onNavigate?: (page: string) => void;
}

export function LoginPage({ onNavigate }: LoginPageProps) {
  const navigate = useNavigate();
  const { login, register, isLoading, error, clearError, enterVisitorMode } = useAuth();
  const [isSignup, setIsSignup] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();

    // Validation côté client
    if (!formData.email || !formData.password) {
      console.error('Validation error: Email et mot de passe requis');
      return;
    }

    if (formData.password.length < 4) {
      console.error('Validation error: Le mot de passe doit contenir au moins 4 caractères');
      return;
    }

    console.log('🔐 Tentative de connexion avec:', { 
      email: formData.email, 
      passwordLength: formData.password.length 
    });

    try {
      if (isSignup) {
        await register({
          email: formData.email,
          password: formData.password,
          firstName: formData.firstName,
          lastName: formData.lastName,
          role: 'student',
        });
      } else {
        await login(formData.email, formData.password);
      }
      
      // Redirection automatique vers dashboard après login/register réussi
      navigate('/dashboard');
    } catch (err) {
      // L'erreur est déjà gérée par le hook useAuth
      console.error('Authentication error:', err);
    }
  };

  const handleVisitor = () => {
    clearError();
    enterVisitorMode();
    navigate('/dashboard');
  };

  const handleSSOLogin = () => {
    authApi.initiateSSOLogin();
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left Side - Form */}
      <div className="flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md space-y-8">
          {/* Logo */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary mb-4">
              <span className="text-white text-2xl font-bold">CC</span>
            </div>
            <h1 className="text-3xl font-bold">
              {isSignup ? 'Créer un compte' : 'Bon retour !'}
            </h1>
            <p className="text-muted-foreground">
              {isSignup 
                ? 'Rejoignez la communauté Campus Connect' 
                : 'Connectez-vous à votre compte'}
            </p>
          </div>

          {/* SSO Universitaire */}
          <Button 
            variant="outline" 
            className="w-full gap-2"
            onClick={handleSSOLogin}
            type="button"
          >
            <Chrome className="w-5 h-5" />
            Continuer avec SSO Universitaire
          </Button>

          {/* Separator */}
          <div className="relative">
            <Separator />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-background px-2 text-xs text-muted-foreground">
              OU
            </span>
          </div>

          {/* Error Alert */}
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignup && (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">Prénom</Label>
                  <Input
                    id="firstName"
                    type="text"
                    placeholder="Jean"
                    value={formData.firstName}
                    onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                    className="bg-input-background"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Nom</Label>
                  <Input
                    id="lastName"
                    type="text"
                    placeholder="Dupont"
                    value={formData.lastName}
                    onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                    className="bg-input-background"
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">Email universitaire</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="prenom.nom@edu.fr"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="pl-10 bg-input-background"
                />
              </div>
              {isSignup && (
                <p className="text-xs text-muted-foreground">
                  Utilisez votre email universitaire pour vérifier votre statut étudiant
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Mot de passe</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className="pl-10 bg-input-background"
                  required
                  minLength={4}
                />
              </div>
              <p className="text-xs text-muted-foreground">
                Minimum 4 caractères
              </p>
            </div>

            {!isSignup && (
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded" />
                  <span className="text-muted-foreground">Se souvenir de moi</span>
                </label>
                <a href="#" className="text-primary hover:underline">
                  Mot de passe oublié ?
                </a>
              </div>
            )}

            <Button type="submit" className="w-full gap-2" disabled={isLoading}>
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  {isSignup ? 'Création en cours...' : 'Connexion...'}
                </>
              ) : (
                <>
                  {isSignup ? 'Créer mon compte' : 'Se connecter'}
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </Button>
          </form>

          {/* Mode visiteur */}
          <div className="space-y-2">
            <Button variant="outline" className="w-full gap-2" onClick={handleVisitor} type="button">
              <Eye className="w-4 h-4" />
              Explorer en visiteur
            </Button>
            <p className="text-xs text-center text-muted-foreground">
              Le compte de démonstration d'une étudiante, sans inscription. Rien n'est enregistré.
            </p>
          </div>

          {/* Toggle Sign Up / Login */}
          <div className="text-center text-sm">
            <span className="text-muted-foreground">
              {isSignup ? 'Vous avez déjà un compte ?' : 'Pas encore de compte ?'}
            </span>
            {' '}
            <button 
              onClick={() => setIsSignup(!isSignup)}
              className="text-primary hover:underline font-medium"
            >
              {isSignup ? 'Se connecter' : 'Créer un compte'}
            </button>
          </div>

          {/* Terms */}
          {isSignup && (
            <p className="text-xs text-center text-muted-foreground">
              En créant un compte, vous acceptez nos{' '}
              <a href="#" className="text-primary hover:underline">Conditions d'utilisation</a>
              {' '}et notre{' '}
              <a href="#" className="text-primary hover:underline">Politique de confidentialité</a>
            </p>
          )}
        </div>
      </div>

      {/* Right Side - Illustration */}
      <div className="hidden lg:flex items-center justify-center p-12 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 relative overflow-hidden">
        <div className="relative z-10 max-w-lg space-y-6">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold">
              Un espace commun pour les étudiants en informatique
            </h2>
            <p className="text-lg text-muted-foreground">
              Prototype, données de démonstration : le mode visiteur ouvre toute l'interface sans compte.
            </p>
          </div>
          
          {/* Features List */}
          <div className="space-y-3">
            {[
              'Parcourir et filtrer des projets',
              'Composer un portfolio et choisir son thème',
              'Chercher des ressources de cours',
              'Consulter des offres et des retours de stages'
            ].map((feature, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span>{feature}</span>
              </div>
            ))}
          </div>

          {/* Image */}
          <div className="pt-8">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1593442257276-1895e27c8ed6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800"
                alt="Espace de travail moderne"
                className="w-full h-64 object-cover"
              />
            </div>
          </div>
        </div>

        {/* Background Decoration */}
        <div className="absolute top-20 right-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-secondary/20 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
}
