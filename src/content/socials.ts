export const contactEmail = 'piyushmadheshiyawork@gmail.com'

export const socials = [
  { label: 'GitHub', href: 'https://github.com/stackSentinel-32', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/piyush-madheshiya-62aa78340/', icon: 'linkedin' },
  { label: 'Gmail', href: `mailto:${contactEmail}`, icon: null },
  { label: 'X / Twitter', href: 'https://x.com/Piyushsm08', icon: 'x' },
  { label: 'Instagram', href: 'https://www.instagram.com/piyush_ms_08', icon: 'instagram' },
] as const

export const contactProfiles = [
  ...socials.filter(({ icon }) => icon !== null),
  { label: 'Kaggle', href: 'https://www.kaggle.com/piyushmadheshiya' },
]
