// also exported from '@storybook/angular' if you can deal with breaking changes in 6.1
import { Story, Meta } from '@storybook/angular/types-6-0';
import Button from './button.component';

export default {
  title: 'Example/Button',
  component: Button,
  argTypes: {
    backgroundColor: { control: 'color' },
  },
} as Meta;

const Template: Story<Button> = (args: Button) => ({
  component: Button,
  props: args,
});

export const Primary = Template.bind({});
Primary.args = {
  primary: true,
  label: 'Button',
};

export const Secondary = Template.bind({});
Secondary.args = {
  label: 'Button',
};

export const Large = Template.bind({});
Large.args = {
  primary: true,
  size: 'large',
  label: 'Button',
};

export const Small = Template.bind({});
Small.args = {
  primary: true,
  size: 'small',
  label: 'Button',
};

export const Medium = Template.bind({});
Medium.args = {
  primary: true,
  size: 'medium',
  label: 'Button',
};

export const SecondaryLarge = Template.bind({});
SecondaryLarge.args = {
  ...Secondary.args,
  size: 'large',
  label: 'Button',
};

export const SecondarySmall = Template.bind({});
SecondarySmall.args = {
  ...Secondary.args,
  size: 'small',
  label: 'Button',
};

export const LongLabel = Template.bind({});
LongLabel.args = {
  primary: true,
  size: 'large',
  label: 'This is a button with a very long label to test text wrapping',
};
