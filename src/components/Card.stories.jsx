import React from 'react';
import Card from './Card';
import Button from './Button';

export default {
  title: 'Components/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['default', 'highlighted', 'success', 'warning', 'danger'],
    },
  },
};

export const Default = {
  args: {
    title: 'Card Title',
    content: 'This is a basic card with some content. Cards are great for organizing information into digestible sections.',
  },
};

export const WithFooter = {
  args: {
    title: 'Card with Footer',
    content: 'This card includes a footer section for additional actions or information.',
  },
  render: (args) => (
    <Card 
      {...args} 
      footer={<Button variant="primary" size="small">Action</Button>}
    />
  ),
};

export const Highlighted = {
  args: {
    title: 'Highlighted Card',
    content: 'This card has a highlighted variant with a colored left border.',
    variant: 'highlighted',
  },
};

export const Success = {
  args: {
    title: 'Success Card',
    content: 'This card indicates a successful operation or positive message.',
    variant: 'success',
  },
};

export const Warning = {
  args: {
    title: 'Warning Card',
    content: 'This card indicates a warning or something that needs attention.',
    variant: 'warning',
  },
};

export const Danger = {
  args: {
    title: 'Danger Card',
    content: 'This card indicates an error or dangerous operation.',
    variant: 'danger',
  },
};

export const WithChildren = {
  args: {
    title: 'Card with Custom Content',
  },
  render: (args) => (
    <Card {...args}>
      <div>
        <p>This card uses the children prop for custom content.</p>
        <Button variant="secondary" size="small">Learn More</Button>
        <Button variant="primary" size="small" style={{marginLeft: '0.5rem'}}>Get Started</Button>
      </div>
    </Card>
  ),
};
