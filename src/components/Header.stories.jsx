import React from 'react';
import Header from './Header';

export default {
  title: 'Components/Header',
  component: Header,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    level: {
      control: { type: 'select' },
      options: [1, 2, 3, 4, 5, 6],
    },
    centered: {
      control: 'boolean',
    },
  },
};

export const Default = {
  args: {
    title: 'Welcome to Our App',
  },
};

export const WithSubtitle = {
  args: {
    title: 'Welcome to Our App',
    subtitle: 'This is a subtitle that provides additional context',
  },
};

export const Level2 = {
  args: {
    title: 'Section Header',
    subtitle: 'This is a level 2 header',
    level: 2,
  },
};

export const Level3 = {
  args: {
    title: 'Subsection Header',
    level: 3,
  },
};

export const LeftAligned = {
  args: {
    title: 'Left Aligned Header',
    subtitle: 'This header is aligned to the left',
    centered: false,
  },
};

export const LongTitle = {
  args: {
    title: 'This is a Very Long Header Title That Might Wrap to Multiple Lines',
    subtitle: 'And here is a subtitle that also might be quite long and provide additional context about the content that follows',
  },
};
