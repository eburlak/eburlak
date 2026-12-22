import CodepenIcon from '@/assets/icons/codepen.svg';
import GithubIcon from '@/assets/icons/github.svg';
import HabrCareerIcon from '@/assets/icons/habrCareer.svg';
import LinkedinIcon from '@/assets/icons/linkedin.svg';
import MailIcon from '@/assets/icons/mail.svg';
import NpmIcon from '@/assets/icons/npm.svg';
import SetkaIcon from '@/assets/icons/setka.svg';
import TelegramIcon from '@/assets/icons/telegram.svg';

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://eburlak.vercel.app';

const email = 'eugeneburlak@yandex.ru';

export const profile = {
  username: 'eburlak',
  company: 'edna',
  companyUrl: 'https://edna.ru',
  avatar: '/me.jpg',
  email,
  available: true,
};

export type Social = {
  name: string;
  handle: string;
  href: string;
  icon: TSvgComponent;
};

export const socials: Social[] = [
  {
    name: 'GitHub',
    handle: '@eburlak',
    href: 'https://github.com/eburlak',
    icon: GithubIcon,
  },
  {
    name: 'npm',
    handle: '@eburlak',
    href: 'https://www.npmjs.com/~eburlak',
    icon: NpmIcon,
  },
  {
    name: 'CodePen',
    handle: '@eburlak',
    href: 'https://codepen.io/eburlak',
    icon: CodepenIcon,
  },
  {
    name: 'Telegram',
    handle: '@eburlak',
    href: 'https://t.me/eburlak',
    icon: TelegramIcon,
  },
  {
    name: 'LinkedIn',
    handle: '@evgeniy-burlak',
    href: 'https://www.linkedin.com/in/evgeniy-burlak-5216b4125',
    icon: LinkedinIcon,
  },
  {
    name: 'Хабр Карьера',
    handle: '@ebrlk',
    href: 'https://career.habr.com/ebrlk',
    icon: HabrCareerIcon,
  },
  {
    name: 'Сетка',
    handle: 'Евгений Бурлак',
    href: 'https://setka.ru/users/9cbcfcd8-efe0-4e19-a512-802d870ca3cf',
    icon: SetkaIcon,
  },
  {
    name: 'Email',
    handle: email,
    href: `mailto:${email}`,
    icon: MailIcon,
  },
];
