import { useEffect, useRef, useState } from 'react';
import { Hash, Users, Send, ChevronDown, ChevronRight, Search } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { matchesSearch } from '../lib/search';
import { VISITOR_USER } from '../lib/visitor';
import { useAuthStore } from '../stores/authStore';

interface Channel {
  name: string;
  description: string;
  unread: number;
}

interface Message {
  id: number;
  author: { name: string; avatar?: string; online: boolean };
  content: string;
  timestamp: string;
  code?: string;
  reactions: Array<{ emoji: string; count: number }>;
}

const CHANNELS: Record<string, Channel[]> = {
  general: [
    { name: 'annonces', description: 'Annonces officielles', unread: 3 },
    { name: 'général', description: 'Discussion générale', unread: 0 },
    { name: 'entraide', description: 'Questions & réponses', unread: 5 },
  ],
  cours: [
    { name: 'algorithmique', description: 'Algo & structures de données', unread: 2 },
    { name: 'bases-de-données', description: 'SQL, NoSQL, etc.', unread: 0 },
    { name: 'web-dev', description: 'Développement web', unread: 7 },
    { name: 'ia-ml', description: 'Intelligence artificielle', unread: 1 },
  ],
  projets: [
    { name: 'chatbot-gpt4', description: 'Projet chatbot IA', unread: 0 },
    { name: 'e-commerce', description: 'Plateforme e-commerce', unread: 0 },
  ]
};

const ALGORITHM_MESSAGES: Message[] = [
  {
    id: 1,
    author: {
      name: 'Alexandre Dubois',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      online: true
    },
    content: 'Salut tout le monde ! J\'ai besoin d\'aide pour optimiser mon algorithme de tri.',
    timestamp: '10:23',
    reactions: []
  },
  {
    id: 2,
    author: {
      name: 'Sophie Martin',
      avatar: 'https://images.unsplash.com/photo-1655977237812-ee6beb137203?w=100&h=100&fit=crop',
      online: true
    },
    content: 'Quel algorithme tu utilises actuellement ?',
    timestamp: '10:25',
    reactions: []
  },
  {
    id: 3,
    author: {
      name: 'Alexandre Dubois',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      online: true
    },
    content: 'Un bubble sort pour le moment, mais c\'est trop lent pour les gros datasets.',
    timestamp: '10:26',
    code: 'def bubble_sort(arr):\n    n = len(arr)\n    for i in range(n):\n        for j in range(0, n-i-1):\n            if arr[j] > arr[j+1]:\n                arr[j], arr[j+1] = arr[j+1], arr[j]',
    reactions: []
  },
  {
    id: 4,
    author: {
      name: 'Thomas Chen',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
      online: false
    },
    content: 'Je te conseille plutôt QuickSort ou MergeSort. Ils ont une complexité O(n log n) au lieu de O(n²).',
    timestamp: '10:28',
    reactions: [{ emoji: '👍', count: 3 }]
  },
  {
    id: 5,
    author: {
      name: 'Marie Laurent',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      online: true
    },
    content: 'Exactement ! Et pour Python spécifiquement, tu peux aussi utiliser sorted() qui est ultra optimisé.',
    timestamp: '10:30',
    reactions: [{ emoji: '💯', count: 2 }]
  }
];

const DEFAULT_CHANNEL = 'algorithmique';

export function ChatPage() {
  const user = useAuthStore((state) => state.user) ?? VISITOR_USER;
  const userName = `${user.firstName} ${user.lastName}`;
  const [message, setMessage] = useState('');
  const [channelSearch, setChannelSearch] = useState('');
  const [currentChannel, setCurrentChannel] = useState(DEFAULT_CHANNEL);
  const [readChannels, setReadChannels] = useState<string[]>([DEFAULT_CHANNEL]);
  const [messagesByChannel, setMessagesByChannel] = useState<Record<string, Message[]>>({
    [DEFAULT_CHANNEL]: ALGORITHM_MESSAGES,
  });
  const [expandedCategories, setExpandedCategories] = useState<string[]>(['general', 'cours']);
  const listRef = useRef<HTMLDivElement>(null);

  const messages = messagesByChannel[currentChannel] ?? [];
  const channel = Object.values(CHANNELS)
    .flat()
    .find((item) => item.name === currentChannel);

  // Garde le dernier message visible.
  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [currentChannel, messages.length]);

  const openChannel = (name: string) => {
    setCurrentChannel(name);
    setReadChannels((previous) => [...previous, name]);
  };

  const sendMessage = () => {
    const content = message.trim();
    if (!content) return;
    setMessagesByChannel((previous) => {
      const channelMessages = previous[currentChannel] ?? [];
      return {
        ...previous,
        [currentChannel]: [
          ...channelMessages,
          {
            id: channelMessages.length + 1,
            author: { name: userName, avatar: user.avatar, online: true },
            content,
            timestamp: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
            reactions: [],
          },
        ],
      };
    });
    setMessage('');
  };

  const onlineMembers = [
    {
      name: 'Sophie Martin',
      avatar: 'https://images.unsplash.com/photo-1655977237812-ee6beb137203?w=100&h=100&fit=crop',
      status: 'En ligne'
    },
    {
      name: 'Alexandre Dubois',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      status: 'En ligne'
    },
    {
      name: 'Marie Laurent',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      status: 'En ligne'
    },
    {
      name: 'Lucas Moreau',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
      status: 'Absent'
    }
  ];

  const toggleCategory = (category: string) => {
    if (expandedCategories.includes(category)) {
      setExpandedCategories(expandedCategories.filter(c => c !== category));
    } else {
      setExpandedCategories([...expandedCategories, category]);
    }
  };

  return (
    // 8rem : en-tête, bandeau visiteur et marge haute de la page
    <div className="flex -mx-6 -mb-6" style={{ height: 'calc(100vh - 8rem)' }}>
      {/* Channels Sidebar */}
      <div className="w-64 bg-card border-r border-border flex flex-col">
        {/* Server Header */}
        <div className="p-4 border-b border-border">
          <h2 className="font-semibold">Campus Connect</h2>
          <p className="text-xs text-muted-foreground">Communauté étudiante</p>
        </div>

        {/* Search */}
        <div className="p-3 border-b border-border">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              aria-label="Rechercher un salon"
              placeholder="Rechercher un salon..."
              value={channelSearch}
              onChange={(e) => setChannelSearch(e.target.value)}
              className="pl-8 h-8 text-sm bg-input-background"
            />
          </div>
        </div>

        {/* Channels List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-4">
          {Object.entries(CHANNELS).map(([category, channelList]) => (
            <div key={category}>
              <button
                onClick={() => toggleCategory(category)}
                className="flex items-center gap-1 w-full text-xs font-semibold text-muted-foreground hover:text-foreground uppercase tracking-wide mb-2"
              >
                {expandedCategories.includes(category) || channelSearch ? (
                  <ChevronDown className="w-3 h-3" />
                ) : (
                  <ChevronRight className="w-3 h-3" />
                )}
                {category}
              </button>
              {(expandedCategories.includes(category) || channelSearch) && (
                <div className="space-y-0.5">
                  {channelList
                    .filter((item) => matchesSearch(channelSearch, [item.name, item.description]))
                    .map((channel) => (
                    <button
                      key={channel.name}
                      onClick={() => openChannel(channel.name)}
                      aria-current={channel.name === currentChannel}
                      className={`flex items-center gap-2 w-full px-2 py-1.5 rounded hover:bg-muted transition-colors group ${
                        channel.name === currentChannel ? 'bg-muted font-medium' : ''
                      }`}
                    >
                      <Hash className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm flex-1 text-left truncate">
                        {channel.name}
                      </span>
                      {channel.unread > 0 && !readChannels.includes(channel.name) && (
                        <Badge className="bg-destructive text-destructive-foreground h-5 min-w-[20px] px-1.5">
                          {channel.unread}
                        </Badge>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* User Status */}
        <div className="p-3 border-t border-border">
          <div className="flex items-center gap-3 p-2 rounded-lg">
            <div className="relative">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary"></div>
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-success rounded-full border-2 border-card"></div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{userName}</p>
              <p className="text-xs text-muted-foreground">En ligne</p>
            </div>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 flex flex-col bg-background">
        {/* Channel Header */}
        <div className="h-14 px-4 border-b border-border flex items-center gap-3">
          <Hash className="w-5 h-5 text-muted-foreground" />
          <div>
            <h3 className="font-semibold">{currentChannel}</h3>
            <p className="text-xs text-muted-foreground">{channel?.description}</p>
          </div>
        </div>

        {/* Messages */}
        <div ref={listRef} role="log" aria-label="Messages" className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-12">
              Les messages de #{currentChannel} ne font pas partie de la démonstration. Vous pouvez y écrire le premier.
            </p>
          )}
          {messages.map((msg) => (
            <div key={msg.id} className="flex gap-3 group hover:bg-muted/30 -mx-2 px-2 py-1 rounded">
              <div className="relative flex-shrink-0">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary overflow-hidden">
                  {msg.author.avatar && (
                    <ImageWithFallback src={msg.author.avatar} alt="" className="w-full h-full object-cover" />
                  )}
                </div>
                {msg.author.online && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-success rounded-full border-2 border-background"></div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="font-semibold text-sm">{msg.author.name}</span>
                  <span className="text-xs text-muted-foreground">{msg.timestamp}</span>
                </div>
                <p className="text-sm text-muted-foreground">{msg.content}</p>
                {msg.code && (
                  <div className="mt-2 bg-muted/50 rounded p-3 font-mono text-xs overflow-x-auto">
                    <pre>{msg.code}</pre>
                  </div>
                )}
                {msg.reactions.length > 0 && (
                  <div className="flex gap-2 mt-2">
                    {msg.reactions.map((reaction, index) => (
                      <span key={index} className="flex items-center gap-1 px-2 py-1 rounded bg-muted text-xs">
                        <span>{reaction.emoji}</span>
                        <span>{reaction.count}</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Message Input */}
        <div className="p-4 border-t border-border">
          <form
            className="flex items-center gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
          >
            <Input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              aria-label="Votre message"
              placeholder={`Envoyer un message dans #${currentChannel}`}
              className="bg-input-background"
            />
            <Button type="submit" className="gap-2" disabled={!message.trim()}>
              <Send className="w-4 h-4" />
              Envoyer
            </Button>
          </form>
          <p className="text-xs text-muted-foreground mt-2">
            Prototype : vos messages restent dans cette page et ne sont envoyés à personne.
          </p>
        </div>
      </div>

      {/* Members Sidebar */}
      <div className="w-64 bg-card border-l border-border flex flex-col">
        <div className="p-4 border-b border-border">
          <h3 className="font-semibold flex items-center gap-2">
            <Users className="w-4 h-4" />
            Membres ({onlineMembers.length})
          </h3>
        </div>
        <div className="flex-1 overflow-y-auto p-3 space-y-3">
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
              En ligne — {onlineMembers.filter(m => m.status === 'En ligne').length}
            </p>
            <div className="space-y-1">
              {onlineMembers
                .filter(m => m.status === 'En ligne')
                .map((member, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-2 rounded"
                  >
                    <div className="relative">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary overflow-hidden">
                        <ImageWithFallback 
                          src={member.avatar} 
                          alt={member.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-success rounded-full border-2 border-card"></div>
                    </div>
                    <span className="text-sm">{member.name}</span>
                  </div>
                ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
              Absent — {onlineMembers.filter(m => m.status === 'Absent').length}
            </p>
            <div className="space-y-1">
              {onlineMembers
                .filter(m => m.status === 'Absent')
                .map((member, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-2 rounded opacity-50"
                  >
                    <div className="relative">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary overflow-hidden">
                        <ImageWithFallback 
                          src={member.avatar} 
                          alt={member.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-muted rounded-full border-2 border-card"></div>
                    </div>
                    <span className="text-sm">{member.name}</span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
