// @ts-nocheck
import { theme as antdTheme, type ThemeConfig } from 'antd';

const theme: ThemeConfig = {
  cssVar: {
    prefix: '',
  },
  algorithm: antdTheme.defaultAlgorithm,

  token: {
    // appBackground: 'color-mix(in oklab, #fcf9fa 30%, transparent)',
    // appBackground: '#fcf9fa',

    maxWidthContent: '840px',
    maxWidthWelcome: '960px',

    colorText: '#000',

    // Основные цвета
    colorPrimary: '#0450F2',
    colorLink: '#0450F2',
    // colorLinkHover: '#1f66ff',
    // colorPrimaryBgHover: '#1f66ff',
    colorLinkHover: '#0450F2',
    colorPrimaryBg: '#dbe7ff',
    colorInfo: '#0450f2',
    colorPrimaryTextActive: '#1f66ff',
    colorPrimaryHover: '#1f66ff',

    // colorFill: 'red',
    // colorFillSecondary: 'rgb(241 248 255 / 70%)',
    // colorFillTertiary: 'rgb(241 248 255 / 70%)',
    // colorFillQuaternary: 'rgb(241 248 255 / 70%)',
    // colorWhite: '#f1f8ff',

    colorTextDescription: 'var(--color-muted)',
    // --color-text-description

    // Текст
    fontFamily: '"Exo 2", "Open Sans", Arial, Helvetica, sans-serif',
    fontSize: 14,
    lineHeight: 1.5,

    colorLight: '#f1f8ff',
    colorHighlight: '#f1f8ff',
    colorLight2: '#81a7f8',
    colorFilled: '#dbe7ff',
    colorBorder: '#efefef',
    colorBorder2: '#d9d9d9',
    colorBorder1: '#e4e4e4',
    colorMuted: '#8d93a1',
    colorMuted2: '#8d93a147',

    // Размеры
    borderRadius: 5,
    boxShadow: '0 1px 4px 1px rgba(0,0,0,.06)',
    boxShadowSecondary: '0 0 10px 0 rgba(0, 0, 0, 0.1)',
    boxShadowTertiary:
      '0 1px 2px 0 rgba(0, 0, 0, 0.03), 0 1px 6px -1px rgba(0, 0, 0, 0.02), 0 2px 4px 0 rgba(0, 0, 0, 0.02)',

    motionDurationMid: '160ms',
    // motionDurationSlow: '100ms',

    colorChEditing: 'rgb(240 240 240 / 40%)',

    colorLoadingBg: '#fff',
    colorLoadingBorder: '#333333',
    colorLoadingWaitBorder: 'rgba(5, 5, 5, 0.1)',

    colorTableTh: '#111',
    colorTable: '#111',

    // colorTableThBg: 'rgb(4 80 242 / 4%)',
    // colorTableThBg: 'rgb(125 156 222 / 5%)',
    // colorTableThBg: 'rgb(241 248 255 / 50%)',
    // colorTableThBg: 'rgb(241 248 255 / 70%)',
    colorTableThBg: 'rgb(0 0 0 / 3%)',
    // colorTableThBg: '#f7f7f7',

    // colorTableHoverBg: 'rgb(4 80 242 / 2%)',
    // colorTableHoverBg: 'rgb(125 156 222 / 4%)',
    // colorTableHoverBg: 'rgb(241 248 255 / 50%)',
    // colorTableHoverBg: 'rgb(241 248 255 / 50%)',
    colorTableHoverBg: 'rgb(100 100 100 / 2.5%)',
    // colorTableHoverBg: '#fafafa',

    // colorTableBorder: '#e4e4e4',
    // colorTableBorder: '#e2e8f0',
    colorTableBorder: 'rgb(0 0 0 / 9%)',
    // colorTableBorder: '#efefef',
    // colorTableHoverColor: '#0450f2',

    heightTableTh: '58px',
    borderRadiusTable: '3px',

    colorSelection: '#80b5ff',
    colorSelectionBg: '#e6f2ff',
    // colorSelectionBg: 'rgb(241 248 255 / 50%)',

    colorDiff: '#0450f2',
    colorDiffHoverBg: 'rgb(4 80 242 / 5%)',
  },

  components: {
    Radio: {
      colorBorder: '#1c1c1c',
    },

    Select: {
      activeBorderColor: 'transparent',
      controlOutlineWidth: 1,
      optionHeight: 38,
      // fontSize: 15,
    },

    Alert: {
      padding: 10,
    },

    Input: {
      activeBorderColor: 'transparent',
      activeShadow: 'none',
      controlOutlineWidth: 1,
      // fontSize: 15,
    },

    Typography: {
      fontSize: 14, // базовый размер шрифта
    },

    Modal: {
      titleFontSize: 20,
    },

    Button: {
      boxShadow: 'none',
      defaultShadow: 'none',
      // primaryShadow: 'none',

      controlHeightSM: 30,
      paddingBlockSM: 8,
      paddingInlineSM: 10,
      fontSizeSM: 14,

      controlHeight: 38,
      paddingBlock: 12,
      paddingInline: 18,
      fontSize: 14,

      controlHeightLG: 44,
      paddingBlockLG: 14,
      paddingInlineLG: 20,
      borderRadius: 8,

      onlyIconSize: 16,

      algorithm: true,
      colorPrimaryBg: '#dbe7ff',
      defaultBg: '#dbe7ff',
      defaultColor: '#0450f2',
      defaultHoverBg: '#0450f2',
      defaultHoverColor: '#fff',
      colorBorder: 'rgba(255,255,255,0)',
      defaultBorderColor: 'rgba(255,255,255,0)',
      borderColorDisabled: 'rgba(255,255,255,0)',
      colorLinkHover: '#0450F2',

      fontWeight: 600,
      // size: 16,
      contentFontSize: 15,

      // colorPrimaryBg: '#cdddff',
      // ghostBg: '#dbe7ff',
      // defaultGhostColor: '#0450f2',
      // defaultGhostBorderColor: 'rgba(255,255,255,0)',
    },

    Popover: {},
    FloatButton: {
      controlHeightLG: 38,
    },

    Progress: {
      defaultColor: '#0450F2',
      remainingColor: 'rgba(0,0,0,0.06)',
      lineBorderRadius: 10,
      lineHeight: 10,
    },

    // Select: {
    //   controlHeightSM: 30,
    // },

    Menu: {
      itemHeight: 38,
      // itemHeight: 36,
      // itemPaddingInline: 12,
      // itemMarginInline: 0,
    },
  },
};

export default theme;
