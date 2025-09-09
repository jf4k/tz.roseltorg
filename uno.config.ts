import { defineConfig } from 'unocss';

export default defineConfig({
  theme: {
    colors: {
      // default: '#000',
      // primary: '#0450F2',
      // muted: '#8d93a1',
      // filled: '#dbe7ff',
      // light: '#f1f8ff',
      
    },
    fontSize: {
      '6xl': '50px',
      '2xl': '22px',
      'xl': '20px',
      'lg': '16px',
      'md': '14px',
      'sm': '13px',
    },
    borderRadius: {
      md: '8px',
    },
    boxShadow: {
      document: 'var(--un-shadow-inset) 0 0px 5px 0px var(--un-shadow-color, rgb(0 0 0 / 0.1)),var(--un-shadow-inset) 0 -4px 0px -5px var(--un-shadow-color, rgb(0 0 0 / 0.1))',
    },
    animation: {
      keyframes: {
        'bounce': '{0%,80%,100%{transform:initial;opacity:1;}35%{transform:translateY(-30%);opacity:0.7;}}',
        'pulse1': '{0%{box-shadow:0 0 0 0 var(--color-primary); border-radius: 50%;}70%{box-shadow:0 0 0 8px rgba(0,0,0,0);}100%{box-shadow:0 0 0 0 rgba(0,0,0,0); border-radius: 50%;}}',
        'shimmer': '{0%{background-position:200% 0;}100%{background-position:-200% 0;}}',
      },
      durations: {
        'bounce': '1.1s',
        'pulse1': '1s',
        'shimmer': '4s',
      },
      timingFns: {
        'bounce': 'ease-out',
        'pulse1': 'ease-in-out',
        'shimmer': 'linear',
      },
      counts: {
        'bounce': 'infinite',
        'pulse1': 'infinite',
        'shimmer': 'infinite',
      },
    }
  },
  shortcuts: {
    'shim-text': 'animate-shimmer bg-gradient-to-r from-[var(--color-text)] via-gray-500 to-[var(--color-text)] bg-[length:200%_100%] bg-clip-text text-transparent',
  },
});