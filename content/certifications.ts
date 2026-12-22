export type Area = 'net' | 'sec' | 'ai' | 'dev' | 'data';

/**
 * Credenciales tomadas de los perfiles públicos de Credly (consulta: 2026-12-16).
 * Los nombres se conservan tal como los publica el emisor.
 */
export type Certification = {
  name: string;
  issuer: 'Cisco' | 'Google Cloud' | 'IBM SkillsBuild' | 'Certiprof';
  date: string; // AAAA-MM
  area: Area;
  id: string;
  featured?: boolean;
};

export const certifications: Certification[] = [
  {
    name: 'Security Operations Center in Practice',
    issuer: 'IBM SkillsBuild',
    date: '2026-04',
    area: 'sec',
    id: '63629fe1-265f-46f0-b484-0c59eb89f5af',
    featured: true,
  },
  {
    name: 'Ethical Hacker',
    issuer: 'Cisco',
    date: '2026-04',
    area: 'sec',
    id: '3cc9ad57-89f1-477a-89da-94f2ffa3427c',
    featured: true,
  },
  {
    name: 'CCNA: Introduction to Networks',
    issuer: 'Cisco',
    date: '2025-12',
    area: 'net',
    id: 'f6240cf5-05f1-487f-9cf4-ca5b59d29d6e',
    featured: true,
  },
  {
    name: 'Google Cloud Engineering Certificate',
    issuer: 'Google Cloud',
    date: '2026-09',
    area: 'net',
    id: '666b07f2-1e73-4119-9994-e88b926eb545',
    featured: true,
  },
  {
    name: 'Google Cloud Computing Foundations Certificate',
    issuer: 'Google Cloud',
    date: '2026-06',
    area: 'net',
    id: 'eee0715f-1df9-49c4-ad12-cb062094c2c8',
    featured: true,
  },
  {
    name: 'Develop Your Google Cloud Network',
    issuer: 'Google Cloud',
    date: '2026-08',
    area: 'net',
    id: '99e9ffce-fbfd-4eaf-a251-4e64e262e493',
  },
  {
    name: 'Implement Load Balancing on Compute Engine',
    issuer: 'Google Cloud',
    date: '2026-06',
    area: 'net',
    id: '3fb0f732-bad5-4807-a153-12eaf521adac',
  },
  {
    name: 'Linux I',
    issuer: 'Cisco',
    date: '2026-05',
    area: 'net',
    id: 'b9743886-19a3-42ae-a81c-5a7706bdd0e0',
  },
  {
    name: 'Linux Essentials',
    issuer: 'Cisco',
    date: '2026-01',
    area: 'net',
    id: 'a7e3614c-e51b-4fdd-80e8-792c07cd3703',
  },
  {
    name: 'Computer Hardware Basics',
    issuer: 'Cisco',
    date: '2025-08',
    area: 'net',
    id: '6706272f-651e-489e-a6d0-c218fe196a2b',
  },
  {
    name: 'Networking Basics',
    issuer: 'Cisco',
    date: '2022-07',
    area: 'net',
    id: 'ea217e94-dc0b-472b-9660-261fc65cb231',
  },
  {
    name: 'Build a Secure Google Cloud Network',
    issuer: 'Google Cloud',
    date: '2026-06',
    area: 'sec',
    id: 'ea3e8306-a510-4067-9eca-d22fd3d2bc95',
  },
  {
    name: 'Enterprise Security in Practice',
    issuer: 'IBM SkillsBuild',
    date: '2026-02',
    area: 'sec',
    id: '0391ced5-477f-4b95-b190-0be399b85b8a',
  },
  {
    name: 'Getting Started with Threat Intelligence and Hunting',
    issuer: 'IBM SkillsBuild',
    date: '2026-02',
    area: 'sec',
    id: '0aebd87a-afa7-4c46-84cb-949b65d5f605',
  },
  {
    name: 'Endpoint Security',
    issuer: 'Cisco',
    date: '2025-06',
    area: 'sec',
    id: '947ca895-7a1b-4c29-997f-5f13bb0a76e6',
  },
  {
    name: 'Cybersecurity Fundamentals',
    issuer: 'IBM SkillsBuild',
    date: '2025-05',
    area: 'sec',
    id: '1cf62a55-1607-4501-9fec-b2509c1fdb70',
  },
  {
    name: 'Cybersecurity Awareness Professional Certification (CAPC)',
    issuer: 'Certiprof',
    date: '2024-11',
    area: 'sec',
    id: '6697bd3d-996b-400e-adfd-402340f5afdc',
  },
  {
    name: 'Cybersecurity Essentials',
    issuer: 'Cisco',
    date: '2022-10',
    area: 'sec',
    id: 'f10a9e24-2af7-44db-9d4d-2234b61b060b',
  },
  {
    name: 'Prepare Data for ML APIs on Google Cloud',
    issuer: 'Google Cloud',
    date: '2026-06',
    area: 'ai',
    id: 'e06e1f92-6601-4f31-9437-bc066d80fdc8',
  },
  {
    name: 'Introduction to Modern AI',
    issuer: 'Cisco',
    date: '2025-09',
    area: 'ai',
    id: 'e22f5e35-b7a6-415d-92b1-583c5bb45348',
  },
  {
    name: 'Generative AI Professional Certification (GAIPC)',
    issuer: 'Certiprof',
    date: '2024-10',
    area: 'ai',
    id: 'aee99673-6136-43fd-8c38-e51c95812690',
  },
  {
    name: 'Build Infrastructure with Terraform on Google Cloud',
    issuer: 'Google Cloud',
    date: '2026-09',
    area: 'dev',
    id: '31f921ce-260b-414d-9efd-a3b1d8861409',
  },
  {
    name: 'Set Up an App Dev Environment on Google Cloud',
    issuer: 'Google Cloud',
    date: '2026-06',
    area: 'dev',
    id: 'ec72c2d0-4407-41da-8290-38908563075e',
  },
  {
    name: 'Python Essentials 2',
    issuer: 'Cisco',
    date: '2025-12',
    area: 'dev',
    id: 'f9bc368c-773b-4b42-add8-37c5ecbce4d1',
  },
  {
    name: 'Python Essentials 1',
    issuer: 'Cisco',
    date: '2025-11',
    area: 'dev',
    id: 'e87acac8-ff4e-4f17-a3a5-6fc244dd3079',
  },
  {
    name: 'Web Development Fundamentals',
    issuer: 'IBM SkillsBuild',
    date: '2025-05',
    area: 'dev',
    id: '12b8dc06-8fea-4193-ae64-4145a0541cb7',
  },
  {
    name: 'Data Analytics Essentials',
    issuer: 'Cisco',
    date: '2026-05',
    area: 'data',
    id: '0db7794c-3552-4eef-b9ab-65a9aef53974',
  },
  {
    name: 'Introduction to Data Science',
    issuer: 'Cisco',
    date: '2026-05',
    area: 'data',
    id: '00a19319-ea40-42b5-a6d5-fa78d2c0ae83',
  },
  {
    name: 'Creating Compelling Reports',
    issuer: 'Cisco',
    date: '2025-08',
    area: 'data',
    id: 'b3141f4b-1fe4-44a3-999e-c8b8aac4fd61',
  },
];
