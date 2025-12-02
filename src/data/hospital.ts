export interface Hospital {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  type: 'geral' | 'especializado' | 'spa' | 'outro';
  address: string;
  phone: string;
  hours: string;
  website?: string;
  description?: string;
}

export const hospitals: Hospital[] = [
  {
    id: '1',
    name: 'Hospital Geral São Paulo',
    latitude: -23.5505,
    longitude: -46.6333,
    type: 'geral',
    address: 'Av. Paulista, 1000 - Bela Vista, São Paulo - SP',
    phone: '(11) 1234-5678',
    hours: '24 horas',
    website: 'https://exemplo.com',
    description: 'Hospital geral com atendimento 24 horas'
  },
  {
    id: '2',
    name: 'Instituto do Coração',
    latitude: -23.5586,
    longitude: -46.6402,
    type: 'especializado',
    address: 'Rua Dr. Enéas de Carvalho Aguiar, 44 - Cerqueira César, São Paulo - SP',
    phone: '(11) 2345-6789',
    hours: '06:00 - 22:00',
    description: 'Especializado em cardiologia'
  },
  {
    id: '3',
    name: 'SPA Centro',
    latitude: -23.5475,
    longitude: -46.6361,
    type: 'spa',
    address: 'Rua Augusta, 500 - Consolação, São Paulo - SP',
    phone: '(11) 3456-7890',
    hours: '07:00 - 19:00',
    description: 'Serviço de Pronto Atendimento'
  },
  {
    id: '4',
    name: 'Hospital Infantil',
    latitude: -23.5527,
    longitude: -46.6289,
    type: 'especializado',
    address: 'Rua Loefgren, 700 - Vila Clementino, São Paulo - SP',
    phone: '(11) 4567-8901',
    hours: '24 horas',
    description: 'Especializado em pediatria'
  },
  {
    id: '5',
    name: 'UPA Tatuapé',
    latitude: -23.5400,
    longitude: -46.5750,
    type: 'spa',
    address: 'Rua Tuiuti, 1000 - Tatuapé, São Paulo - SP',
    phone: '(11) 5678-9012',
    hours: '24 horas',
    description: 'Unidade de Pronto Atendimento'
  },
  {
    id: '6',
    name: 'Hospital Municipal',
    latitude: -23.5630,
    longitude: -46.6540,
    type: 'geral',
    address: 'Av. Dr. Arnaldo, 2000 - Sumaré, São Paulo - SP',
    phone: '(11) 6789-0123',
    hours: '24 horas',
    description: 'Hospital municipal com atendimento geral'
  },
  {
    id: '7',
    name: 'Clínica Especializada',
    latitude: -23.5450,
    longitude: -46.6450,
    type: 'outro',
    address: 'Alameda Santos, 800 - Jardim Paulista, São Paulo - SP',
    phone: '(11) 7890-1234',
    hours: '08:00 - 18:00',
    description: 'Clínica especializada em diversas áreas'
  },
  {
    id: '8',
    name: 'Hospital Universitário',
    latitude: -23.5550,
    longitude: -46.7300,
    type: 'geral',
    address: 'Av. Lineu de Prestes, 2500 - Butantã, São Paulo - SP',
    phone: '(11) 8901-2345',
    hours: '24 horas',
    description: 'Hospital universitário com ensino e pesquisa'
  }
];

export const getHospitalsByType = (type: string): Hospital[] => {
  if (type === 'all') return hospitals;
  return hospitals.filter(hospital => hospital.type === type);
};

export const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c; // Distance in km
};

export const getTypeColor = (type: string): string => {
  switch (type) {
    case 'geral': return 'bg-blue-500';
    case 'especializado': return 'bg-red-500';
    case 'spa': return 'bg-purple-500';
    case 'outro': return 'bg-green-500';
    default: return 'bg-gray-500';
  }
};

export const getTypeEmoji = (type: string): string => {
  switch (type) {
    case 'geral': return '🏥';
    case 'especializado': return '❤️';
    case 'spa': return '💜';
    case 'outro': return '🟩';
    default: return '🏥';
  }
};